const motionLogo = new URL('../../logos imagenes/303e9a311345513d81eece6c37a3a1b1.png', import.meta.url).href
const canvaLogo = new URL('../../logos imagenes/canva-logo-png_seeklogo-653227.png', import.meta.url).href
const communicationLogo = new URL('../../logos imagenes/manos.png', import.meta.url).href
export const siteLogo = new URL('../../logos imagenes/AOI_d_8_BNnOY7OfZOS5DgYDa8qtEUbnS9ath1CTLlUeWJy7M3JxZIFNeXKb5piKaDVyY4tBM787bqmXykgQNjnJm6dVff-f168y1e1f0XPulY7Vcr0MEddHeHR7EADKFKe8SG6dATnlNoDAj9W9gYKyHcD4_sQPlgwrsf0GrCnangKQEhyyJws1024-rj_1.png', import.meta.url).href
export const heroImage = new URL('../../logos imagenes/Gemini_Generated_Image_wi1ll0wi1ll0wi1l (1).png', import.meta.url).href
const reelsAbrilVideo = new URL('../../disenios/_PSDP - REELS Abril (1).mp4', import.meta.url).href
const edmAbrilMoyano2 = new URL('../../disenios/EDM_Abril_Moyano_2.png', import.meta.url).href
const edmAbrilMoyano1 = new URL('../../disenios/EDM_Abril_Moyano_1.png', import.meta.url).href
const contenidoImbAbril1 = new URL('../../disenios/Contenido_IMB_Abril_1.png', import.meta.url).href
const contenidoImbAbril = new URL('../../disenios/Contenido_IMB_Abril_.png', import.meta.url).href
const flyersPsdpAbril1 = new URL('../../disenios/FLYERS_PSDP_Abril_1.png', import.meta.url).href

export const navigationItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Perfil' },
  { id: 'contacto', label: 'Contacto' },
]

export const heroBadges = ['Marca', 'Contenido', 'Estrategia digital']

export const heroSubtitle = 'Estudiante de Marketing — último año'

export const heroDescription =
  'Estudiante de Marketing en el Instituto Tecnológico Universitario. A lo largo de mi trayectoria me desempeñé como Creador de Contenido en una agencia de marketing durante un año, y también en áreas de análisis deportivo y gestión comercial, lo que me permitió desarrollar una mirada analítica junto con habilidades de comunicación, resolución de problemas y adaptabilidad. Me interesa seguir aprendiendo de proyectos reales que me desafíen, y busco integrarme a un equipo donde pueda crecer, aportar ideas y lograr resultados en conjunto.'

export const skillGroups = [
  {
    title: 'Hard Skills',
    items: [
      'Análisis de Datos y reportes (en Excel)',
      'Community Management',
      'Content Creation',
      'Herramientas Digitales (Canva, CapCut, I.A, Meta Business, etc.)',
      'Inglés Avanzado (Curso intensivo Amicana)',
    ],
  },
  {
    title: 'Soft Skills',
    items: [
      'Rápida curva de aprendizaje',
      'Comunicación efectiva',
      'Trabajo en equipo',
      'Adaptabilidad',
      'Resolución de problemas',
      'Atención al cliente',
    ],
  },
]

export const skillCards = [
  {
    title: 'Meta',
    logo: motionLogo,
    alt: 'Logo de Meta',
    logoClassName: 'max-h-24 sm:max-h-28',
  },
  {
    title: 'Canva',
    logo: canvaLogo,
    alt: 'Logo de Canva',
    logoClassName: 'max-h-16 sm:max-h-20',
  },
  {
    title: 'Comunicación',
    logo: communicationLogo,
    alt: 'Logo de comunicación',
    logoClassName: 'max-h-16 sm:max-h-20',
  },
]

export const projectTabs = [
  { id: 'proyectos', label: 'Experiencia' },
  { id: 'disenos', label: 'Diseños' },
  { id: 'estudios', label: 'Estudios' },
]

export const projectContent = {
  proyectos: [
    {
      title: 'Creador de Contenido',
      company: 'Agencia MDZ Social Media',
      period: 'Sep 2025 – Sep 2026',
      bullets: [
        'Producción audiovisual y gestión de redes sociales para distintas marcas.',
        'Desarrollo de una visión estratégica del contenido, con agilidad en entornos de alta demanda.',
      ],
    },
    {
      title: 'Analista Deportivo',
      company: 'Shortcircuit Science',
      period: 'Dic 2024 – Sep 2025',
      bullets: [
        'Elaboración de reportes y análisis utilizando Excel.',
        'Interpretación y comunicación de información técnica en inglés.',
      ],
    },
    {
      title: 'Vendedor / Preventista',
      company: 'Kaufen Distribuciones',
      period: 'Nov 2024 – Mar 2025',
      bullets: [
        'Negociaciones efectivas que permitieron alcanzar ventas de alto valor.',
        'Gestión de relaciones con clientes de diversos perfiles y seguimiento postventa.',
      ],
    },
    {
      title: 'Atención al Cliente',
      company: 'Rancheros Distribuidora de Bebidas',
      period: 'Abr 2024 – Nov 2024',
      bullets: [
        'Atención personalizada, generando una experiencia positiva para cada cliente.',
        'Gestión de facturación, stock y tareas administrativas con precisión.',
      ],
    },
  ],
  disenos: [
    {
      title: 'Reel PSDP Abril',
      category: 'Video corto para redes',
      mediaType: 'video',
      src: reelsAbrilVideo,
    },
    {
      title: 'EDM Abril Moyano 2',
      category: 'Diseño promocional',
      mediaType: 'image',
      src: edmAbrilMoyano2,
      alt: 'Diseño EDM Abril Moyano 2',
    },
    {
      title: 'EDM Abril Moyano 1',
      category: 'Diseño promocional',
      mediaType: 'image',
      src: edmAbrilMoyano1,
      alt: 'Diseño EDM Abril Moyano 1',
    },
    {
      title: 'Contenido IMB Abril 1',
      category: 'Contenido visual para redes',
      mediaType: 'image',
      src: contenidoImbAbril1,
      alt: 'Diseño Contenido IMB Abril 1',
    },
    {
      title: 'Contenido IMB Abril',
      category: 'Contenido visual para redes',
      mediaType: 'image',
      src: contenidoImbAbril,
      alt: 'Diseño Contenido IMB Abril',
    },
    {
      title: 'Flyer PSDP Abril',
      category: 'Flyer promocional',
      mediaType: 'image',
      src: flyersPsdpAbril1,
      alt: 'Flyer PSDP Abril',
    },
  ],
  estudios: [
    {
      title: 'Tecnicatura en Marketing',
      period: '2025 - En proceso',
      description: 'Instituto Tecnológico Universitario.',
    },
    {
      title: 'Curso Intensivo en Inglés',
      period: '2024 - 2025',
      description: 'Amicana · Nivel C1 avanzado.',
    },
  ],
}
