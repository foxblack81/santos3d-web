/* Santos3D — lógica del sitio. Los datos viven en products.js */
(function () {
  "use strict";
  var SITE = window.SANTOS3D_SITE || {};
  var MANUAL = (window.SANTOS3D_PRODUCTS || []).filter(function (p) { return p.visible !== false; });
  var PRODUCTS = MANUAL;

  // Países que se reconocen por el nombre del diseño (para los filtros)
  var COUNTRIES = [
    ["pr", /puerto\s*ri[cq]|puertorri|boricua/i, "Puerto Rico", "Puerto Rico"],
    ["co", /colombia/i, "Colombia", "Colombia"],
    ["mx", /m[eé]xic/i, "México", "Mexico"],
    ["pa", /panam/i, "Panamá", "Panama"],
    ["cu", /\bcuba/i, "Cuba", "Cuba"],
    ["us", /\busa\b|estados unidos|united states/i, "Estados Unidos", "United States"]
  ];

  var T = {
    es: {
      "skip": "Saltar al catálogo", "nav.catalog": "Catálogo", "nav.about": "Sobre mí", "nav.learn": "Aprende", "learn.title": "Imprime en 3D desde cero", "learn.intro": "Una guía corta para pasar de no tener nada a sacar tu primera pieza de la impresora. Toca cada paso para abrirlo.", "nav.contact": "Contacto",
      "hero.lead": "Diseños 3D inspirados en la música y la cultura latina", "hero.cta": "Ver catálogo", "hero.wa": "Escríbeme por WhatsApp", "hero.drum": "Toca la conga",
      "catalog.intro": "Archivos listos para imprimir en tu impresora. Cada diseño se descarga en Cults3D.",
      "filter.label": "Filtrar por país", "filter.all": "Todos", "free": "Gratis", "new": "Nuevo", "photos": "fotos", "morecults": "Descripción completa en Cults3D.",
      "catalog.title": "Diseños con ritmo latino",
      "card.more": "Ver diseño", "card.nomedia": "Fotos pendientes",
      "btn.cults": "Descargar en Cults3D", "btn.amazon": "Ver en Amazon",
      "soon": "Todavía no hay enlace de compra para este diseño. Mientras tanto, mira mis modelos publicados en Cults3D.",
      "about.title": "Percusión, banderas y diseño 3D",
      "about.p1": "Santos3D es una marca de diseños para impresión 3D inspirada en los instrumentos de percusión latinos —el güiro, la conga— y en los colores de las banderas de Latinoamérica y el Caribe.",
      "about.p2": "Cada diseño toma la forma de un instrumento o un objeto cotidiano y lo viste con los colores de una bandera, para llevar esa identidad a la mesa, a la fiesta o a la repisa.",
      "about.p3": "Algunos modelos están disponibles como archivo digital para imprimir tú mismo y otros como pieza física ya impresa. En cada ficha verás claramente cuál es cuál.",
      "contact.title": "Encuéntrame en",
      "c.cults3d": "Perfil en Cults3D", "c.amazonStore": "Tienda en Amazon", "c.instagram": "Instagram", "c.tiktok": "TikTok",
      "c.facebook": "Facebook", "c.whatsapp": "WhatsApp", "c.phone": "Llamar", "c.email": "Correo", "made": "Hecho en Nueva York",
      "close": "Cerrar", "photo": "Foto", "of": "de",
      "title": "Santos3D · Diseños 3D inspirados en la música y la cultura latina"
    },
    en: {
      "skip": "Skip to catalog", "nav.catalog": "Catalog", "nav.about": "About me", "nav.learn": "Learn", "learn.title": "3D printing from scratch", "learn.intro": "A short guide to go from nothing to your first part off the printer. Tap each step to open it.", "nav.contact": "Contact",
      "hero.lead": "3D designs inspired by Latin music and culture", "hero.cta": "View catalog", "hero.wa": "Message me on WhatsApp", "hero.drum": "Play the conga",
      "catalog.intro": "Files ready for your printer. Every design downloads from Cults3D.",
      "filter.label": "Filter by country", "filter.all": "All", "free": "Free", "new": "New", "photos": "photos", "morecults": "Full description on Cults3D.",
      "catalog.title": "Designs with Latin rhythm",
      "card.more": "View design", "card.nomedia": "Photos pending",
      "btn.cults": "Download on Cults3D", "btn.amazon": "View on Amazon",
      "soon": "There is no purchase link for this design yet. Meanwhile, see my published models on Cults3D.",
      "about.title": "Percussion, flags and 3D design",
      "about.p1": "Santos3D is a brand of 3D printing designs inspired by Latin percussion instruments —the güiro, the conga— and by the colors of the flags of Latin America and the Caribbean.",
      "about.p2": "Each design takes the shape of an instrument or an everyday object and dresses it in a flag’s colors, bringing that identity to the table, the party or the shelf.",
      "about.p3": "Some models are available as a digital file you print yourself, others as a ready-made physical piece. Each product page shows clearly which is which.",
      "contact.title": "Find me on",
      "c.cults3d": "Cults3D profile", "c.amazonStore": "Amazon store", "c.instagram": "Instagram", "c.tiktok": "TikTok",
      "c.facebook": "Facebook", "c.whatsapp": "WhatsApp", "c.phone": "Call", "c.email": "Email", "made": "Made in New York",
      "close": "Close", "photo": "Photo", "of": "of",
      "title": "Santos3D · 3D designs inspired by Latin music and culture"
    }
  };

  var lang = "es";
  try {
    var q = new URLSearchParams(location.search).get("lang");
    var saved = window.localStorage && localStorage.getItem("s3d_lang");
    lang = (q === "en" || q === "es") ? q : (saved === "en" ? "en" : "es");
  } catch (e) { /* almacenamiento no disponible */ }

  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || k; }
  function L(o) { return o ? (o[lang] || o.es || "") : ""; }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (a) {
      if (a === "text") n.textContent = attrs[a];
      else if (a === "style") n.style.cssText = attrs[a];
      else n.setAttribute(a, attrs[a]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    if (tag === "video") { n.muted = true; n.defaultMuted = true; n.playsInline = true; }
    return n;
  }
  function reduced() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* ---------- Conga de la portada: se toca y suena ---------- */
  var audio = null, beat = 0;
  function playConga() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audio) audio = new AC();
    if (audio.state === "suspended") audio.resume();
    var t0 = audio.currentTime, f = [196, 196, 262, 165][beat % 4];
    [[f, 0.5, 0.38], [f * 1.59, 0.16, 0.16]].forEach(function (v) {
      var o = audio.createOscillator(), g = audio.createGain();
      o.frequency.setValueAtTime(v[0] * 1.35, t0);
      o.frequency.exponentialRampToValueAtTime(v[0], t0 + 0.045);
      g.gain.setValueAtTime(v[1], t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + v[2]);
      o.connect(g); g.connect(audio.destination); o.start(t0); o.stop(t0 + v[2]);
    });
  }
  document.getElementById("drumHit").addEventListener("click", function () {
    var b = this;
    try { playConga(); } catch (e) { /* sin sonido */ }
    if (!reduced()) {
      b.classList.remove("is-hit"); void b.offsetWidth; b.classList.add("is-hit");
      var w = el("span", { class: "wave", style: "--c:" + ["#ff2fd0", "#00e8ff", "#fff000", "#b4ff00"][beat % 4] });
      b.parentNode.insertBefore(w, b);
      setTimeout(function () { w.remove(); }, 900);
    }
    beat++;
  });

  /* ---------- Sincronización con Cults3D ---------- */
  function tail(u) { return String(u || "").split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop().toLowerCase(); }
  function cultsUrl(p) { return p.offers && p.offers.digital && p.offers.digital.cults3d; }
  function safe(u) { return /^https:\/\//.test(u || "") ? u : null; }

  function mergeCults(items) {
    var manual = MANUAL, used = [];
    var merged = items.filter(function (c) { return safe(c.url); }).map(function (c) {
      var base = manual.filter(function (p) {
        return cultsUrl(p) && (tail(cultsUrl(p)) === tail(c.url) || tail(cultsUrl(p)) === c.slug);
      })[0];
      var media = (c.images || []).filter(safe).map(function (u, i) {
        return { type: "image", src: u, thumb: i === 0 && safe(c.cover) ? c.cover : u, alt: c.name };
      });
      if (base) {
        used.push(base);
        // Las fotos vienen de Cults; el video y las fotos propias del sitio van al final.
        media = media.concat((base.media || []).filter(function (m) { return !/cults3d\.com|portada-cults/.test(m.src); }));
      }
      return {
        id: base ? base.id : "c-" + tail(c.url), name: base ? base.name : c.name,
        description: base ? base.description : c.description, specs: base ? base.specs : [],
        search: (c.name.en || "") + " " + (c.name.es || ""), price: c.price, publishedAt: c.publishedAt, media: media,
        offers: { digital: { cults3d: c.url }, physical: (base && base.offers.physical) || {} }
      };
    });
    // Lo que ya no está en Cults desaparece; lo que nunca estuvo allí se conserva.
    manual.forEach(function (p) { if (used.indexOf(p) < 0 && !cultsUrl(p)) merged.push(p); });
    return merged;
  }

  function loadCatalog(feeds) {
    if (!feeds.length || !window.fetch) return;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    fetch(feeds[0], ctl ? { signal: ctl.signal } : {}).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      clearTimeout(timer);
      if (!d.items || !d.items.length) throw new Error("vacío");
      PRODUCTS = mergeCults(d.items);
      renderGrid();
      if (!sheet.open) routeFromHash();
    }).catch(function () { clearTimeout(timer); loadCatalog(feeds.slice(1)); });
  }

  /* ---------- Catálogo ---------- */
  var filter = "all";
  function country(p) {
    var s = (p.search || "") + " " + (p.name.es || "") + " " + (p.name.en || "");
    return COUNTRIES.filter(function (c) { return c[1].test(s); }).map(function (c) { return c[0]; });
  }
  function priceText(p) {
    if (typeof p.price !== "number") return "";
    return p.price === 0 ? t("free") : "$" + (p.price % 1 ? p.price.toFixed(2) : p.price);
  }
  function isNew(p) { return p.publishedAt && Date.now() - new Date(p.publishedAt).getTime() < 21 * 864e5; }

  function renderTools() {
    var box = document.getElementById("tools"), have = COUNTRIES.filter(function (c) {
      return PRODUCTS.some(function (p) { return country(p).indexOf(c[0]) > -1; });
    });
    box.innerHTML = ""; box.hidden = have.length < 2;
    if (!have.some(function (c) { return c[0] === filter; })) filter = "all";
    [["all", null, t("filter.all"), t("filter.all")]].concat(have).forEach(function (c) {
      var b = el("button", { type: "button", "aria-pressed": String(filter === c[0]), "data-f": c[0], text: lang === "en" ? c[3] : c[2] });
      b.addEventListener("click", function () { filter = c[0]; renderGrid(); box.querySelector('[data-f="' + filter + '"]').focus(); });
      box.appendChild(b);
    });
  }

  // Si Cults borró una foto, se salta; si no queda ninguna, la tarjeta no se muestra.
  function dropPhoto(p, m) { p.media = p.media.filter(function (x) { return x !== m; }); }
  function watchCover(img, p, m, card, count) {
    img.addEventListener("error", function () {
      dropPhoto(p, m);
      var left = p.media.filter(function (x) { return x.type === "image"; });
      if (!left.length) { card.remove(); return; }
      m = left[0];
      if (count) { count.textContent = left.length + " " + t("photos"); count.hidden = left.length < 2; }
      img.alt = L(m.alt); img.src = m.thumb || m.src;
    });
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    renderTools();
    grid.innerHTML = "";
    PRODUCTS.filter(function (p) { return filter === "all" || country(p).indexOf(filter) > -1; }).forEach(function (p) {
      var imgs = (p.media || []).filter(function (m) { return m.type === "image"; }), media;
      var video = (p.media || []).some(function (m) { return m.type === "video"; });
      if (imgs.length) {
        media = el("div", { class: "card__media" }, [
          el("img", { src: imgs[0].thumb || imgs[0].src, alt: L(imgs[0].alt), loading: "lazy", width: "516", height: "516" }),
          isNew(p) ? el("span", { class: "badge", text: t("new") }) : null,
          imgs.length > 1 ? el("span", { class: "count", text: imgs.length + " " + t("photos") + (video ? " + video" : "") }) : null
        ]);
      } else media = el("div", { class: "card__empty", text: t("card.nomedia") });
      var open = el("button", { class: "card__open", type: "button", "aria-label": t("card.more") + ": " + L(p.name) });
      open.addEventListener("click", function () { openSheet(p.id, true); });
      var card = el("article", { class: "card" }, [
        open, media,
        el("div", { class: "card__body" }, [
          el("h3", { text: L(p.name) }),
          el("div", { class: "card__foot" }, [
            el("span", { class: "card__more", text: t("card.more"), "aria-hidden": "true" }),
            el("span", { class: "price", text: priceText(p) })
          ])
        ])
      ]);
      if (imgs.length) watchCover(media.querySelector("img"), p, imgs[0], card, media.querySelector(".count"));
      grid.appendChild(card);
    });
  }

  /* ---------- Ficha ---------- */
  var sheet = document.getElementById("sheet"), current = null;

  function showMedia(p, i) {
    var main = document.getElementById("galMain"), m = p.media[i];
    main.innerHTML = "";
    if (m.type === "video") {
      main.appendChild(el("video", { src: m.src, poster: m.poster || "", controls: "", autoplay: "", muted: "", loop: "", playsinline: "", "aria-label": L(m.alt) }));
    } else {
      main.appendChild(el("img", { src: m.src, alt: L(m.alt) }));
    }
    document.querySelectorAll("#galThumbs button").forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
  }

  function openSheet(id, push) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    current = p;
    document.getElementById("sheetTitle").textContent = L(p.name);
    var desc = L(p.description), price = document.getElementById("sheetPrice");
    document.getElementById("sheetDesc").textContent = desc.length > 700 ? desc.slice(0, 700).replace(/\s+\S*$/, "") + "…\n\n" + t("morecults") : desc;
    price.textContent = priceText(p); price.hidden = !priceText(p);
    document.getElementById("sheetClose").setAttribute("aria-label", t("close"));

    var specs = document.getElementById("sheetSpecs"); specs.innerHTML = "";
    (p.specs || []).forEach(function (s) { specs.appendChild(el("li", { text: L(s) })); });

    var thumbs = document.getElementById("galThumbs"), main = document.getElementById("galMain");
    thumbs.innerHTML = ""; main.innerHTML = "";
    if (p.media && p.media.length) {
      p.media.forEach(function (m, i) {
        var img = el("img", { src: m.type === "video" ? (m.poster || "") : (m.thumb || m.src), alt: "" });
        var b = el("button", { type: "button", "aria-label": t("photo") + " " + (i + 1) + " " + t("of") + " " + p.media.length + ": " + L(m.alt) },
          [img, m.type === "video" ? el("span", { class: "vid", text: "video" }) : null]);
        b.addEventListener("click", function () { showMedia(p, i); });
        if (m.type === "image") img.addEventListener("error", function () { dropPhoto(p, m); if (current === p && sheet.open) openSheet(p.id, false); });
        thumbs.appendChild(b);
      });
      showMedia(p, 0);
      thumbs.style.display = p.media.length > 1 ? "" : "none";
    } else {
      main.appendChild(el("div", { class: "card__empty", style: "width:100%;height:100%", text: t("card.nomedia") }));
      thumbs.style.display = "none";
    }

    var offers = document.getElementById("sheetOffers"); offers.innerHTML = "";
    var o = p.offers || {};
    if (o.digital && o.digital.cults3d) offers.appendChild(el("a", { class: "btn btn--cults", href: o.digital.cults3d, target: "_blank", rel: "noopener", text: t("btn.cults") }));
    if (o.physical && o.physical.amazon) offers.appendChild(el("a", { class: "btn btn--amazon", href: o.physical.amazon, target: "_blank", rel: "noopener", text: t("btn.amazon") }));
    if (!offers.children.length) {
      var soon = el("p", { text: t("soon") });
      offers.appendChild(soon);
      if (SITE.contact && SITE.contact.cults3d) {
        offers.appendChild(el("a", { class: "btn", href: SITE.contact.cults3d, target: "_blank", rel: "noopener", text: t("c.cults3d") }));
      }
    }

    if (push) { try { history.pushState({ p: id }, "", "#p/" + id); } catch (e) {} }
    document.title = L(p.name) + " · Santos3D";
    if (!sheet.open) { if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", ""); }
  }

  function closeSheet() {
    if (sheet.open) { if (sheet.close) sheet.close(); else sheet.removeAttribute("open"); }
    current = null;
    document.title = t("title");
    document.getElementById("galMain").innerHTML = "";
    if (location.hash.indexOf("#p/") === 0) { try { history.pushState({}, "", "#catalogo"); } catch (e) {} }
  }
  document.getElementById("sheetClose").addEventListener("click", closeSheet);
  sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("cancel", function (e) { e.preventDefault(); closeSheet(); });
  window.addEventListener("popstate", function () { routeFromHash(); });
  function routeFromHash() {
    var h = location.hash;
    if (h.indexOf("#p/") === 0) openSheet(h.slice(3), false);
    else if (sheet.open) { sheet.close(); document.title = t("title"); }
  }

  /* ---------- Contacto ---------- */
  function digits(v) { return String(v || "").replace(/[^0-9]/g, ""); }
  function renderContact() {
    var box = document.getElementById("contactLinks"); box.innerHTML = "";
    var c = SITE.contact || {};
    var wa = c.whatsapp || c.phone;
    var waHref = wa ? (/^https?:/.test(wa) ? wa : "https://wa.me/" + digits(wa)) : null;
    var items = [
      ["cults3d", c.cults3d, " btn--cults", "_blank"],
      ["amazonStore", c.amazonStore, " btn--amazon", "_blank"],
      ["whatsapp", waHref, " btn--wa", "_blank"],
      ["phone", c.phone ? "tel:+" + digits(c.phone) : null, "", "_self"],
      ["instagram", c.instagram, "", "_blank"],
      ["tiktok", c.tiktok, "", "_blank"],
      ["facebook", c.facebook, "", "_blank"],
      ["email", c.email ? "mailto:" + c.email : null, "", "_self"]
    ];
    items.forEach(function (it) {
      if (!it[1]) return;
      var label = t("c." + it[0]);
      if (it[0] === "phone") label += ": " + c.phone;
      if (it[0] === "whatsapp" && !/^https?:/.test(wa)) label += ": " + wa;
      if (it[0] === "email") label += ": " + c.email;
      box.appendChild(el("a", { class: "btn" + it[2], href: it[1], target: it[3], rel: "noopener", text: label }));
    });
    document.getElementById("contacto").hidden = !box.children.length;
  }

  /* ---------- Aprende ---------- */
  function renderGuide() {
    var G = window.SANTOS3D_GUIDE; if (!G) { document.getElementById("aprende").hidden = true; return; }
    var g = G[lang] || G.es, ol = document.getElementById("learnSteps");
    var openIdx = [];
    ol.querySelectorAll("details").forEach(function (d, i) { if (d.open) openIdx.push(i); });
    ol.innerHTML = "";
    g.steps.forEach(function (st, i) {
      var d = el("details", { class: "step" });
      if (openIdx.indexOf(i) > -1 || (!openIdx.length && i === 0 && !ol.dataset.init)) d.open = true;
      var h = el("h3", { text: st.t }); h.appendChild(el("small", { text: st.s }));
      d.appendChild(el("summary", {}, [h]));
      var body = el("div", { class: "step__body" }); body.innerHTML = st.b; /* texto fijo de guide.js */
      d.appendChild(body);
      ol.appendChild(el("li", {}, [d]));
    });
    ol.dataset.init = "1";
    var ex = document.getElementById("learnExtra"); ex.innerHTML = "";
    [g.fil, g.prob].forEach(function (bx) {
      var tb = el("table"), tbody = el("tbody");
      bx.rows.forEach(function (r) { tbody.appendChild(el("tr", {}, [el("td", { text: r[0] }), el("td", { text: r[1] })])); });
      tb.appendChild(tbody);
      ex.appendChild(el("div", { class: "box" }, [el("h3", { text: bx.h }), tb]));
    });
  }

  /* ---------- Idioma ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-label]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-label"))); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    document.title = current ? L(current.name) + " · Santos3D" : t("title");
    renderGrid(); renderGuide(); renderContact();
    if (current) openSheet(current.id, false);
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("s3d_lang", lang); } catch (e) {}
      applyLang();
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLang();
  routeFromHash();
  loadCatalog(SITE.catalogFeeds || []);
})();
