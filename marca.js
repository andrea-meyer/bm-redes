// =========================================================================
// CONTENIDO DE LA MARCA · BUENA MADERA (editable)
// =========================================================================
// Este archivo tiene todo lo que la app sabe de Buena Madera: cómo habla,
// qué vende, qué maderas usa, qué hashtags y palabras clave prefiere y
// cómo tienen que ser las fotos. La IA (Gemini) lo usa para escribir los
// textos y para pedir las fotos. Cambiar algo acá cambia lo que genera.
//
// Reglas para editar:
// - Respetar comas y comillas. Cada elemento de una lista termina en coma.
// - Los "id" no llevan espacios ni tildes.
// =========================================================================

window.BM_MARCA = {
  nombre: 'Buena Madera',
  firma: 'Buena Madera · Meyer',
  usuario: '@buenamadera.meyer',
  ubicacion: 'Buenos Aires, Argentina',
  lema: 'El arte de preservar lo noble',

  // Cómo habla la marca. Se le pasa tal cual a la IA.
  voz: [
    'Español rioplatense, con voseo (tenés, elegí, escribinos).',
    'Cálida, artesanal y sobria. Premium pero cercana: nunca pretenciosa ni vendedora agresiva.',
    'Habla del ritual, del tiempo, del respeto por la madera nacional y del legado que pasa de generación en generación.',
    'Frases cortas. Imágenes sensoriales: vetas, aroma, textura, luz del taller.',
    'Emojis con moderación (máximo 3 en todo el texto). Preferir 🌳 🪵 🔥 🤎 ✨ 📦 📩.',
    'No inventar precios, medidas, plazos ni promociones que no estén en la idea.'
  ],

  // Ideas y frases propias de la marca (la IA se inspira, no las copia siempre)
  frases: [
    'No fabricamos, cuidamos el ritual.',
    'La paciencia como único estándar de calidad.',
    'El arte de preservar lo noble.',
    'La madera no miente.',
    'Piezas únicas que destacan en tu mesa.',
    'El legado y el alma de la madera nacional en tu cocina.'
  ],

  // Datos que la IA puede usar como argumentos (son reales)
  datos: [
    '100% maderas nacionales, de bosques con manejo sustentable.',
    'Curado de 72 horas en aceite y bálsamos orgánicos.',
    'Técnica End Grain (grano final): cuida el filo del cuchillo y las marcas de corte se "autocuran".',
    'Encolado hidráulico, secado natural y estabilización.',
    'Cada pieza se entrega con bálsamo de cera de abejas y una guía impresa de cuidado.',
    'Se hacen piezas a medida y grabados láser (7 días hábiles en piezas disponibles).',
    'Envíos: se despachan en 48 h; el correo suele tardar hasta 7 días.',
    'Taller artesanal en Buenos Aires. Javier Meyer elige personalmente las maderas.'
  ],

  // SEO: palabras que conviene que aparezcan (en la primera línea del texto si se puede)
  palabrasClave: [
    'tablas de madera', 'tabla end grain', 'tablas artesanales', 'maderas nacionales',
    'tabla para asado', 'tabla de picada', 'tabla de cocina', 'regalo artesanal',
    'carpintería artesanal', 'Buenos Aires'
  ],

  // Hashtags: siempre van los fijos; la IA suma otros según el tema
  hashtagsFijos: ['#BuenaMadera', '#MaderaNacional'],
  hashtagsSugeridos: [
    '#TablasDeMadera', '#EndGrain', '#TablaEndGrain', '#HechoAMano', '#Artesanal',
    '#TablaDePicada', '#TablaParaAsado', '#Picada', '#Asado', '#CocinaArgentina',
    '#Carpinteria', '#CarpinteriaArtesanal', '#Woodworking', '#DiseñoArgentino',
    '#RegaloArtesanal', '#Guayubira', '#Lapacho', '#Peteribi', '#HechoEnArgentina', '#BuenosAires'
  ],

  // Cierres para la publicación (la IA elige o propone uno parecido)
  cierres: [
    'Consultas y pedidos por mensaje directo 📩',
    'Escribinos y armamos la tuya 🌳',
    'Piezas disponibles y a medida. Consultanos por DM.',
    'Link en la bio para ver la colección.'
  ]
};

// -------------------------------------------------------------------------
// ¿QUÉ QUERÉS PUBLICAR? → tarjetas de la primera pantalla
// - ejemploFoto / ejemploHistoria: el texto gris de ayuda en cada campo.
// - objetivo: el objetivo que se marca solo al elegir el tema.
// -------------------------------------------------------------------------
window.BM_TEMAS = [
  { id: 'producto',   icono: '🪵', label: 'Una pieza',        objetivo: 'vender',
    ejemploFoto: 'Tabla end grain de guayubira y lapacho sobre una mesada de mármol, con cuchillo y hierbas',
    ejemploHistoria: 'Terminamos esta tabla, quedan 2 disponibles, ideal para regalar' },
  { id: 'taller',     icono: '🔨', label: 'El taller',        objetivo: 'inspirar',
    ejemploFoto: 'Manos lijando una tabla en el banco de trabajo, viruta y luz cálida de tarde',
    ejemploHistoria: 'Cómo es el proceso: encolado, prensado y 72 hs de curado' },
  { id: 'madera',     icono: '🌳', label: 'Una madera',       objetivo: 'educar',
    ejemploFoto: 'Primer plano de las vetas de un tablón de peteribí recién cepillado',
    ejemploHistoria: 'De dónde viene el peteribí y por qué es ideal para la cocina' },
  { id: 'cuidado',    icono: '🍯', label: 'Cuidado y cera',   objetivo: 'educar',
    ejemploFoto: 'Lata de cera de abejas abierta junto a una tabla y un paño de lino',
    ejemploHistoria: 'Cada cuánto encerar la tabla y por qué no va al lavavajillas' },
  { id: 'mesa',       icono: '🧀', label: 'En la mesa',       objetivo: 'inspirar',
    ejemploFoto: 'Picada con quesos, fiambres y vino tinto sobre una tabla, en una mesa al aire libre',
    ejemploHistoria: 'La tabla como protagonista del encuentro con amigos' },
  { id: 'medida',     icono: '📐', label: 'A medida',         objetivo: 'vender',
    ejemploFoto: 'Tabla grande con un grabado láser personalizado sobre una isla de cocina',
    ejemploHistoria: 'Hacemos tablas a medida y con grabado: para la parrilla, la isla o un regalo' },
  { id: 'regalo',     icono: '🎁', label: 'Para regalar',     objetivo: 'vender',
    ejemploFoto: 'Tabla envuelta en papel kraft con cordón, junto a la lata de cera y la tarjeta de cuidado',
    ejemploHistoria: 'Se acercan las fiestas: un regalo que dura toda la vida' },
  { id: 'marca',      icono: '✨', label: 'Quiénes somos',     objetivo: 'comunidad',
    ejemploFoto: 'Javier en el taller sosteniendo una tabla terminada, delantal de cuero, luz natural',
    ejemploHistoria: 'Por qué empezamos Buena Madera y qué nos mueve' },
  { id: 'otro',       icono: '💬', label: 'Otra cosa',         objetivo: 'comunidad',
    ejemploFoto: 'Describí la foto que te imaginás',
    ejemploHistoria: 'Contá qué querés comunicar' }
];

window.BM_OBJETIVOS = [
  { id: 'vender',    label: 'Vender / consultas' },
  { id: 'inspirar',  label: 'Inspirar' },
  { id: 'educar',    label: 'Enseñar' },
  { id: 'comunidad', label: 'Cercanía' }
];

// Maderas (chips opcionales en la primera pantalla)
window.BM_MADERAS = [
  { id: 'guayubira', label: 'Guayubira', desc: 'Vetas oscuras y zonas claras en contraste. Muy dura y resistente. Norte argentino.' },
  { id: 'lapacho',   label: 'Lapacho',   desc: 'Oscura, densa y nativa del norte. Contraste dramático en los encolados.' },
  { id: 'peteribi',  label: 'Peteribí',  desc: 'Tonos dorados y veta larga y fina. Sobria, estable y fácil de cuidar. Misionera.' },
  { id: 'zoita',     label: 'Zoita',     desc: 'Rojiza con vetas oscuras que parecen pinceladas. Dura y con mucho carácter. Yungas.' },
  { id: 'guatambu',  label: 'Guatambú',  desc: 'Clara, lisa y pareja. La madera de la cuchara de palo de toda la vida.' },
  { id: 'laurel',    label: 'Laurel',    desc: 'Cálida, de tonos miel y oliva con brillo natural. Liviana y agradable.' },
  { id: 'cedro',     label: 'Cedro',     desc: 'Rosado, liviano y aromático.' },
  { id: 'eucalipto', label: 'Eucalipto', desc: 'Nobleza sustentable.' }
];

// Productos (chips opcionales en la primera pantalla)
window.BM_PRODUCTOS = [
  { id: 'endgrain',  label: 'Tabla End Grain',   desc: 'Tabla de corte de grano final, gruesa y pesada, mosaico de bloques de maderas combinadas.' },
  { id: 'picada',    label: 'Tabla de picada',   desc: 'Tabla de presentación para quesos y embutidos, con canaleta de goteo y asas ocultas.' },
  { id: 'corte',     label: 'Tabla de corte',    desc: 'Tabla de cocina de listones de maderas nacionales combinadas, de 4 a 5 cm de espesor.' },
  { id: 'soporte',   label: 'Con patas de goma', desc: 'Tabla pesada con soportes inferiores de goma y tornillería de acero inoxidable.' },
  { id: 'medida',    label: 'A medida',          desc: 'Tabla hecha según las medidas de la cocina o la parrilla, con grabado opcional.' },
  { id: 'cera',      label: 'Cera de abejas',    desc: 'Lata redonda de bálsamo de cera de abejas 100% natural para madera, etiqueta marrón y crema.' }
];

// -------------------------------------------------------------------------
// ESTILO DE LAS FOTOS GENERADAS (se le agrega a todo pedido de foto)
// Va en inglés porque los modelos de imagen lo siguen mejor.
// -------------------------------------------------------------------------
window.BM_ESTILO_FOTO = {
  // Estilo tomado de las fotos retocadas de la marca: interiores cálidos y en penumbra,
  // mesada de granito oscuro, luz baja de lámparas, maderas con mucho color.
  base: 'Photorealistic editorial photograph for an artisan woodworking brand from Argentina. ' +
        'Handcrafted cutting boards made of Argentine native hardwoods in bold stripes: deep red, honey gold, pale cream and dark brown woods, satin oiled finish, rounded edges. ' +
        'Warm, moody, low-key lighting from warm under-cabinet lamps or a side window at golden hour; deep soft shadows, rich glowing wood tones, high detail on the grain. ' +
        'Settings: a modern warm kitchen with dark granite countertop, fresh herbs in pots, pepper mill and spices; or a rustic carpentry workshop with sawdust and timber; or an Argentine asado with grilled meat. ' +
        'Shallow depth of field, cinematic but natural color grading, shot on a full-frame camera, 35-50mm lens.',
  evitar: 'No text, no letters, no logos, no watermarks, no brand names, no plastic, no cartoon or illustration style, no distorted hands, no extra fingers.',
  // Espacio libre para el título, según el diseño elegido
  espacio: {
    abajo:  'Composition leaves calm, uncluttered negative space in the lower third for a headline.',
    arriba: 'Composition leaves calm, uncluttered negative space in the upper third for a headline.',
    centro: 'Subject centered with breathing room around it.'
  }
};

// -------------------------------------------------------------------------
// RETOQUES PARA FOTOS PROPIAS ("Retocarla con IA")
// Se basan en cómo se retocaron las fotos crudas del taller: la pieza queda
// IGUAL y se cambia la luz, el color y (según el estilo) el lugar.
// -------------------------------------------------------------------------
window.BM_RETOQUE_REGLA =
  'Usá la foto adjunta. La pieza de madera tiene que quedar EXACTAMENTE igual: misma forma, mismas medidas, misma combinación y orden de maderas, mismas vetas y mismos colores reales. ' +
  'No agregues ni quites partes de la pieza. Resultado fotorrealista, como una foto profesional de producto, sin texto, sin logos nuevos y sin marcas de agua. ' +
  '(Keep the wooden piece identical to the original photo.)';

window.BM_RETOQUES = [
  { id: 'luz',    label: '✨ Mejorar luz y color',
    pedido: 'Mantené la misma escena y el mismo encuadre. Mejorá la luz: cálida, suave, tipo atardecer, con sombras profundas. Colores de la madera ricos e intensos, más nitidez y contraste. Ordená o quitá objetos que distraen (cables, bolsas, desorden) y prolijá el fondo.' },
  { id: 'cocina', label: '🍳 Llevar a la cocina',
    pedido: 'Llevá la pieza a una cocina moderna y cálida: mesada de granito oscuro, macetas con hierbas frescas, molinillo de pimienta, luz baja y cálida de lámparas bajo alacena, fondo desenfocado, ambiente íntimo.' },
  { id: 'asado',  label: '🔥 Con asado',
    pedido: 'Poné la pieza sobre una mesada junto a una parrilla, con un corte de carne asada jugoso y cortado en fetas, cuchillo de asador y un cuenco de chimichurri. Luz cálida, humo suave.' },
  { id: 'taller', label: '🔨 En el taller',
    pedido: 'Llevá la pieza a un taller de carpintería artesanal: banco de trabajo de madera gastada, viruta y aserrín, herramientas antiguas, listones apilados, luz cálida de ventana con polvo en suspensión.' },
  { id: 'mesa',   label: '🧀 Picada en la mesa',
    pedido: 'Poné la pieza sobre una mesa de madera rústica con una picada: quesos, fiambres, higos, frutos secos y una copa de vino tinto. Luz de tarde cálida, servilleta de lino.' },
  { id: 'limpio', label: '⬜ Fondo limpio',
    pedido: 'Dejá la pieza como protagonista sobre una superficie de piedra clara o lino, fondo liso y despejado en tonos cálidos neutros, luz suave de estudio con sombra natural.' }
];

// -------------------------------------------------------------------------
// FOTOS DE LA MARCA (para usar sin generar). Archivos en assets/fotos/
// y su miniatura en assets/fotos/mini/ (mismo nombre).
// -------------------------------------------------------------------------
window.BM_FOTOS = [
  { archivo: 'cocina-granito-1.webp',        label: 'Cocina granito 1' },
  { archivo: 'cocina-granito-2.webp',        label: 'Cocina granito 2' },
  { archivo: 'asado-sobre-tabla.webp',       label: 'Asado sobre tabla' },
  { archivo: 'asado-mesada.webp',            label: 'Asado en la mesada' },
  { archivo: 'detalle-tabla-logo.webp',      label: 'Detalle con logo' },
  { archivo: 'tabla-mesa-madera.webp',       label: 'Tabla en la mesa' },
  { archivo: 'taller-sierra-bloques.webp',   label: 'Sierra y bloques' },
  { archivo: 'taller-listones.webp',         label: 'Listones' },
  { archivo: 'artesano-en-el-taller.webp',   label: 'Javier en el taller' },
  { archivo: 'taller-tabla-en-proceso.webp', label: 'Tabla en proceso' },
  { archivo: 'encolado-prensas.webp',        label: 'Encolado' },
  { archivo: 'banco-de-trabajo.webp',        label: 'Banco de trabajo' },
  { archivo: 'tablas-terminadas-patio.webp', label: 'Tablas terminadas' },
  { archivo: 'detalle-vetas.webp',           label: 'Detalle' },
  { archivo: 'tabla-picada-vino.webp',       label: 'Picada y vino' },
  { archivo: 'tabla-en-la-cocina.webp',      label: 'En la cocina' },
  { archivo: 'cocina-ventana-1.webp',        label: 'Cocina 1' },
  { archivo: 'cocina-ventana-2.webp',        label: 'Cocina 2' },
  { archivo: 'cocina-moderna.webp',          label: 'Cocina moderna' },
  { archivo: 'tabla-hojas-1.webp',           label: 'Tabla y hojas 1' },
  { archivo: 'tabla-hojas-2.webp',           label: 'Tabla y hojas 2' },
  { archivo: 'tabla-hojas-3.webp',           label: 'Tabla y hojas 3' },
  { archivo: 'tablas-sobre-pano.webp',       label: 'Tablas en paño' },
  { archivo: 'cera-de-abeja.webp',           label: 'Cera de abejas' },
  { archivo: 'guia-de-cuidado.webp',         label: 'Guía de cuidado' },
  { archivo: 'sello-grabado.webp',           label: 'Sello' },
  { archivo: 'sellos-de-bronce.webp',        label: 'Sellos de bronce' },
  { archivo: 'tabla-de-viaje-londres.webp',  label: 'De viaje' },
  { archivo: 'instagram-celular.webp',       label: 'Instagram' }
];
