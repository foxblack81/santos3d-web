/* =====================================================================
   SANTOS3D — DATOS DEL SITIO (el único archivo que necesitas editar)
   ---------------------------------------------------------------------
   • Los diseños de Cults3D llegan SOLOS (fotos, nombre, precio y enlace).
     Los bloques de abajo solo agregan extras: video, medidas y textos.
   • Para AÑADIR un modelo que NO está en Cults3D: copia un bloque { ... } de PRODUCTS, pégalo
     al final de la lista y cambia sus datos.
   • Para PONER UN ENLACE: escribe la dirección completa entre comillas.
     Ejemplo:  cults3d: "https://cults3d.com/en/3d-model/...",
   • Si un enlace está en null, su botón NO aparece en la página.
   • "visible: false" oculta un producto sin borrarlo.
   • "types" dice qué es el producto: "digital" (archivo 3MF), "physical"
     (pieza impresa) o ambos. Déjalo vacío [] si aún no está decidido.
   • Solo escribe datos reales: no pongas precios, medidas, materiales ni
     disponibilidad que no hayas confirmado.
   ===================================================================== */

window.SANTOS3D_SITE = {
  domain: "https://3dsantos.com",

  // Catálogo sincronizado con Cults3D (lo escribe GitHub Actions cada 30 min).
  // Se prueba en orden: primero el más reciente, luego la copia del sitio.
  catalogFeeds: [
    "https://raw.githubusercontent.com/foxblack81/santos3d-web/main/data/catalog.json",
    "data/catalog.json"
  ],

  // Contacto y redes. Los que estén en null quedan ocultos.
  contact: {
    cults3d: "https://cults3d.com/en/users/Santos3d",
    amazonStore: null,   // enlace a tu tienda de Amazon
    instagram: null,     // ej. "https://instagram.com/tu_usuario"
    tiktok: null,
    facebook: null,
    phone: "+1 347 743 4811", // tu número con código de país, ej. "+1 718 555 0123". Crea también el botón de WhatsApp.
    whatsapp: null,      // opcional: solo si tu WhatsApp es un número distinto, ej. "+57 300 000 0000"
    email: null          // ej. "hola@3dsantos.com"
  }
};

window.SANTOS3D_PRODUCTS = [
  /* -------------------------------------------------------------- */
  {
    id: "guiro-puerto-rico",
    visible: true,
    types: ["digital"],
    flag: "pr",                      // pr | pa | mx | co (colores del acento)
    name: {
      es: "Güiro de Puerto Rico con trincho",
      en: "Puerto Rico Güiro with Scraper"
    },
    summary: {
      es: "Güiro con la bandera de Puerto Rico, superficie de puntas para raspar y trincho con «PUERTO RICO» en relieve.",
      en: "Güiro wrapped in the Puerto Rican flag, with a spiked scraping surface and a scraper with raised “PUERTO RICO” lettering."
    },
    description: {
      es: "Güiro inspirado en la percusión boricua, con la bandera de Puerto Rico de arriba abajo, coronas de estrellas en los bordes y superficie de puntas para el raspado. Se acompaña de un trincho con «PUERTO RICO» en relieve y tres tapas adaptadoras.",
      en: "A güiro inspired by Puerto Rican percussion, with the Puerto Rican flag from top to bottom, star crowns on both rims and a spiked scraping surface. It comes with a scraper with raised “PUERTO RICO” lettering and three adapter caps."
    },
    // Solo medidas confirmadas en tu hoja de medidas.
    specs: [
      { es: "Altura del güiro: 162,30 mm", en: "Güiro height: 162.30 mm" },
      { es: "Diámetro exterior: Ø 76,20 mm", en: "Outer diameter: Ø 76.20 mm" },
      { es: "Ancho con asa: 105,70 mm", en: "Width with handle: 105.70 mm" },
      { es: "Trincho: 122,78 × 30,00 × 8,00 mm", en: "Scraper: 122.78 × 30.00 × 8.00 mm" }
    ],
    media: [
      // Portada de la ficha de Cults3D
      { type: "image", src: "https://fbi.cults3d.com/uploaders/51440567/illustration-file/b32603e8-b798-4e5a-a007-7c83df93b64c/guiroi.png", thumb: "https://images.cults3d.com/C0xQ0JmBZFSKoP62ijnqabUo6JE=/516x516/filters:no_upscale()/https://fbi.cults3d.com/uploaders/51440567/illustration-file/b32603e8-b798-4e5a-a007-7c83df93b64c/guiroi.png", cover: true,
        alt: { es: "Portada en Cults3D del güiro de Puerto Rico con portalatas de 12 oz", en: "Cults3D cover of the Puerto Rico güiro with 12-oz can holder" } },
      { type: "video", src: "assets/video/guiro-puerto-rico-giro.mp4", poster: "assets/img/guiro-puerto-rico-giro-poster.jpg",
        alt: { es: "Video del güiro de Puerto Rico girando", en: "Puerto Rico güiro spinning video" } },
      { type: "image", src: "assets/img/guiro-puerto-rico-render.webp", thumb: "assets/img/guiro-puerto-rico-render-640.webp",
        alt: { es: "Render del güiro con la bandera de Puerto Rico y su trincho azul", en: "Render of the Puerto Rican flag güiro and its blue scraper" } },
      { type: "image", src: "assets/img/guiro-puerto-rico-medidas.webp", thumb: "assets/img/guiro-puerto-rico-medidas-640.webp",
        alt: { es: "Ficha de medidas del güiro de Puerto Rico 3 en 1", en: "Dimension sheet of the 3-in-1 Puerto Rico güiro" } },
      { type: "image", src: "assets/img/guiro-puerto-rico-laminado.webp", thumb: "assets/img/guiro-puerto-rico-laminado-640.webp",
        alt: { es: "Güiro de Puerto Rico y trincho preparados en la placa de impresión", en: "Puerto Rico güiro and scraper laid out on the print plate" } }
    ],
    offers: {
      digital: { format: "3MF", cults3d: "https://cults3d.com/en/3d-model/gadget/guiro-puertorriqueno-porta-lata-de-12-oz-santos3d" },
      physical: { amazon: null }                    // ficha de Amazon del producto impreso
    }
  },

  /* -------------------------------------------------------------- */
  {
    id: "guiro-panama",
    visible: true,
    types: ["digital"],
    flag: "pa",
    name: { es: "Güiro de Panamá", en: "Panama Güiro" },
    summary: {
      es: "Güiro 3 en 1 con los colores de Panamá, portalatas de 12 oz y 3 tapas.",
      en: "3-in-1 güiro in Panama’s colors, 12-oz can holder and 3 caps."
    },
    description: {
      es: "Güiro inspirado en la bandera de Panamá, 3 en 1 con 3 tapas, que también funciona como portalatas de 12 oz. Archivo preparado para Bambu P2S con AMS.",
      en: "Güiro inspired by the flag of Panama, 3-in-1 with 3 caps, that also works as a 12-oz can holder. File prepared for the Bambu P2S with AMS."
    },
    specs: [],
    media: [
      { type: "image", src: "https://fbi.cults3d.com/uploaders/51440567/illustration-file/fe4736af-0250-4751-8808-4789b71800a5/panama.png", thumb: "https://images.cults3d.com/zVS_27UmBuzUhGSiFRje4YqUVo4=/516x516/filters:no_upscale()/https://fbi.cults3d.com/uploaders/51440567/illustration-file/fe4736af-0250-4751-8808-4789b71800a5/panama.png", cover: true,
        alt: { es: "Portada en Cults3D del güiro de Panamá 3 en 1", en: "Cults3D cover of the 3-in-1 Panama güiro" } }
    ],
    offers: {
      digital: { format: "3MF", cults3d: "https://cults3d.com/en/3d-model/tool/guiro-panama-portalatas-de-12-oz-bambu-p2s-ams-santos3d-dac3" },
      physical: { amazon: null }
    }
  },

  /* -------------------------------------------------------------- */
  {
    id: "conga-puerto-rico",
    visible: true,
    types: ["digital"],
    flag: "pr",
    name: { es: "Conga portalatas de Puerto Rico", en: "Puerto Rico Conga Can Holder" },
    summary: {
      es: "Portalatas en forma de conga con la bandera de Puerto Rico.",
      en: "Conga-shaped can holder with the Puerto Rican flag."
    },
    description: {
      es: "Conga portalatas con los colores de la bandera de Puerto Rico.",
      en: "Conga can holder in the colors of the Puerto Rican flag."
    },
    specs: [],
    media: [
      { type: "image", src: "https://fbi.cults3d.com/uploaders/51440567/illustration-file/bbbbd3b9-26bb-434f-8b29-d81b5778f168/CONGAS.png", thumb: "https://images.cults3d.com/NX32PTjtOUCdHvcYmiO40rvXtAE=/516x516/filters:no_upscale()/https://fbi.cults3d.com/uploaders/51440567/illustration-file/bbbbd3b9-26bb-434f-8b29-d81b5778f168/CONGAS.png", cover: true,
        alt: { es: "Portada en Cults3D de la conga portalatas de Puerto Rico", en: "Cults3D cover of the Puerto Rico conga can holder" } },
      { type: "image", src: "https://fbi.cults3d.com/uploaders/51440567/illustration-file/2ad713ed-f0a6-449c-bd2a-c5fce33be6c6/Screenshot-2026-11-23-093320.png",
        alt: { es: "Conga de Puerto Rico preparada en el laminador", en: "Puerto Rico conga prepared in the slicer" } }
    ],
    offers: {
      digital: { format: "3MF", cults3d: "https://cults3d.com/en/3d-model/home/conga-puerto-rico-porta-lata-3mf-para-produccion-por-lotes" },
      physical: { amazon: null }
    }
  },

  /* -------------------------------------------------------------- */
  {
    id: "conga-mexico",
    visible: true,
    types: ["digital"],
    flag: "mx",
    name: { es: "Conga portalatas de México", en: "Mexico Conga Can Holder" },
    summary: {
      es: "Conga portalatas en verde, blanco y rojo con el escudo de México.",
      en: "Green, white and red conga can holder with Mexico’s coat of arms."
    },
    description: {
      es: "Conga portalatas con los colores de la bandera de México, escudo al frente, aro y herrajes plateados y parche en tono crema. Se coloca una lata dentro y queda lista para la mesa o la fiesta.",
      en: "Conga can holder in the colors of the Mexican flag, with the coat of arms on the front, silver rim and lugs, and a cream-colored head. Slide a can inside and it’s ready for the table or the party."
    },
    specs: [],
    media: [
      // Portada de la ficha de Cults3D
      { type: "image", src: "assets/img/conga-mexico-portada-cults.webp", thumb: "assets/img/conga-mexico-portada-cults-640.webp", cover: true,
        alt: { es: "Portada en Cults3D de la conga portalatas de México con el logo de Santos3D", en: "Cults3D cover of the Mexico conga can holder with the Santos3D logo" } },
      { type: "image", src: "assets/img/conga-mexico-principal.webp", thumb: "assets/img/conga-mexico-principal-640.webp",
        alt: { es: "Conga portalatas de México vista de frente, con el escudo nacional", en: "Mexico conga can holder, front view with the coat of arms" } },
      { type: "image", src: "assets/img/conga-mexico-tres-cuartos.webp", thumb: "assets/img/conga-mexico-tres-cuartos-640.webp",
        alt: { es: "Conga de México en vista de tres cuartos, con el aro abierto para la lata", en: "Mexico conga, three-quarter view with the open rim for the can" } },
      { type: "image", src: "assets/img/conga-mexico-lateral.webp", thumb: "assets/img/conga-mexico-lateral-640.webp",
        alt: { es: "Conga de México vista de lado, con herrajes plateados", en: "Mexico conga, side view with silver lugs" } },
      { type: "image", src: "assets/img/conga-mexico-superior.webp", thumb: "assets/img/conga-mexico-superior-640.webp",
        alt: { es: "Conga de México vista desde arriba, abertura para la lata", en: "Mexico conga seen from above, can opening" } }
    ],
    offers: {
      digital: { format: "3MF", cults3d: "https://cults3d.com/en/3d-model/home/mexico-conga-drum-can-holder-mexican-flag-koozie-santos-3d" },
      physical: { amazon: null }   // FALTA: enlace de Amazon
    }
  }
];
