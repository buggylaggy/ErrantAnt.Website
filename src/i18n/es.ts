import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: aprende idiomas leyendo",
    homeDescription: "Un lector para quienes aprenden idiomas que cuenta cada palabra que encuentras y guarda las frases en las que la encontraste.",
    privacyTitle: "Política de privacidad · Errant Ant",
    privacyDescription: "La política de privacidad de la aplicación Errant Ant.",
    socialAlt: "Errant Ant: aprende idiomas leyendo, sobre una pintura de un libro abierto en un escritorio de biblioteca"
  },
  nav: {
    home: "Inicio de Errant Ant",
    tryPage: "Prueba una página",
    features: "Funciones",
    languages: "Idiomas",
    privacy: "Privacidad",
    getOnSteam: "Consíguelo en Steam",
    language: "Idioma"
  },
  store: {
    getItOn: "Disponible en",
    demo: "Prueba la demo gratuita",
    microsoftAlt: "Descargar de Microsoft Store",
    platforms: "Windows, macOS y Linux en Steam · Windows en Microsoft Store"
  },
  hero: {
    eyebrow: "Un lector para quienes aprenden idiomas",
    tagline: "Aprende idiomas leyendo.",
    lede: "Lee tus propios libros en el idioma que estás aprendiendo. Errant Ant cuenta cada palabra que encuentras y cada palabra que consultas, y colorea cada una según lo bien que la conoces de verdad. Sin tarjetas de memoria ni puntuaciones que llevar."
  },
  try: {
    eyebrow: "Prueba una página",
    title: "Ve lo que sabes mientras lees.",
    intro: "Las palabras que aún necesitas destacan; las que ya conoces se desvanecen. Haz clic en una palabra coloreada para abrirla en el panel de palabras y luego dile qué tal te ha ido.",
    tabsLabel: "Idioma del libro",
    countedAs: "contada como {0}",
    howDidYouDo: "¿Qué tal te ha ido?"
  },
  app: {
    knownOf: "conocida · {0} de {1}",
    meaning: "Significado",
    metIn: "Encontrada en",
    didNotKnowIt: "No lo sabía",
    knewIt: "Lo sabía",
    mastered: "Dominada"
  },
  loop: {
    eyebrow: "Cómo funciona",
    title: "Un aprendizaje que lleva sus propias cuentas.",
    intro: "Sin mazos que preparar ni botones que puntuar. Leer es la práctica; Errant Ant lleva la cuenta.",
    steps: [
      { title: "Lee", text: "Abre tu propio libro en EPUB, PDF, TXT o Markdown, o uno gratuito del Proyecto Gutenberg. Pasa la página y cada palabra que contiene cuenta como encontrada." },
      { title: "Consulta", text: "Haz clic en una palabra, o arrastra sobre una expresión, para abrirla en el panel de palabras: tu significado, diccionarios sin conexión, una traducción y cada frase en la que la encontraste." },
      { title: "Mira cómo se desvanece", text: "Las palabras que entiendes sin ayuda pierden su color. Las que aún necesitas destacan, así que la página siguiente te muestra dónde mirar." }
    ]
  },
  features: {
    eyebrow: "Funciones",
    title: "Hecho para quienes leen.",
    items: {
      start: {
        eyebrow: "Página de inicio",
        title: "Un escritorio propio.",
        text: "El libro que estás leyendo, las palabras que estás aprendiendo y los tableros que estás construyendo, como mosaicos sobre una página pintada. Ancla lo que importa y ordénalo a tu manera.",
        alt: "La página de inicio de Errant Ant: mosaicos de libros, palabras y tableros sobre una pintura"
      },
      reader: {
        eyebrow: "Lector y panel de palabras",
        title: "Páginas limpias y un panel para cada palabra.",
        text: "Lectura por páginas con la fuente, el tamaño y el espaciado que elijas. Haz clic en una palabra para ver lo bien que la conoces, tu propio significado, diccionarios en su idioma y en inglés, y las frases en las que la encontraste.",
        alt: "Un libro abierto en el lector de Errant Ant con palabras coloreadas y el panel de palabras al lado"
      },
      translate: {
        eyebrow: "Traducir",
        title: "Una traducción que se queda contigo.",
        text: "Los paquetes de traducción sin conexión funcionan en tu ordenador. Conecta tu propia IA y las palabras se traducen tal como se usan en la frase. En un Mac, consulta texto en cualquier aplicación con un atajo.",
        alt: "El panel Traducir de Errant Ant con una frase y su traducción"
      },
      vocabulary: {
        eyebrow: "Vocabulario y Expresiones",
        title: "Todo lo que has encontrado, en orden.",
        text: "Cada palabra y expresión con sus recuentos, ordenadas por lo bien que las conoces, por cuándo las añadiste o por cuándo las consultaste por última vez. Importa tus propias listas desde texto, CSV o TSV.",
        alt: "La página Vocabulario con palabras y lo bien que se conoce cada una"
      },
      map: {
        eyebrow: "Mapa",
        title: "Tableros para ver cómo se relacionan las palabras.",
        text: "Coloca palabras, notas, imágenes y trazos de lápiz en tableros infinitos por capas, enlaza palabras relacionadas y comparte un tablero como archivo.",
        alt: "Un tablero del Mapa con palabras enlazadas en torno a sus raíces"
      }
    },
    extras: [
      { title: "Diccionarios sin conexión", text: "Wikcionario en cada idioma y en inglés, Open English WordNet, JMdict y CC-CEDICT, descargados cuando los activas." },
      { title: "Tu propia IA, si la quieres", text: "Conecta OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq o un servidor local para traducir en contexto, generar lecturas a tu nivel y escuchar voces naturales." },
      { title: "Sincronización a tu manera", text: "Mantén tu biblioteca al día entre ordenadores mediante un servidor WebDAV que tú elijas. Sin cuenta con nosotros." },
      { title: "Sin cuenta, sin anuncios", text: "Tus libros y tu aprendizaje se quedan en tu ordenador. Nada en lo que registrarse, nada que te rastree." }
    ]
  },
  languages: {
    eyebrow: "Idiomas",
    title: "Lee en {0} idiomas. Úsalo en todos ellos.",
    text: "Los libros en cualquiera de ellos se cuentan palabra por palabra, chino y japonés incluidos, y la propia aplicación habla cada uno."
  },
  getIt: {
    title: "Tu próximo libro te espera.",
    text: "Empieza con la demo gratuita o trae toda tu biblioteca."
  },
  footer: {
    tagline: "Aprende idiomas leyendo.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Política de privacidad",
    contact: "Contacto"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Política de privacidad",
    effective: "En vigor desde el 2 de diciembre de 2026",
    englishPrevails: "Esta es una traducción. Si difiere de la versión en inglés, se aplica la versión en inglés.",
    promiseTitle: "No recopilamos datos personales.",
    promiseText: "Errant Ant no necesita cuenta y no contiene analíticas, publicidad, rastreo ni informes de errores. Nuestro único servidor es el de la traducción con IA gratuita, que solo recibe las palabras que le pides traducir y no conserva nada que te identifique.",
    sections: [
      {
        title: "Datos guardados en tu dispositivo",
        paragraphs: [
          "Tus libros, tu progreso de lectura, tu vocabulario, tus notas, tus tableros y tus ajustes, incluidas las claves de API que introduzcas, se guardan en tu dispositivo. No se nos envían. Las consultas de diccionario y las traducciones sin conexión se realizan en tu dispositivo."
        ]
      },
      {
        title: "Funciones de internet que eliges usar",
        paragraphs: ["Errant Ant solo se conecta a internet cuando usas una función que lo necesita:"],
        items: [
          "**Proyecto Gutenberg** y sus réplicas, cuando exploras su catálogo o descargas un libro.",
          "**GitHub**, cuando descargas un diccionario o un paquete de traducción.",
          "**Traducción con IA gratuita** (versiones de Steam). Cuando traduces una palabra o una expresión corta sin una conexión de IA propia, la palabra y sus dos idiomas, nunca su frase, se envían a nuestro servidor de traducción en Cloudflare, junto con un ticket de Steam que muestra que la aplicación procede de Steam. El servidor comprueba el ticket por sí mismo, sin contactar con Valve, y lo descarta, y luego responde a partir de un almacén compartido de palabras y sus traducciones o consulta a OpenRouter, que solo envía la solicitud a proveedores de IA que no conservan datos. No almacenamos ni el ticket, ni tu ID de Steam, ni tu dirección IP; Cloudflare ve tu dirección IP como en cualquier solicitud y solo la usa para limitar con qué frecuencia puede preguntar una misma dirección. Puedes desactivarla en Ajustes → Traducción.",
          "**Servicios de IA que conectas.** Si añades tu propia clave de API de OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq u otro servidor compatible y usas una función de IA, como Traducir con IA, Generar o las voces naturales, el texto que esa función necesita (por ejemplo, una palabra y su frase, un pasaje o tu tema) se envía desde tu dispositivo directamente a ese proveedor, con tu cuenta y según sus condiciones. Si conectas Claude Code o Codex en tu ordenador, Errant Ant pasa la solicitud a ese programa, que la envía a su proveedor. Nosotros nunca la recibimos.",
          "**Sincronización.** Si añades un servidor WebDAV, tu biblioteca se copia a ese servidor y desde él; tú lo eliges y lo controlas."
        ],
        after: "Estos servicios reciben lo que lleva cualquier solicitud por internet, como tu dirección IP, y lo tratan según sus propias políticas de privacidad."
      },
      {
        title: "Consulta del sistema en macOS",
        paragraphs: [
          "Si activas la consulta del sistema, Errant Ant lee el texto que has seleccionado, o la parte de la pantalla que eliges, solo cuando pulsas su atajo, y reconoce el texto con el framework Vision de Apple, en el propio dispositivo. macOS te pide los permisos de Accesibilidad y Grabación de pantalla que necesita. Lo que lee se queda en tu dispositivo, salvo que después uses una función de IA como se describe arriba."
        ]
      },
      {
        title: "Compras",
        paragraphs: [
          "Steam y Microsoft Store gestionan las compras y las descargas según sus propias políticas de privacidad. Errant Ant no recibe de ellos ninguna información de pago ni de cuenta."
        ]
      },
      {
        title: "Eliminar tus datos",
        paragraphs: [
          "Puedes eliminar tu biblioteca y tus datos de aprendizaje en cualquier momento en Ajustes → Acerca de → Restablecer todos los datos, desactivar la traducción con IA gratuita en Ajustes → Traducción, y quitar las claves de API y los servidores de sincronización en Ajustes. Para eliminarlo todo, incluidos los diccionarios y los paquetes de traducción descargados, desinstala Errant Ant y elimina su carpeta de datos. Las copias en un servidor de sincronización que hayas añadido permanecen allí hasta que las elimines."
        ]
      },
      {
        title: "Cambios en esta política",
        paragraphs: ["Podemos actualizar esta política. Los cambios se publican en esta página con una nueva fecha de entrada en vigor."]
      }
    ],
    contactTitle: "Contacto",
    contactText: "Preguntas sobre esta política:"
  },
  meanings: {
    en: {
      universally: "universalmente; por todos, en todos los casos",
      acknowledged: "reconocido, aceptado como cierto",
      possession: "posesión; el hecho de tener algo",
      fortune: "fortuna, una gran cantidad de dinero",
      "in want of": "necesitado de; sin",
      neighbourhood: "vecindario; la zona donde vives y su gente",
      surrounding: "circundante, de alrededor",
      rightful: "legítimo, que corresponde por derecho",
      property: "propiedad, bien"
    },
    fr: {
      "évêque": "obispo",
      vieillard: "anciano",
      environ: "unos, alrededor de (con un número)",
      occupait: "ocupaba, ejercía",
      "siège": "asiento; aquí, la sede de un obispo",
      quoique: "aunque",
      "en aucune manière": "de ninguna manera",
      bruits: "ruidos; aquí, rumores",
      propos: "comentarios, habladurías",
      "diocèse": "diócesis"
    },
    de: {
      unruhigen: "inquietos, agitados",
      "träumen": "sueños",
      erwachte: "despertó",
      ungeheueren: "monstruoso, enorme",
      ungeziefer: "sabandija, bicho",
      verwandelt: "transformado",
      panzerartig: "como una coraza",
      "gewölbten": "abombado, arqueado",
      "bogenförmigen": "en forma de arco"
    },
    ja: {
      "吾輩": "yo (forma antigua y presuntuosa de decirlo)",
      "名前": "nombre",
      "生れた": "nació",
      "とんと": "(con negación) en absoluto",
      "見当": "una idea, una suposición; 見当がつかぬ: no tener ni idea",
      "薄暗い": "oscuro, en penumbra",
      "記憶": "memoria; 記憶している: recordar"
    }
  }
};

export default es;
