#!/usr/bin/env python3
"""Trae los diseños publicados en Cults3D y los guarda en data/catalog.json.

Lo ejecuta GitHub Actions (.github/workflows/sync-cults.yml). Necesita dos
secretos del repositorio: CULTS_USER (tu nick) y CULTS_API_KEY (tu clave API).
Si Cults falla o devuelve una lista vacía, NO se toca el catálogo anterior.
"""
import base64, html, json, os, re, sys, time, urllib.error, urllib.request

ENDPOINT = os.environ.get("CULTS_ENDPOINT", "https://cults3d.com/graphql")
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "catalog.json")
PAGE = 50

# La API de Cults no publica un esquema completo: cada dato tiene alternativas.
# Si Cults rechaza una, se prueba la siguiente; si no queda ninguna, se omite.
FIELDS = {
    "id": ["id: identifier"],
    "slug": ["slug"],
    "name_en": ["name_en: name(locale: EN)", "name_en: name"],
    "name_es": ["name_es: name(locale: ES)"],
    "url": ["url: url(locale: EN)", "url: url"],
    "desc_en": ["desc_en: description(locale: EN)", "desc_en: description"],
    "desc_es": ["desc_es: description(locale: ES)"],
    "cover": ["cover: illustrationImageUrl"],
    "images": ["images: illustrations { imageUrl }", "images: illustrations { url }"],
    "price": ["price: price(currency: USD) { cents }", "price: price(currency: USD) { value }"],
    "visibility": ["visibility"],
    "publishedAt": ["publishedAt"],
}
REQUIRED = ("name_en", "url", "cover")


class ApiError(Exception):
    def __init__(self, errors):
        super().__init__(json.dumps(errors)[:800])
        self.errors = errors


def post(query, variables):
    user, key = os.environ.get("CULTS_USER", "").strip(), os.environ.get("CULTS_API_KEY", "").strip()
    if not user or not key:
        sys.exit("Faltan los secretos CULTS_USER y CULTS_API_KEY.")
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps({"query": query, "variables": variables}).encode(),
        headers={
            "Authorization": "Basic " + base64.b64encode(f"{user}:{key}".encode()).decode(),
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "3dsantos.com catalog sync",
        },
    )
    for wait in (3, 10, 30, None):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                data = json.load(r)
            break
        except urllib.error.HTTPError as e:
            if e.code == 401:
                sys.exit("Cults rechazó el usuario o la clave API (401).")
            if (e.code == 429 or e.code >= 500) and wait:
                time.sleep(wait)
                continue
            sys.exit(f"Cults respondió HTTP {e.code}.")
        except urllib.error.URLError as e:
            if wait:
                time.sleep(wait)
                continue
            sys.exit(f"No se pudo conectar con Cults: {e.reason}")
    if data.get("errors"):
        raise ApiError(data["errors"])
    return data["data"]


def fetch_all():
    choice = {k: 0 for k in FIELDS}
    items, offset = [], 0
    while True:
        sel = "\n".join(FIELDS[k][i] for k, i in choice.items())
        q = ("query($limit: Int, $offset: Int) { myself { creationsBatch(limit: $limit, offset: $offset)"
             " { total results { %s } } } }" % sel)
        try:
            batch = post(q, {"limit": PAGE, "offset": offset})["myself"]["creationsBatch"]
        except ApiError as e:
            bad = set()
            for err in e.errors:
                bad |= {p for p in (err.get("path") or []) if p in choice}
            if not bad:
                sys.exit(f"Cults devolvió un error: {e}")
            for k in bad:
                choice[k] += 1
                if choice[k] >= len(FIELDS[k]):
                    if k in REQUIRED:
                        sys.exit(f"La API de Cults ya no ofrece '{k}': {e}")
                    print(f"Aviso: Cults no ofrece '{k}', se omite.")
                    del choice[k]
            continue
        items += batch["results"]
        offset += PAGE
        if not batch["results"] or offset >= batch["total"]:
            return items, choice
        time.sleep(1)


def text(s):
    s = re.sub(r"(?i)<br\s*/?>|</(p|div|li|h\d)>", "\n", s or "")
    s = html.unescape(re.sub(r"<[^>]+>", "", s))
    return re.sub(r"\n{3,}", "\n\n", re.sub(r"[ \t]+", " ", s)).strip()


def https(u):
    return u if isinstance(u, str) and u.startswith("https://") else None


def clean(c):
    imgs = []
    for u in [https((i or {}).get("imageUrl") or (i or {}).get("url")) for i in c.get("images") or []]:
        if u and u not in imgs:
            imgs.append(u)
    cover = https(c.get("cover"))
    if not imgs and cover:
        imgs = [cover]
    p = c.get("price") or {}
    price = p["cents"] / 100 if p.get("cents") is not None else p.get("value")
    url = c["url"]
    return {
        "id": c.get("id") or url,
        "slug": c.get("slug") or url.rstrip("/").split("/")[-1],
        "url": url,
        "name": {"en": c["name_en"], "es": c.get("name_es") or c["name_en"]},
        "description": {"en": text(c.get("desc_en"))[:1500], "es": text(c.get("desc_es") or c.get("desc_en"))[:1500]},
        "cover": cover or (imgs[0] if imgs else None),
        "images": imgs,
        "price": None if price is None else round(float(price), 2),
        "publishedAt": c.get("publishedAt"),
    }


def is_public(c, choice):
    # Nunca publicar borradores ni diseños ocultos.
    if "visibility" in choice and str(c.get("visibility") or "").lower() != "public":
        return False
    if "publishedAt" in choice and not c.get("publishedAt"):
        return False
    return "visibility" in choice or "publishedAt" in choice


def main():
    raw, choice = fetch_all()
    items = [clean(c) for c in raw if is_public(c, choice) and https(c.get("url"))]
    items = [i for i in items if i["images"]]
    items.sort(key=lambda i: i["publishedAt"] or "", reverse=True)
    print(f"{len(raw)} diseños en la cuenta, {len(items)} publicados, {sum(len(i['images']) for i in items)} imágenes.")
    if not items:
        sys.exit("Lista vacía: se conserva el catálogo anterior.")
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump({"items": items}, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
