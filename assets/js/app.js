/* Santos3D — lógica del sitio. Los datos viven en products.js */
(function () {
  "use strict";
  var SITE = window.SANTOS3D_SITE || {};
  var PRODUCTS = (window.SANTOS3D_PRODUCTS || []).filter(function (p) { return p.visible !== false; });

  var FLAGS = {
    co: "linear-gradient(90deg,#fcd116 0 50%,#003893 50% 75%,#ce1126 75%)",
    pr: "linear-gradient(90deg,#ed0000 0 40%,#fff 40% 50%,#0050f0 50%)",
    mx: "linear-gradient(90deg,#006847 0 33.3%,#fff 33.3% 66.6%,#ce1126 66.6%)",
    pa: "linear-gradient(90deg,#005293 0 33.3%,#fff 33.3% 66.6%,#d21034 66.6%)"
  };

  var T = {
    es: {
      "skip": "Saltar al catálogo", "nav.catalog": "Catálogo", "nav.about": "Sobre Santos3D", "nav.learn": "Aprende", "learn.eyebrow": "Aprende", "learn.title": "Imprime en 3D desde cero", "learn.intro": "Una guía corta para pasar de no tener nada a sacar tu primera pieza de la impresora. Toca cada paso para abrirlo.", "nav.contact": "Contacto",
      "hero.eyebrow": "Taller de diseño 3D", "hero.lead": "Diseños 3D inspirados en la música y la cultura latina", "hero.cta": "Ver catálogo",
      "catalog.eyebrow": "Catálogo", "catalog.title": "Diseños con ritmo latino",
      "tag.digital": "Archivo digital 3MF", "tag.physical": "Producto físico", "tag.soon": "Próximamente",
      "legend.digital": "para imprimir en tu impresora", "legend.physical": "pieza ya impresa que recibes en casa",
      "card.more": "Ver ficha", "card.video": "▶ Video", "card.nomedia": "Fotos pendientes",
      "offer.digital.text": "Descarga el archivo y lo imprimes tú.", "offer.physical.text": "Pieza ya impresa, lista para usar.",
      "btn.cults": "Descargar en Cults3D", "btn.amazon": "Ver en Amazon",
      "soon": "Todavía no hay enlace de compra para este diseño. Mientras tanto, mira mis modelos publicados en Cults3D.",
      "about.eyebrow": "Sobre Santos3D", "about.title": "Percusión, banderas y diseño 3D",
      "about.p1": "Santos3D es una marca de diseños para impresión 3D inspirada en los instrumentos de percusión latinos —el güiro, la conga— y en los colores de las banderas de Latinoamérica y el Caribe.",
      "about.p2": "Cada diseño toma la forma de un instrumento o un objeto cotidiano y lo viste con los colores de una bandera, para llevar esa identidad a la mesa, a la fiesta o a la repisa.",
      "about.p3": "Algunos modelos están disponibles como archivo digital para imprimir tú mismo y otros como pieza física ya impresa. En cada ficha verás claramente cuál es cuál.",
      "contact.eyebrow": "Contacto", "contact.title": "Encuéntrame en",
      "c.cults3d": "Perfil en Cults3D", "c.amazonStore": "Tienda en Amazon", "c.instagram": "Instagram", "c.tiktok": "TikTok",
      "c.facebook": "Facebook", "c.whatsapp": "WhatsApp", "c.phone": "Llamar", "c.email": "Correo", "made": "Hecho en Nueva York",
      "close": "Cerrar", "photo": "Foto", "of": "de",
      "title": "Santos3D · Diseños 3D inspirados en la música y la cultura latina"
    },
    en: {
      "skip": "Skip to catalog", "nav.catalog": "Catalog", "nav.about": "About Santos3D", "nav.learn": "Learn", "learn.eyebrow": "Learn", "learn.title": "3D printing from scratch", "learn.intro": "A short guide to go from nothing to your first part off the printer. Tap each step to open it.", "nav.contact": "Contact",
      "hero.eyebrow": "3D design workshop", "hero.lead": "3D designs inspired by Latin music and culture", "hero.cta": "View catalog",
      "catalog.eyebrow": "Catalog", "catalog.title": "Designs with Latin rhythm",
      "tag.digital": "Digital 3MF file", "tag.physical": "Physical product", "tag.soon": "Coming soon",
      "legend.digital": "to print on your own printer", "legend.physical": "ready-made piece shipped to you",
      "card.more": "View details", "card.video": "▶ Video", "card.nomedia": "Photos pending",
      "offer.digital.text": "Download the file and print it yourself.", "offer.physical.text": "Already printed, ready to use.",
      "btn.cults": "Download on Cults3D", "btn.amazon": "View on Amazon",
      "soon": "There is no purchase link for this design yet. Meanwhile, see my published models on Cults3D.",
      "about.eyebrow": "About Santos3D", "about.title": "Percussion, flags and 3D design",
      "about.p1": "Santos3D is a brand of 3D printing designs inspired by Latin percussion instruments —the güiro, the conga— and by the colors of the flags of Latin America and the Caribbean.",
      "about.p2": "Each design takes the shape of an instrument or an everyday object and dresses it in a flag’s colors, bringing that identity to the table, the party or the shelf.",
      "about.p3": "Some models are available as a digital file you print yourself, others as a ready-made physical piece. Each product page shows clearly which is which.",
      "contact.eyebrow": "Contact", "contact.title": "Find me on",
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
  function offerTypes(p) {
    if (p.types && p.types.length) return p.types;
    var o = p.offers || {}, r = [];
    if (o.digital && o.digital.cults3d) r.push("digital");
    if (o.physical && o.physical.amazon) r.push("physical");
    return r;
  }

  /* ---------- Inicio ---------- */
  function renderHero() {
    var p = PRODUCTS.filter(function (x) { return x.id === SITE.heroProductId; })[0];
    if (!p || !p.media || !p.media.length) return;
    var m = p.media[0], fig = document.getElementById("heroMedia");
    fig.innerHTML = "";
    if (m.type === "video") {
      fig.appendChild(el("video", { src: m.src, poster: m.poster || "", autoplay: "", muted: "", loop: "", playsinline: "", "aria-label": L(m.alt) }));
    } else {
      fig.appendChild(el("img", { src: m.src, alt: L(m.alt), width: "1600", height: "1600", fetchpriority: "high" }));
    }
    fig.appendChild(el("figcaption", { text: L(p.name) }));
  }

  /* ---------- Catálogo ---------- */
  function renderGrid() {
    var grid = document.getElementById("grid");
    grid.innerHTML = "";
    PRODUCTS.forEach(function (p) {
      var media;
      var first = (p.media || [])[0];
      if (first) {
        var imgSrc = first.type === "video" ? (first.poster || "") : (first.thumb || first.src);
        var firstImg = (p.media || []).filter(function (m) { return m.type === "image"; })[0];
        if (first.type === "video" && firstImg) imgSrc = firstImg.thumb || firstImg.src;
        media = el("div", { class: "card__media" }, [
          el("img", { src: imgSrc, alt: L((first.type === "video" && firstImg) ? firstImg.alt : first.alt), loading: "lazy", width: "640", height: "640" }),
          (p.media.some(function (m) { return m.type === "video"; })) ? el("span", { class: "play", text: t("card.video") }) : null
        ]);
      } else {
        media = el("div", { class: "card__empty", text: t("card.nomedia") });
      }
      var types = offerTypes(p), tags = el("div", { class: "card__tags" });
      types.forEach(function (ty) { tags.appendChild(el("span", { class: "tag tag--" + ty, text: t("tag." + ty) })); });

      var card = el("article", { class: "card", style: "--flag:" + (FLAGS[p.flag] || FLAGS.co) }, [
        el("button", { class: "card__open", type: "button", "aria-label": t("card.more") + ": " + L(p.name), "data-id": p.id }),
        media,
        el("div", { class: "card__body" }, [
          tags,
          el("h3", { text: L(p.name) }),
          el("p", { text: L(p.summary) }),
          el("span", { class: "btn card__btn", text: t("card.more") + " →", "aria-hidden": "true" })
        ])
      ]);
      grid.appendChild(card);
    });
    grid.querySelectorAll(".card__open").forEach(function (b) {
      b.addEventListener("click", function () { openSheet(b.getAttribute("data-id"), true); });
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
    sheet.querySelector(".sheet__in").style.setProperty("--flag", FLAGS[p.flag] || FLAGS.co);
    document.getElementById("sheetTitle").textContent = L(p.name);
    document.getElementById("sheetDesc").textContent = L(p.description);
    document.getElementById("sheetClose").setAttribute("aria-label", t("close"));

    var specs = document.getElementById("sheetSpecs"); specs.innerHTML = "";
    (p.specs || []).forEach(function (s) { specs.appendChild(el("li", { text: L(s) })); });

    var thumbs = document.getElementById("galThumbs"), main = document.getElementById("galMain");
    thumbs.innerHTML = ""; main.innerHTML = "";
    if (p.media && p.media.length) {
      p.media.forEach(function (m, i) {
        var img = el("img", { src: m.type === "video" ? (m.poster || "") : (m.thumb || m.src), alt: "", loading: "lazy" });
        var b = el("button", { type: "button", "aria-label": t("photo") + " " + (i + 1) + " " + t("of") + " " + p.media.length + ": " + L(m.alt) },
          [img, m.type === "video" ? el("span", { class: "vid", text: "▶" }) : null]);
        b.addEventListener("click", function () { showMedia(p, i); });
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
    if (o.digital && o.digital.cults3d) {
      offers.appendChild(el("div", { class: "offer" }, [
        el("span", { class: "tag tag--digital", text: t("tag.digital") }),
        el("p", { text: t("offer.digital.text") }),
        el("a", { class: "btn btn--cults", href: o.digital.cults3d, target: "_blank", rel: "noopener", text: t("btn.cults") })
      ]));
    }
    if (o.physical && o.physical.amazon) {
      offers.appendChild(el("div", { class: "offer" }, [
        el("span", { class: "tag tag--physical", text: t("tag.physical") }),
        el("p", { text: t("offer.physical.text") }),
        el("a", { class: "btn btn--amazon", href: o.physical.amazon, target: "_blank", rel: "noopener", text: t("btn.amazon") })
      ]));
    }
    if (!offers.children.length) {
      var soon = el("div", { class: "soon", text: t("soon") });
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
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    document.title = current ? L(current.name) + " · Santos3D" : t("title");
    renderHero(); renderGrid(); renderGuide(); renderContact();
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
})();
