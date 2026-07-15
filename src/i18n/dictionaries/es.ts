import type { Dictionary } from "../types";

// Spanish — first-pass translation of the approved PT copy.
// Review with a native ES copywriter before launch.
const es: Dictionary = {
  meta: {
    title: "Nascente — La Biblia para leer con calma",
    description:
      "Una Biblia hecha para leer de verdad: tipografía cuidada, lectura totalmente sin conexión y tus subrayados, notas y planes sincronizados en todos tus dispositivos.",
    localeName: "Español"
  },
  nav: {
    features: "Recursos",
    themes: "Temas",
    faq: "Preguntas",
    download: "Descargar"
  },
  hero: {
    eyebrow: "Biblia sin conexión · Portugués y Español",
    title: "La Palabra, con toda la calma que merece.",
    subtitle:
      "Una Biblia hecha para leer de verdad: tipografía cuidada, lectura totalmente sin conexión y tus subrayados, notas y planes sincronizados en todos tus dispositivos.",
    appStoreSmall: "Descargar en la",
    appStore: "App Store",
    googlePlaySmall: "Disponible en",
    googlePlay: "Google Play",
    rating: "4,9 en la App Store · más de 3 mil reseñas"
  },
  valueProp: {
    eyebrow: "Por qué Nascente",
    title: "Hecha para quienes leen todos los días.",
    body: "Sin anuncios, sin feed social, sin culpa. Solo tú y el texto — con las herramientas justas cuando las necesites."
  },
  reading: {
    eyebrow: "Lectura",
    title: "Una página, no una pantalla de app.",
    body: "Literata, una fuente pensada para la lectura larga. Ajusta el tamaño del texto, elige el tema y lee durante horas sin cansar la vista. La Biblia es la protagonista — lo demás se aparta.",
    tags: ["Tamaño ajustable", "Sin anuncios", "Versículos por línea base"]
  },
  features: [
    {
      icon: "offline",
      title: "Lectura sin conexión",
      body: "Descarga una traducción una vez y lee en cualquier lugar, sin conexión y sin prisa."
    },
    {
      icon: "book",
      title: "Varias traducciones",
      body: "Lee gratis en español, portugués e inglés, con clásicas como Reina-Valera y Almeida en Pro. Cambia con un solo toque."
    },
    {
      icon: "highlight",
      title: "Subrayados y notas",
      body: "Marca versículos por color y escribe tus anotaciones junto al texto."
    },
    {
      icon: "plans",
      title: "Planes de lectura",
      body: "Salmos en 30 días, Proverbios y planes que tú mismo creas, a tu ritmo."
    },
    {
      icon: "sync",
      title: "Sincronización segura",
      body: "Todo se guarda primero en el dispositivo — nada se pierde, ni sin conexión. Inicia sesión y se sincroniza entre tus dispositivos."
    },
    {
      icon: "themes",
      title: "Tres temas",
      body: "Claro, sepia y oscuro — para la mañana, la tarde y la lectura antes de dormir."
    }
  ],
  themes: {
    eyebrow: "Tres temas",
    title: "Una lectura cómoda a cualquier hora del día.",
    reference: "Juan 1",
    verseNumber: "1",
    verse: "En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.",
    light: "Claro",
    sepia: "Sepia",
    dark: "Oscuro"
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Todo lo que quieres saber.",
    contactPrefix: "¿Sigues con dudas? Escríbenos a",
    contactEmail: "info@nascente.app",
    items: [
      {
        q: "¿Nascente es gratis?",
        a: "Sí. La lectura completa en las traducciones gratuitas y las funciones esenciales son gratuitas. Nascente Pro añade las traducciones clásicas, subrayados, notas, planes de lectura y estudio con IA — pero nunca interrumpe tu lectura."
      },
      {
        q: "¿Funciona sin internet?",
        a: "Sí. Descarga una traducción una sola vez y lee sin conexión para siempre. Tus subrayados y notas se guardan en el dispositivo y se sincronizan cuando vuelves a estar en línea."
      },
      {
        q: "¿Qué traducciones están disponibles?",
        a: "Gratis: la Nueva Biblia Viva (Open, en español y portugués) y la American Standard Version (inglés). Pro desbloquea las clásicas — Reina-Valera 1909 y Sagradas Escrituras 1569, Almeida 1911 y Bíblia Livre, y la KJV y la World English Bible. Todas incluidas y totalmente sin conexión."
      },
      {
        q: "¿Mis subrayados quedan guardados?",
        a: "Sí — todo se guarda primero en el dispositivo, así funciona totalmente sin conexión y nada se pierde. Crea una cuenta gratuita y tus subrayados, notas y planes también se sincronizan entre tus dispositivos."
      },
      {
        q: "¿Hay versión para Android y iPhone?",
        a: "Sí, para iOS y Android, con la misma experiencia de lectura y sincronización entre ambos."
      },
      {
        q: "¿Qué incluye Nascente Pro?",
        a: "Las traducciones clásicas, subrayados, notas y marcadores, planes de lectura y estudio con IA (explicaciones, resúmenes de capítulo y devocionales)."
      }
    ]
  },
  closing: {
    title: "Empieza a leer hoy, con calma.",
    body: "Gratis para empezar. Descarga Nascente y lleva la Palabra contigo — donde estés, con o sin internet."
  },
  footer: {
    tagline: "Una Biblia para leer con calma.",
    site: "nascente.app",
    productTitle: "Producto",
    product: [
      { label: "Recursos", href: "#recursos" },
      { label: "Temas de lectura", href: "#temas" },
      { label: "Nascente Pro", href: "#baixar" },
      { label: "Novedades", href: "#baixar" }
    ],
    supportTitle: "Soporte",
    support: [
      { label: "Preguntas frecuentes", href: "#perguntas" },
      { label: "Contacto", href: "mailto:info@nascente.app" },
      { label: "Estado", href: "#" }
    ],
    legalTitle: "Legal",
    legal: [
      { label: "Privacidad", href: "#" },
      { label: "Términos de uso", href: "#" }
    ],
    copyright: "© 2026 Nascente · Hecho con cuidado para lectores."
  }
};

export default es;
