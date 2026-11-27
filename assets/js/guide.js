/* Santos3D — contenido de la guía "Imprime en 3D desde cero" (ES / EN).
   Texto fijo del sitio: puedes editarlo aquí. */
window.SANTOS3D_GUIDE = {
  es: {
    steps: [
      { t: "Entiende cómo funciona", s: "Qué hace una impresora 3D",
        b: "<p>La impresora más común (FDM) derrite un hilo de plástico llamado <strong>filamento</strong> y lo deposita capa por capa, de abajo hacia arriba, hasta formar la pieza.</p><p>El camino es siempre el mismo: <strong>modelo 3D</strong> (STL o 3MF) → <strong>laminador</strong> (programa que lo convierte en instrucciones) → <strong>impresora</strong>.</p>" },
      { t: "Reúne lo básico", s: "Lo que necesitas para empezar",
        b: "<ul><li><strong>Una impresora FDM.</strong> Para empezar conviene una con nivelación automática de cama y que venga casi armada.</li><li><strong>Filamento PLA</strong> de 1,75 mm (es el más fácil de imprimir).</li><li><strong>Un computador</strong> para preparar los archivos.</li><li>Herramientas pequeñas: espátula, alicate de corte, lija fina y alcohol isopropílico para limpiar la cama.</li></ul><p class=\"tip\">Revisa en la ficha de tu impresora el tamaño máximo que puede imprimir (volumen de impresión) antes de elegir un modelo grande.</p>" },
      { t: "Arma y calibra la impresora", s: "La primera capa lo es todo",
        b: "<ul><li>Sigue el manual del fabricante y ejecuta su <strong>calibración automática</strong> si la tiene.</li><li>Limpia la cama con alcohol isopropílico: la grasa de los dedos impide que la pieza se pegue.</li><li>Imprime primero el archivo de prueba que trae la impresora.</li></ul><p class=\"tip\">Si la primera capa sale aplastada y pareja, vas bien. Si las líneas quedan redondas y sueltas, la boquilla está muy lejos; si casi no sale plástico, está muy cerca.</p>" },
      { t: "Consigue un modelo", s: "Descárgalo o diséñalo",
        b: "<p>Puedes descargar modelos de sitios como <strong>Cults3D</strong>, Printables o MakerWorld, o diseñarlos tú en programas como Tinkercad (gratis y sencillo) o Fusion.</p><ul><li><strong>STL:</strong> solo la forma de la pieza.</li><li><strong>3MF:</strong> la forma más los ajustes, colores y posición. Ideal si tu laminador lo abre directamente.</li></ul><p class=\"tip\">Respeta la licencia de cada modelo: muchos son solo para uso personal y no permiten vender las impresiones.</p>" },
      { t: "Prepáralo en el laminador", s: "Bambu Studio, OrcaSlicer, PrusaSlicer o Cura",
        b: "<p>Abre el archivo, elige tu impresora y tu filamento, y revisa estos ajustes:</p><ul><li><strong>Altura de capa:</strong> 0,2 mm es un buen punto de partida.</li><li><strong>Paredes:</strong> 2 o 3 para piezas firmes.</li><li><strong>Relleno:</strong> 15 – 20 % para piezas decorativas; más si la pieza va a recibir fuerza.</li><li><strong>Soportes:</strong> actívalos solo si hay partes en el aire o voladizos muy inclinados.</li><li><strong>Brim (borde):</strong> ayuda a que piezas altas o de base pequeña no se despeguen.</li></ul><p>Pulsa <strong>Laminar</strong> y revisa la vista previa capa por capa antes de imprimir.</p>" },
      { t: "Imprime y vigila", s: "Sobre todo los primeros minutos",
        b: "<ul><li>Envía el archivo por Wi-Fi, USB o tarjeta SD, según tu impresora.</li><li>Quédate mirando la <strong>primera capa</strong>: si no pega bien, cancela, limpia la cama y vuelve a empezar.</li><li>No dejes la impresora encendida sin nadie cerca durante mucho tiempo y ponla en un lugar ventilado.</li></ul>" },
      { t: "Retira y da el acabado", s: "Quitar soportes y pulir",
        b: "<ul><li>Espera a que la cama se enfríe: muchas piezas se sueltan solas.</li><li>Quita los soportes con alicate o espátula, con cuidado.</li><li>Lija bordes y marcas; puedes pintar o sellar si quieres un acabado especial.</li></ul><p class=\"tip\">Para piezas de varios colores sin pintar, se usa una impresora con cambio automático de filamento (por ejemplo, un sistema AMS) y el archivo 3MF ya pintado por colores.</p>" }
    ],
    fil: { h: "¿Qué filamento uso?", rows: [
      ["PLA", "El más fácil. Piezas decorativas y de uso general. Se deforma con el calor (por ejemplo, dentro de un carro al sol)."],
      ["PETG", "Más resistente y aguanta más calor que el PLA. Un poco más difícil de imprimir."],
      ["TPU", "Flexible, como caucho. Para fundas y piezas que se doblan. Imprime despacio."],
      ["ABS / ASA", "Aguantan calor y exterior, pero necesitan impresora cerrada y buena ventilación."]
    ]},
    prob: { h: "Problemas comunes", rows: [
      ["No pega a la cama", "Limpia con alcohol, revisa la calibración, usa brim y baja la velocidad de la primera capa."],
      ["Hilos entre partes", "Seca el filamento y ajusta la retracción o baja un poco la temperatura."],
      ["Esquinas levantadas", "Usa brim, evita corrientes de aire y revisa la temperatura de la cama."],
      ["Capas que no se unen", "Sube un poco la temperatura de la boquilla o baja la velocidad."],
      ["Boquilla tapada", "Calienta la boquilla y haz una limpieza o un «cold pull» según el manual."]
    ]}
  },
  en: {
    steps: [
      { t: "Understand how it works", s: "What a 3D printer does",
        b: "<p>The most common printer (FDM) melts a plastic thread called <strong>filament</strong> and lays it down layer by layer, from the bottom up, until the part is formed.</p><p>The path is always the same: <strong>3D model</strong> (STL or 3MF) → <strong>slicer</strong> (software that turns it into instructions) → <strong>printer</strong>.</p>" },
      { t: "Get the basics", s: "What you need to start",
        b: "<ul><li><strong>An FDM printer.</strong> For a first one, look for automatic bed leveling and one that comes mostly assembled.</li><li><strong>PLA filament</strong>, 1.75 mm (the easiest to print).</li><li><strong>A computer</strong> to prepare the files.</li><li>Small tools: scraper, flush cutters, fine sandpaper and isopropyl alcohol to clean the bed.</li></ul><p class=\"tip\">Check your printer's build volume (the largest size it can print) before choosing a big model.</p>" },
      { t: "Set up and calibrate", s: "The first layer is everything",
        b: "<ul><li>Follow the manufacturer's manual and run its <strong>automatic calibration</strong> if it has one.</li><li>Clean the bed with isopropyl alcohol: finger grease stops parts from sticking.</li><li>Print the test file that comes with the printer first.</li></ul><p class=\"tip\">If the first layer comes out slightly squished and even, you're good. Round, loose lines mean the nozzle is too far; almost no plastic means it's too close.</p>" },
      { t: "Get a model", s: "Download it or design it",
        b: "<p>Download models from sites like <strong>Cults3D</strong>, Printables or MakerWorld, or design your own in Tinkercad (free and simple) or Fusion.</p><ul><li><strong>STL:</strong> just the shape of the part.</li><li><strong>3MF:</strong> shape plus settings, colors and placement. Great if your slicer opens it directly.</li></ul><p class=\"tip\">Respect each model's license: many are personal-use only and don't allow selling prints.</p>" },
      { t: "Prepare it in the slicer", s: "Bambu Studio, OrcaSlicer, PrusaSlicer or Cura",
        b: "<p>Open the file, choose your printer and filament, and check these settings:</p><ul><li><strong>Layer height:</strong> 0.2 mm is a good starting point.</li><li><strong>Walls:</strong> 2 or 3 for sturdy parts.</li><li><strong>Infill:</strong> 15–20% for decorative parts; more if the part takes force.</li><li><strong>Supports:</strong> only if there are parts in mid-air or steep overhangs.</li><li><strong>Brim:</strong> helps tall or small-footprint parts stay stuck.</li></ul><p>Press <strong>Slice</strong> and check the layer-by-layer preview before printing.</p>" },
      { t: "Print and watch", s: "Especially the first minutes",
        b: "<ul><li>Send the file over Wi-Fi, USB or SD card, depending on your printer.</li><li>Watch the <strong>first layer</strong>: if it doesn't stick, cancel, clean the bed and start again.</li><li>Don't leave the printer running unattended for long, and keep it in a ventilated spot.</li></ul>" },
      { t: "Remove and finish", s: "Supports off, smooth it out",
        b: "<ul><li>Let the bed cool: many parts pop off on their own.</li><li>Remove supports carefully with cutters or a scraper.</li><li>Sand edges and marks; paint or seal for a special finish.</li></ul><p class=\"tip\">Multi-color parts without painting need a printer with automatic filament changing (for example, an AMS system) and a 3MF file already painted by color.</p>" }
    ],
    fil: { h: "Which filament?", rows: [
      ["PLA", "Easiest. Decorative and everyday parts. Softens with heat (for example, in a car in the sun)."],
      ["PETG", "Tougher and more heat-resistant than PLA. A bit harder to print."],
      ["TPU", "Flexible, rubber-like. For cases and bendy parts. Print slowly."],
      ["ABS / ASA", "Handle heat and outdoors, but need an enclosed printer and good ventilation."]
    ]},
    prob: { h: "Common problems", rows: [
      ["Won't stick to the bed", "Clean with alcohol, check calibration, add a brim and slow the first layer."],
      ["Strings between parts", "Dry the filament and tune retraction, or lower the temperature a little."],
      ["Lifting corners", "Use a brim, avoid drafts and check bed temperature."],
      ["Layers not bonding", "Raise nozzle temperature slightly or slow down."],
      ["Clogged nozzle", "Heat the nozzle and clean it or do a cold pull per the manual."]
    ]}
  }
};
