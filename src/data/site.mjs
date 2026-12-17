// Datos institucionales. Fuente: sitio actual intellicore.cl, presentación institucional y auditoría (16/12/2026).
// Todo dato marcado con `pending` debe ser confirmado por Intellicore antes de publicar.

export const site = {
  name: 'Intellicore',
  legalNames: ['Intellicore Ingeniería SpA', 'Intellicore TI SpA'],
  baseUrl: 'https://intellicore.cl',
  locale: 'es-CL',
  founded: 2007,
  email: 'contacto@intellicore.cl',
  linkedin: 'https://www.linkedin.com/company/intellicore-cl',
  linkedinPending: false, // URL confirmada por Jorge (17/12/2026)
  whatsapp: null, // sin número oficial informado: el botón no se muestra
  stats: [
    { value: '15+', label: 'años de trayectoria', note: 'Desde 2007' },
    { value: '50+', label: 'colaboradores', note: 'Especialistas por área' },
    { value: '600+', label: 'proyectos', note: 'Cifra del sitio actual' },
    { value: '1.000+', label: 'nodos', note: 'Cifra del sitio actual', pending: 'Confirmar qué describe la cifra de nodos.' },
  ],
  offices: [
    {
      country: 'Chile', city: 'Santiago', role: 'Casa matriz',
      address: 'Cerro Colorado 5030, Of. 503, Las Condes, Santiago',
      phone: '+56 2 2400 9183', phoneHref: '+56224009183',
      email: 'contacto@intellicore.cl',
      pending: 'Confirmar dirección (el sitio actual muestra tres) y teléfono vigente (+56 2 2400 9183 o +56 2 2470 0000).',
    },
    {
      country: 'Colombia', city: 'Bogotá', role: 'Oficina',
      address: 'Carrera 9 n.º 115-06, piso 17, Bogotá',
      phone: '+57 318 888 0481', phoneHref: '+573188880481',
      email: 'contacto@intellicore.com.co',
    },
    {
      country: 'Perú', city: 'Lima', role: 'Oficina',
      address: 'Av. José Gálvez Barrenechea 134, Urb. Córpac, San Isidro, Lima',
      phone: null, phoneHref: null,
      email: 'contacto@intellicore.cl',
      pending: 'Confirmar teléfono de Lima (el publicado tiene un dígito de más) y correo local: intellicorelatam.com no está registrado.',
    },
  ],
};

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Soluciones', href: '/soluciones/', mega: true },
  { label: 'Portfolio y alianzas', href: '/portafolio/' },
  { label: 'Equipo', href: '/equipo/' },
  { label: 'Contenido', href: '/contenido/' },
];

// Clientes: logos de la presentación institucional y del sitio actual. Autorización de uso por confirmar.
export const clientSectors = [
  { name: 'Telecomunicaciones', items: [['entel', 'Entel'], ['claro', 'Claro'], ['gtd', 'GTD'], ['wom', 'WOM'], ['etb', 'ETB']] },
  { name: 'Banca, retail y finanzas', items: [['bolsa-santiago', 'Bolsa de Comercio de Santiago'], ['paygroup', 'PayGroup'], ['banco-ripley', 'Banco Ripley'], ['cencosud', 'Cencosud']] },
  { name: 'Industria, minería y transporte', items: [['skc', 'SKC'], ['skberge', 'SK Bergé'], ['enaex', 'Enaex'], ['codelco', 'Codelco']] },
  { name: 'Gobierno y defensa', items: [['subdere', 'Subsecretaría de Desarrollo Regional y Administrativo'], ['chilecompra', 'Dirección ChileCompra'], ['armada', 'Armada de Chile'], ['pdi', 'Policía de Investigaciones de Chile'], ['carabineros', 'Carabineros de Chile']] },
];

// Alianzas: marcas que el sitio y la presentación institucional muestran como socios por área.
// No se indica nivel de partnership: debe confirmarse con cada fabricante.
export const alliances = [
  { area: 'Ciberseguridad', solution: 'ciberseguridad', items: [
    ['stellar-cyber', 'Stellar Cyber', 'CyberSOC con IA y tecnología XDR.'],
    ['constella', 'Constella Intelligence', 'Protección de riesgo digital.'],
    ['veracode', 'Veracode', 'Seguridad en el desarrollo (AppSec).'],
  ] },
  { area: 'Redes y telecomunicaciones', solution: 'infraestructura-ti', items: [
    ['versa', 'Versa Networks', 'SASE, seguridad, networking y SD-WAN.'],
    ['ribbon', 'Ribbon', 'Redes ópticas IP y comunicaciones.'],
    ['rad', 'RAD', 'SDN/NFV, borde de red, IoT y 5G.'],
  ] },
  { area: 'Automatización y observabilidad', solution: 'automatizacion-inteligente', items: [
    ['uipath', 'UiPath', 'Automatización robótica de procesos.'],
    ['automation-anywhere', 'Automation Anywhere', 'Automatización robótica de procesos.'],
    ['datadog', 'Datadog', 'Observabilidad y monitoreo.'],
  ] },
  { area: 'Inteligencia artificial', solution: 'automatizacion-inteligente', items: [
    ['h2o', 'H2O.ai', 'AutoML, Driverless AI y soluciones in-a-box y cloud. Intellicore se presenta como representante.'],
  ] },
  { area: 'Infraestructura y plataformas', solution: 'infraestructura-ti', items: [
    ['microsoft', 'Microsoft', 'Plataformas e infraestructura.'],
    ['redhat', 'Red Hat', 'Linux y plataformas open source empresariales.'],
    ['osm', 'Open Source MANO', 'Orquestación de funciones de red.'],
    ['cncf', 'Cloud Native Computing Foundation', 'Ecosistema cloud native.'],
  ] },
  { area: 'Hardware', solution: 'infraestructura-ti', items: [
    ['dell', 'Dell', 'Servidores y almacenamiento.'],
    ['cisco', 'Cisco', 'Redes y seguridad.'],
    ['hpe', 'Hewlett Packard Enterprise', 'Servidores y almacenamiento.'],
    ['juniper', 'Juniper Networks', 'Redes.'],
    ['f5', 'F5', 'Entrega y seguridad de aplicaciones.'],
    ['arista', 'Arista', 'Redes de centro de datos.'],
  ] },
];

// Modelos de IA con los que trabajan las plataformas propias (tecnologías integradas, no alianzas comerciales).
export const aiTech = [['anthropic', 'Anthropic'], ['openai', 'OpenAI'], ['gemini', 'Google Gemini']];

export const team = [
  {
    name: 'Rodrigo Henríquez M.', role: 'Gerente General', company: 'Intellicore TI SpA', area: 'Dirección',
    specialty: null, bio: null, photo: null, linkedin: null, demo: false,
    pending: 'Fotografía, especialidad, reseña y LinkedIn por entregar.',
  },
  // Perfiles de EJEMPLO (ficticios), creados a pedido para mostrar el formato final. Reemplazar por personas reales.
  { demo: true, name: 'Camila Rojas', role: 'Directora de Ingeniería Digital', area: 'Ingeniería digital', office: 'Santiago', specialty: 'Arquitectura de software, DevSecOps y modernización de aplicaciones', bio: 'Más de 12 años liderando equipos de desarrollo para banca y retail. Impulsa la adopción de CI/CD y DevSense en proyectos de clientes.' },
  { demo: true, name: 'Andrés Molina', role: 'Líder de Ciberseguridad', area: 'Ciberseguridad', office: 'Santiago', specialty: 'Operación de CyberSOC, XDR y respuesta a incidentes', bio: 'Especialista en detección y respuesta para sectores regulados. Diseña playbooks y acompaña a los clientes en la gestión de incidentes.' },
  { demo: true, name: 'Valentina Paredes', role: 'Gerente de Automatización e IA', area: 'Automatización inteligente', office: 'Santiago', specialty: 'RPA, IPA y modelos de IA locales', bio: 'Ha llevado a producción decenas de robots de software. Lidera los pilotos de Intellicore Agents Platform con modelos on-premise.' },
  { demo: true, name: 'Diego Fuentes', role: 'Arquitecto de Infraestructura', area: 'Infraestructura TI', office: 'Santiago', specialty: 'Datacenter, virtualización y SD-WAN', bio: 'Dimensiona y opera infraestructura crítica para operadores de telecomunicaciones y minería, con foco en continuidad operacional.' },
  { demo: true, name: 'Mariana Gómez', role: 'Líder de Proyectos Colombia', area: 'Gestión de proyectos', office: 'Bogotá', specialty: 'Gestión de proyectos de TI y metodologías ágiles', bio: 'Coordina proyectos regionales desde Bogotá aplicando el ciclo de vida formal de Intellicore, de la iniciación al cierre.' },
  { demo: true, name: 'Javier Quispe', role: 'Ingeniero de Soluciones Perú', area: 'Preventa y soluciones', office: 'Lima', specialty: 'Redes, telecomunicaciones y hardware', bio: 'Acompaña a clientes en Perú desde el diagnóstico hasta la implementación de soluciones de red, SASE y hardware pre-owned.' },
];

export const categories = [
  { slug: 'inteligencia-artificial', name: 'Inteligencia Artificial' },
  { slug: 'automatizacion', name: 'Automatización' },
  { slug: 'ciberseguridad', name: 'Ciberseguridad' },
  { slug: 'cloud-e-infraestructura', name: 'Cloud e Infraestructura' },
  { slug: 'ingenieria-de-software', name: 'Ingeniería de Software' },
  { slug: 'transformacion-digital', name: 'Transformación Digital' },
  { slug: 'tecnologia-empresarial', name: 'Tecnología Empresarial' },
  { slug: 'noticias-y-tendencias', name: 'Noticias y Tendencias' },
];

export const interestAreas = [
  ['automatizacion-inteligente', 'Automatización inteligente (IA, RPA, DevOps)'],
  ['ciberseguridad', 'Ciberseguridad'],
  ['infraestructura-ti', 'Infraestructura TI, cloud y redes'],
  ['ingenieria-digital', 'Ingeniería digital y desarrollo de software'],
  ['devsense', 'DevSense (AI Software Factory)'],
  ['agents-platform', 'Intellicore Agents Platform'],
  ['hardware', 'Hardware: venta, arriendo o pre-owned'],
  ['alianza', 'Alianza o partnership'],
  ['otro', 'Otro tema'],
];
