// Fuente única de datos de la web. Para actualizar la Masterclass,
// contacto o proyectos, cambia solo este archivo.

export const CONTACT = {
  whatsappNumber: '584244980621',
  phoneLabel: '+58 424 498 0621',
  email: 'contacto@unleash.com',
  instagramUrl: 'https://www.instagram.com/unleash_ia?utm_source=qr',
  instagramHandle: '@unleash_ia',
  city: 'Valencia, Venezuela',
};

export const wa = (text) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const WA_GENERAL = wa('Hola! Vengo de la página web.');
export const WA_QUOTE = wa(
  'Hola! Quiero cotizar una página web para mi negocio. ¿Me pueden dar más información?'
);

export const MASTERCLASS = {
  // Cambia isOpen a true cuando exista una nueva fecha pública confirmada
  isOpen: false,
  startISO: '',
  endISO: '',
  dates: 'Próxima fecha por anunciar',
  datesShort: 'Próxima edición',
  days: '2 sesiones',
  schedule: '6 horas prácticas',
  scheduleNote: 'Divididas en 2 sesiones intensivas de 3 horas',
  venue: 'Valencia, Carabobo',
  city: 'En tu empresa o en nuestra sede presencial',
  price: 35,
  deposit: 5,
  corporateUrl: wa(
    'Hola! Me interesa cotizar una formación privada de Inteligencia Artificial para mi empresa o equipo de trabajo.'
  ),
  waitlistUrl: wa(
    'Hola! Quiero anotarme en la lista prioritaria para que me avisen apenas abran la próxima fecha de la Masterclass de IA.'
  ),
  reserveUrl: wa(
    'Hola! Quiero apartar mi cupo para la próxima Masterclass de IA.'
  ),
};

/** 'upcoming' | 'live' | 'ended' */
export const masterclassStatus = (now = Date.now()) => {
  if (now < Date.parse(MASTERCLASS.startISO)) return 'upcoming';
  if (now < Date.parse(MASTERCLASS.endISO)) return 'live';
  return 'ended';
};

export const MODULES = [
  {
    title: 'Programación con IA',
    tag: 'Desarrollo',
    text: 'Crea software, scripts y páginas web x10 más rápido con asistentes 100% gratuitos y sin saber programar.',
  },
  {
    title: 'Ingeniería de prompts',
    tag: 'Técnica',
    text: 'Fórmulas clave para comunicarte con la IA y obtener respuestas exactas, profesionales y sin errores.',
  },
  {
    title: 'Arsenal de herramientas',
    tag: 'Gratis',
    text: 'Las mejores plataformas 100% gratuitas para generar texto, imágenes de alta calidad, clonación de voz y video.',
  },
  {
    title: 'Historia de la IA',
    tag: 'Fundamentos',
    text: 'De Turing a los modelos actuales, para entender hacia dónde va el futuro.',
  },
  {
    title: 'Ecosistema de IA',
    tag: 'Agentes',
    text: 'Cómo interactúan modelos abiertos, asistentes y bases de datos en proyectos prácticos.',
  },
  {
    title: 'Vías de monetización',
    tag: 'Negocios',
    text: 'Modelos reales para generar ingresos vendiendo servicios, automatizaciones y soluciones con IA.',
  },
];

export const REQUIREMENTS = [
  {
    title: 'Laptop, preferiblemente',
    text: 'Para hacer las prácticas en vivo junto al instructor. Si no tienes, igual puedes asistir y tomar notas.',
  },
  {
    title: 'Cero experiencia',
    text: 'No necesitas saber programar ni tener conocimientos previos. Empezamos desde cero, paso a paso.',
  },
  {
    title: 'Un correo activo',
    text: 'Para registrarte al momento en las herramientas gratuitas que usaremos.',
  },
];

export const SERVICES = [
  {
    title: 'Páginas web a medida',
    text: 'Sitios rápidos y con carácter propio, pensados para que quien entra termine escribiéndote. Nada de plantillas.',
    href: '#trabajo',
    cta: 'Ver proyectos',
  },
  {
    title: 'Catálogos y pedidos online',
    text: 'Tu menú o tienda disponible 24/7. Tus clientes exploran, eligen y te piden por WhatsApp desde cualquier teléfono.',
    href: '#trabajo',
    cta: 'Ver ejemplos',
  },
  {
    title: 'Masterclass y formación en IA',
    text: 'Capacitación presencial desde cero para equipos de trabajo, empresas o grupos reducidos con herramientas 100% gratuitas.',
    href: '#masterclass',
    cta: 'Ver formación',
  },
];

export const PROJECTS = [
  {
    title: 'Kanko Travel',
    category: 'Agencia de viajes',
    text: 'Rutas internacionales, cruceros y destinos nacionales con cotizador interactivo, itinerario día a día y panel administrativo propio.',
    image: '/projects/kanko.jpg',
    url: 'https://kanko-travel-web.vercel.app/',
    domain: 'kanko-travel-web.vercel.app',
  },
  {
    title: 'KOVA',
    category: 'Tienda streetwear 3D',
    text: 'Perchero 3D interactivo con física de péndulo, identidad textil en terciopelo y tejido cable-knit, carrusel continuo y pedidos directos por WhatsApp.',
    image: '/projects/kova.jpg',
    url: 'https://github.com/Elliyax77/kova-streetwear',
    domain: 'github.com/Elliyax77/kova-streetwear',
  },
  {
    title: 'Suplevit',
    category: 'Tienda online',
    text: 'Suplementos y vitaminas para niños con condiciones especiales. Compra simple y accesible, con pedido directo por WhatsApp.',
    image: '/projects/suplevit-1.jpg',
    screens: ['/projects/suplevit-1.jpg', '/projects/suplevit-2.jpg', '/projects/suplevit-3.jpg'],
    url: 'https://suplevit-ve.vercel.app/',
    domain: 'suplevit-ve.vercel.app',
  },
  {
    title: 'Eli Sushi',
    category: 'Menú digital y pedidos',
    text: 'Menú interactivo donde el cliente arma su pedido y lo envía al restaurante en segundos, sin pagos dentro de la web.',
    image: '/projects/elisushi-1.jpg',
    screens: ['/projects/elisushi-1.jpg', '/projects/elisushi-2.jpg', '/projects/elisushi-3.jpg'],
    url: 'https://elisushi-kappa.vercel.app/',
    domain: 'elisushi-kappa.vercel.app',
  },
];
