import type { Dictionary } from "../types";

// Spanish — first-pass translation of the approved PT copy.
// Review with a native ES copywriter before launch.
const es: Dictionary = {
  landing: {
    eyebrow: "Biblia sin conexión",
    title: "La Palabra, con toda la calma que merece.",
    intro: "Lee la Biblia sin conexión, explora traducciones gratuitas y estudia a tu ritmo con Nascente.",
    download: "Descargar en App Store",
    android: "Android próximamente",
    features: [
      ["Lee sin conexión", "Las traducciones de la Biblia vienen incluidas, listas para leer sin conexión."],
      ["Resaltados y notas", "Con Pro, resalta versículos, guarda marcadores y escribe notas personales."],
      [
        "Estudio y planes de lectura",
        "Explora planes y herramientas de estudio con IA en Pro. Generar contenido con IA requiere internet."
      ]
    ],
    light: "TEMA 01 · CLARO",
    dark: "TEMA 02 · OSCURO",
    verse: "En el principio era el Verbo, y el Verbo era con Dios.",
    lightCaption: "Una lectura clara durante el día",
    darkCaption: "Una lectura tranquila por la noche",
    faqLabel: "Preguntas y respuestas",
    faqTitle: "Todo lo que quieres saber.",
    contact: "¿Tienes dudas?",
    contactLink: "Escríbenos",
    faq: [
      [
        "¿Nascente es gratuito?",
        "La lectura, la búsqueda y todas las traducciones incluidas son gratuitas. Pro añade resaltados, notas, marcadores, planes y estudio con IA."
      ],
      [
        "¿Se guardan mis resaltados sin conexión?",
        "Los resaltados, marcadores y notas se guardan en el dispositivo y se sincronizan cuando inicias sesión y estás en línea."
      ],
      ["¿Está disponible para iPhone y Android?", "Disponible para iPhone. Android llegará próximamente."]
    ],
    close: "Empieza a leer hoy, con calma.",
    closeSub: "Lectura gratuita · Acceso sin conexión",
    featuresLabel: "Funciones",
    themesLabel: "Temas de lectura",
    languageLabel: "Idioma",
    contactLabel: "Contacto",
    carousel: {
      title: "Conoce la aplicación",
      slides: ["Inicio", "Biblia", "Planes", "Estudio"],
      language: "Pantallas en inglés",
      descriptions: [
        "Pantalla de inicio con versículo del día y progreso de lectura",
        "Lector de la Biblia mostrando el inicio de Génesis",
        "Planes de lectura y progreso",
        "Versículos resaltados en la sección de estudio"
      ]
    }
  },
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
      body: "Lee en español, portugués e inglés — Nueva Traducción BibliaTodo, Reina-Valera 1909, Bíblia Livre, Almeida, KJV y más, todo gratis. Cambia con un solo toque."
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
        a: "Sí. La lectura, la búsqueda y todas las traducciones de la Biblia son gratuitas. Nascente Pro añade subrayados, notas, marcadores, planes de lectura y estudio con IA — pero nunca interrumpe tu lectura."
      },
      {
        q: "¿Funciona sin internet?",
        a: "Sí. Descarga una traducción una sola vez y lee sin conexión para siempre. Tus subrayados y notas se guardan en el dispositivo y se sincronizan cuando vuelves a estar en línea."
      },
      {
        q: "¿Qué traducciones están disponibles?",
        a: "Todas gratis. Español: Nueva Traducción BibliaTodo, Reina-Valera 1909, Nueva Biblia Viva y Sagradas Escrituras 1569. Portugués: Bíblia Livre, Almeida 1911 y Nova Bíblia Viva. Inglés: World English Bible, KJV y American Standard Version. Todas incluidas y totalmente sin conexión."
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
        a: "Subrayados, notas y marcadores, planes de lectura y estudio con IA (explicaciones, resúmenes de capítulo y devocionales)."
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
      { label: "Contacto", href: "mailto:info@nascente.app" }
    ],
    legalTitle: "Legal",
    legal: {
      privacy: "Privacidad",
      terms: "Términos de uso",
      deletion: "Eliminar cuenta"
    },
    copyright: "© 2026 Nascente · Hecho con cuidado para lectores."
  },
  legal: {
    backHome: "Volver a Nascente",
    updated: "Última actualización: 19 de julio de 2026",
    privacy: {
      title: "Política de privacidad",
      updated: "Última actualización el 26 de diciembre de 2026",
      intro:
        "Andradee Apps desarrolla Nascente. Puedes leer la Biblia sin conexión y sin crear una cuenta. Esta política explica qué datos se quedan en tu dispositivo y cuáles tratamos cuando te conectas.",
      sections: [
        {
          heading: "Lectura y sincronización",
          body: [
            "Las traducciones de la Biblia se guardan en tu dispositivo. En modo invitado, no sincronizamos tu progreso ni tu racha entre dispositivos. El análisis de uso puede registrar capítulos leídos e hitos de lectura consecutiva. Al iniciar sesión, sincronizamos el progreso, los planes de lectura, los resaltados, las notas y los marcadores entre dispositivos. Estos datos pueden revelar intereses religiosos."
          ]
        },
        {
          heading: "Tu cuenta",
          body: [
            "Nuestra API y nuestra base de datos PostgreSQL se alojan en Hetzner. Usamos Better Auth para iniciar sesión con correo y contraseña, Apple o Google. Tratamos el identificador de la cuenta, el correo, el nombre, el idioma, los datos de sesión y los datos de perfil que comparte el proveedor de acceso. Las fotos de perfil son opcionales y se guardan de forma privada en Cloudflare R2 con enlaces firmados temporales."
          ]
        },
        {
          heading: "Análisis de uso y grabaciones de sesión",
          body: [
            "Usamos PostHog para entender el uso de Nascente y diagnosticar errores, también en modo invitado. Puede recibir identificadores de dispositivo y sesión, versiones de la aplicación, informes de fallos, pantallas visitadas y acciones como abrir un libro, capítulo o traducción. Al iniciar sesión, vinculamos los eventos a tu identificador de usuario.",
            "PostHog puede grabar interacciones para reproducir sesiones. Lo configuramos para ocultar los campos de texto y las imágenes. Otros textos visibles, incluido el contenido de estudio, pueden aparecer en las grabaciones."
          ]
        },
        {
          heading: "Seguridad y actualizaciones",
          body: [
            "Cloudflare ayuda a proteger el tráfico de red. Usamos Hot Updater para distribuir actualizaciones. Estos servicios pueden tratar direcciones IP, identificadores de instalación, versiones y eventos de actualización."
          ]
        },
        {
          heading: "Herramientas de estudio con IA",
          body: [
            "Cuando solicitas contenido de IA, enviamos a Google Gemini el pasaje o la referencia correspondiente y el tema que introduzcas para un plan. Evita incluir datos personales en tus solicitudes. Podemos guardar en caché el contenido generado y registrar el uso para gestionar límites y costes."
          ]
        },
        {
          heading: "Pagos",
          body: [
            "Apple o Google procesa los pagos. RevenueCat utiliza identificadores de cuenta, registros de compras y restauraciones y el estado de la suscripción para gestionar el acceso Pro. No recibimos los datos de tu tarjeta ni vendemos tus datos personales."
          ]
        },
        {
          heading: "Correo electrónico",
          body: [
            "Resend envía los mensajes de verificación y restablecimiento de contraseña. Podemos pedirte tu opinión según tu plan y su antigüedad. Registramos los envíos y las bajas. El enlace de baja solo cancela los correos de investigación. Seguirás recibiendo los mensajes de la cuenta."
          ]
        },
        {
          heading: "Conservación y eliminación",
          body: [
            "Conservamos los datos sincronizados para ofrecer las funciones de la cuenta. Los resaltados, notas y marcadores eliminados pueden borrarse definitivamente tras 90 días para sincronizar las eliminaciones. Los planes privados de IA inactivos pueden borrarse tras 30 días. Las copias de seguridad y la copia temporal de la migración en Supabase pueden conservar datos tras su eliminación hasta que se borren esas copias.",
            "Para eliminar tu cuenta y el contenido sincronizado, ve a Ajustes → Perfil → Eliminar cuenta. Pueden quedar copias locales en otros dispositivos. Cancela la suscripción por separado en la tienda. Las tiendas y los proveedores pueden conservar registros de transacciones."
          ]
        },
        {
          heading: "Tus derechos y contacto",
          body: [
            "Para solicitar acceso, rectificación o eliminación de datos o consultar sobre las grabaciones, escribe a support@nascente.app. Para otras cuestiones de privacidad, contacta con info@nascente.app. Nascente no se dirige a menores de 13 años y no recopilamos deliberadamente datos de cuenta de esos menores. Actualizamos la fecha de esta política cuando cambia."
          ]
        }
      ]
    },
    terms: {
      title: "Términos de Uso",
      intro:
        "Estos términos rigen el uso de Nascente. Léelos junto con nuestra Política de Privacidad, que explica qué datos recopilamos y por qué.",
      sections: [
        {
          heading: "Aceptación de estos términos",
          body: [
            "Al descargar o usar Nascente, aceptas estos términos. Si no estás de acuerdo, por favor no uses la app."
          ]
        },
        {
          heading: "El servicio",
          body: [
            "La lectura de la Biblia, la búsqueda y la navegación básica son gratuitas, ilimitadas y están disponibles sin conexión una vez descargada una traducción — esto nunca cambiará ni requerirá una suscripción.",
            "Nascente Pro es una suscripción paga que desbloquea la capa de estudio y organización: subrayados, notas, marcadores, planes de lectura, la sincronización de esos datos entre dispositivos y las herramientas de estudio con IA."
          ]
        },
        {
          heading: "Cuentas",
          body: [
            "Una cuenta es opcional para leer, y obligatoria para sincronizar tus datos entre dispositivos o suscribirte a Pro. Puedes iniciar sesión con correo y contraseña, Google Sign-In o Apple Sign-In.",
            "Eres responsable de mantener seguras las credenciales de tu cuenta."
          ]
        },
        {
          heading: "Suscripciones y facturación",
          body: [
            "Nascente Pro se ofrece como suscripción mensual o anual con renovación automática. El pago se procesa a través de la Apple App Store o Google Play, según dónde te suscribiste — Nascente no procesa ni almacena datos de pago directamente.",
            "Las suscripciones se renuevan automáticamente a menos que se cancelen al menos 24 horas antes de que termine el período actual. Administra o cancela tu suscripción desde la configuración de tu cuenta de Apple ID o Google Play, no en la app.",
            "Los reembolsos se gestionan según las políticas de Apple y Google, no directamente por Nascente."
          ]
        },
        {
          heading: "Funciones de IA y límites de uso",
          body: [
            'Las herramientas de estudio con IA (Explicar, resúmenes de capítulo, devocionales, oraciones sugeridas y el generador de planes de lectura con IA) están disponibles para suscriptores Pro y tienen un límite para evitar abusos: actualmente hasta 100 explicaciones, 50 preguntas de profundización ("ir más a fondo") y 10 planes de lectura generados por IA cada ciclo de 30 días de la suscripción, además de un límite general de uso. Estos límites pueden ajustarse con el tiempo.',
            "El contenido generado por IA (explicaciones, resúmenes, devocionales y planes de lectura generados) es producido por un modelo de lenguaje automatizado. Se ofrece como apoyo para el estudio y la reflexión personal, y no sustituye la orientación pastoral, el asesoramiento profesional ni la autoridad teológica. Usa siempre tu propio criterio y consulta fuentes o líderes de confianza en temas de doctrina u orientación personal.",
            "Los planes de lectura privados generados por IA que queden sin uso — eliminados, completados o inactivos — durante 30 días se eliminan automática y permanentemente. Los planes que estás usando activamente no se ven afectados."
          ]
        },
        {
          heading: "Uso aceptable",
          body: [
            "No uses Nascente para intentar interrumpir el servicio, acceder a datos de otros usuarios o usar indebidamente las funciones de IA para generar contenido sin relación con el estudio bíblico."
          ]
        },
        {
          heading: "Contenido y traducciones",
          body: [
            "Nascente incluye traducciones de la Biblia que son de dominio público o están disponibles bajo licencias abiertas (como Creative Commons). La atribución de las traducciones de licencia abierta se presenta en la pantalla de Créditos de la app.",
            "El diseño de la app, la marca y el software de Nascente son propiedad de Nascente y no pueden copiarse ni redistribuirse sin autorización."
          ]
        },
        {
          heading: "Exenciones de responsabilidad",
          body: [
            'Nascente se ofrece "tal cual", sin garantías de ningún tipo. Trabajamos para mantener la app confiable y tus datos seguros, pero no garantizamos un servicio ininterrumpido o libre de errores.',
            "En la máxima medida permitida por la ley, Nascente no es responsable por daños indirectos, incidentales o consecuentes derivados del uso de la app."
          ]
        },
        {
          heading: "Terminación",
          body: [
            "Puedes dejar de usar Nascente y eliminar tu cuenta en cualquier momento. Podemos suspender o cancelar el acceso de cuentas que violen estos términos."
          ]
        },
        {
          heading: "Ley aplicable",
          body: [
            "Nascente está operado por Laila Rejane dos Reis Flausino, trabajador autónomo con domicilio en España. Estos términos se rigen por la legislación española, sin dar efecto a sus normas de conflicto de leyes, y cualquier disputa se someterá a los tribunales de España, salvo cuando la normativa imperativa de protección al consumidor te otorgue el derecho a reclamar ante los tribunales de tu propio país de residencia.",
            "Si eres consumidor en la UE/EEE o el Reino Unido, nada en estos términos elimina las protecciones a las que tienes derecho según las normas imperativas de protección al consumidor del país donde resides."
          ]
        },
        {
          heading: "Cambios en estos términos",
          body: [
            "Si hacemos cambios relevantes en estos términos, actualizaremos la fecha de abajo y, cuando corresponda, te avisaremos en la app."
          ]
        },
        {
          heading: "Contacto",
          body: ["¿Dudas sobre estos términos? Escríbenos a info@nascente.app."]
        }
      ]
    },
    deletion: {
      updated: "Última actualización el 26 de diciembre de 2026",
      title: "Eliminar tu cuenta y tus datos",
      intro:
        "Nascente, desarrollado por Andradee Apps, te permite eliminar tu cuenta y todos los datos asociados a ella directamente desde la aplicación, en cualquier momento. Esta página explica cómo hacerlo, qué se elimina y qué hacer si ya no tienes la app instalada.",
      sections: [
        {
          heading: "Cómo eliminar tu cuenta desde la app",
          body: [
            "1. Abre Nascente en tu dispositivo.",
            "2. Toca la pestaña Ajustes.",
            "3. Toca Perfil.",
            "4. Toca Eliminar cuenta.",
            "5. Lee el aviso de confirmación y toca Eliminar definitivamente.",
            "La eliminación es inmediata y permanente. No se puede deshacer y no hay ningún periodo de espera para recuperar la cuenta."
          ]
        },
        {
          heading: "Si ya no tienes la app instalada",
          body: [
            "Si desinstalaste Nascente, perdiste el acceso a tu dispositivo o no puedes iniciar sesión, escríbenos a support@nascente.app desde la misma dirección de correo asociada a tu cuenta y solicita la eliminación.",
            "Respondemos en un plazo de 7 días y completamos la eliminación en un plazo de 30 días tras confirmar que la solicitud proviene de la persona titular de la cuenta."
          ]
        },
        {
          heading: "Datos que se eliminan",
          body: [
            "Tu cuenta y la información de perfil: correo electrónico, nombre y foto de perfil.",
            "Todo tu contenido de estudio sincronizado: destacados, notas y marcadores.",
            "Tus planes de lectura: inscripciones, progreso, días completados y cualquier plan generado con IA que te pertenezca.",
            "Tu estado de suscripción y los contadores de uso de las funciones de IA.",
            "Eliminamos la cuenta de la base de datos activa cuando se completa la eliminación. La foto de perfil se pone en cola para su eliminación."
          ]
        },
        {
          heading: "Datos que permanecen",
          body: [
            "Las copias de seguridad y la copia temporal de la migración en Supabase pueden conservar datos tras su eliminación hasta que se borren esas copias.",
            "Pueden quedar copias en tus dispositivos. Para borrar los datos locales, elimina la aplicación y sus datos de cada dispositivo.",
            "Registros de facturación: si te suscribiste a Nascente Pro, Apple, Google y nuestro socio de facturación RevenueCat conservan los registros de la transacción durante el plazo exigido por la legislación fiscal y contable. Esos registros están en su poder, no en el nuestro, y la cancelación de la suscripción se realiza en tu cuenta de Apple ID o Google Play.",
            "PostHog puede conservar registros de uso y diagnóstico. Para solicitar ayuda con la eliminación, escribe a support@nascente.app."
          ]
        },
        {
          heading: "Cancela la suscripción antes de eliminar",
          body: [
            "Eliminar tu cuenta de Nascente no cancela automáticamente una suscripción activa a Nascente Pro, porque la facturación la gestiona la tienda donde te suscribiste.",
            "Si tienes una suscripción activa, cancélala primero en los ajustes de tu cuenta de Apple ID o Google Play y elimina la cuenta después."
          ]
        },
        {
          heading: "Contacto",
          body: ["¿Dudas sobre la eliminación de tu cuenta o de tus datos? Escríbenos a support@nascente.app."]
        }
      ]
    }
  },
  unsubscribe: {
    title: "Cancelar correos de investigación",
    intro:
      "Confirma abajo para dejar de recibir los correos de investigación de Nascente. Seguirás recibiendo solo los correos esenciales de tu cuenta, como la confirmación y el restablecimiento de contraseña.",
    confirm: "No quiero recibir más",
    confirming: "Cancelando...",
    success: "¡Listo! Ya no recibirás correos de investigación de Nascente. Que Dios te bendiga.",
    error: "No se pudo completar ahora. Inténtalo de nuevo en unos instantes o escribe a info@nascente.app.",
    invalid: "Este enlace no es válido o está incompleto. Si necesitas ayuda, escribe a info@nascente.app."
  }
};

export default es;
