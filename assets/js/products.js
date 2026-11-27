/* =====================================================================
   SANTOS3D — DATOS DEL SITIO (el único archivo que necesitas editar)
   ---------------------------------------------------------------------
   • Para AÑADIR un modelo: copia un bloque { ... } de PRODUCTS, pégalo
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

  // Producto que aparece grande en Inicio (usa el "id" de un producto).
  heroProductId: "conga-mexico",

  // Contacto y redes. Los que estén en null quedan ocultos.
  contact: {
    cults3d: "https://cults3d.com/en/users/Santos3d",
    amazonStore: null,   // enlace a tu tienda de Amazon
    instagram: null,     // ej. "https://instagram.com/tu_usuario"
    tiktok: null,
    facebook: null,
    phone: null,         // tu número con código de país, ej. "+1 718 555 0123". Crea también el botón de WhatsApp.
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
      digital: { format: "3MF", cults3d: null },   // ficha de Cults3D del archivo 3MF
      physical: { amazon: null }                    // ficha de Amazon del producto impreso
    }
  },

  /* -------------------------------------------------------------- */
  {
    id: "guiro-panama",
    visible: true,
    types: [],                       // FALTA: ¿archivo digital, producto físico o ambos?
    flag: "pa",
    name: { es: "Güiro de Panamá", en: "Panama Güiro" },
    summary: {
      es: "Güiro con los colores de la bandera de Panamá.",
      en: "Güiro in the colors of the Panamanian flag."
    },
    description: {
      es: "Güiro inspirado en la bandera de Panamá.",
      en: "Güiro inspired by the flag of Panama."
    },
    specs: [],
    media: [],   // FALTA: fotos y/o video del güiro de Panamá
    offers: {
      digital: { format: "3MF", cults3d: null },
      physical: { amazon: null }
    }
  },

  /* -------------------------------------------------------------- */
  {
    id: "conga-puerto-rico",
    visible: true,
    types: ["physical"],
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
    media: [],   // FALTA: fotos y/o video de la conga de Puerto Rico
    offers: {
      digital: null,               // solo producto físico
      physical: { amazon: null }
    }
  },

  /* -------------------------------------------------------------- */
  {
    id: "conga-mexico",
    visible: true,
    types: ["physical"],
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
      digital: null,               // solo producto físico
      physical: { amazon: null }   // FALTA: enlace de Amazon
    }
  }
];
