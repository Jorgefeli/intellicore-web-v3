// Casos de estudio. Los tres casos actuales son FICTICIOS, creados a pedido para demostrar la estructura editorial.
// Se rotulan como «Caso de demostración» en el sitio. Reemplácelos por casos reales aprobados por escrito por el cliente
// (approved: true, demo: false) antes de publicar.
export const cases = [
  {
    slug: 'sd-wan-operador-telecomunicaciones', demo: true, approved: true,
    title: 'Red SD-WAN para 120 sedes con 38% menos latencia',
    client: 'Operador de telecomunicaciones (ficticio)', sector: 'Telecomunicaciones', solution: 'infraestructura-ti', year: 2026, duration: '7 meses',
    excerpt: 'Migración de enlaces MPLS a SD-WAN con SASE para una red nacional de sucursales, sin interrumpir la atención a clientes.',
    contexto: 'Un operador con 120 sedes comerciales y técnicas en todo el país dependía de enlaces MPLS dedicados, con configuraciones distintas por sede y un equipo de red dedicado casi por completo a cambios manuales.',
    desafio: 'Reducir costos de enlaces y tiempos de respuesta de las aplicaciones en la nube, sin cortar la operación de las tiendas y manteniendo políticas de seguridad homogéneas para usuarios remotos.',
    solucion: 'Intellicore diseñó una arquitectura SD-WAN con SASE administrada de forma centralizada, priorizando aplicaciones críticas y combinando enlaces de fibra y móviles. La migración se hizo por oleadas de 15 sedes, con ventanas nocturnas y reversión preparada.',
    tecnologias: ['Versa Networks SD-WAN y SASE', 'Enlaces de fibra y 4G/5G de respaldo', 'Monitorización full stack 7x24x365', 'Orquestación de configuraciones'],
    implementacion: ['Assessment de tráfico y aplicaciones en 12 sedes piloto (4 semanas).', 'Diseño de políticas por tipo de sede y plantillas de configuración.', 'Migración en 8 oleadas con ventanas nocturnas y plan de reversión.', 'Traspaso a operación con monitoreo 7x24x365 y reportes mensuales.'],
    resultados: [['-38%', 'latencia promedio en aplicaciones cloud'], ['99,95%', 'disponibilidad de la red de sedes'], ['-27%', 'costo mensual de enlaces'], ['0', 'cortes de atención durante la migración']],
    quote: { text: 'La migración se hizo sede por sede sin que nuestros clientes lo notaran. Hoy cambiamos una política en minutos para toda la red.', author: 'Gerente de Infraestructura (ejemplo)' },
  },
  {
    slug: 'cybersoc-xdr-banca', demo: true, approved: true,
    title: 'CyberSOC con XDR: respuesta a incidentes 60% más rápida',
    client: 'Banco regional (ficticio)', sector: 'Banca y finanzas', solution: 'ciberseguridad', year: 2026, duration: '5 meses',
    excerpt: 'Unificación de la detección y respuesta en un CyberSOC con XDR e IA, y seguridad en el código integrada al desarrollo.',
    contexto: 'Un banco con canales digitales en crecimiento operaba catorce herramientas de seguridad aisladas. El equipo revisaba manualmente miles de alertas diarias y las vulnerabilidades aparecían recién en producción.',
    desafio: 'Reducir el ruido de alertas, acortar el tiempo de respuesta y preparar al banco para las nuevas exigencias de gestión y reporte de incidentes, sin ampliar el equipo interno.',
    solucion: 'Se implementó un CyberSOC con IA y tecnología XDR que correlaciona telemetría de endpoints, red, nube e identidades. En paralelo, se integró el análisis de seguridad del código al pipeline de desarrollo y se activó la protección de riesgo digital para credenciales filtradas.',
    tecnologias: ['Stellar Cyber (XDR)', 'Veracode (AppSec)', 'Constella Intelligence (riesgo digital)', 'Integración con SIEM y mesa de servicio existentes'],
    implementacion: ['Inventario de fuentes de telemetría y casos de uso prioritarios.', 'Despliegue del XDR y afinamiento de reglas durante 6 semanas.', 'Integración de Veracode en CI/CD con umbrales por severidad.', 'Playbooks de respuesta y simulacros con el equipo del banco.'],
    resultados: [['-60%', 'tiempo medio de respuesta a incidentes'], ['-85%', 'alertas que requieren revisión manual'], ['0', 'vulnerabilidades críticas liberadas a producción'], ['24', 'playbooks de respuesta documentados']],
    quote: { text: 'Pasamos de revisar alertas sueltas a trabajar sobre incidentes completos y priorizados.', author: 'Jefe de Seguridad de la Información (ejemplo)' },
  },
  {
    slug: 'automatizacion-ia-mineria', demo: true, approved: true,
    title: 'Automatización con IA que libera 1.400 horas al mes',
    client: 'Compañía minera (ficticia)', sector: 'Industria y minería', solution: 'automatizacion-inteligente', year: 2025, duration: '4 meses',
    excerpt: 'Robots de software e IA para reportes de mantenimiento, conciliaciones y gestión de solicitudes en una operación minera.',
    contexto: 'El área de mantenimiento de una operación minera consolidaba a mano reportes de faena, órdenes de trabajo y planillas de proveedores. Los ingenieros dedicaban un tercio de su tiempo a tareas administrativas.',
    desafio: 'Automatizar procesos repetitivos entre ERP, correo y planillas, y clasificar solicitudes técnicas sin enviar datos operacionales fuera de la red de la compañía.',
    solucion: 'Intellicore realizó un assessment de 30 procesos y automatizó los 9 de mayor impacto con RPA. Para clasificar solicitudes se usó un modelo de IA local, ejecutado en la infraestructura de la compañía, y un agente con aprobación humana para las acciones sensibles.',
    tecnologias: ['UiPath (RPA)', 'Modelos de IA locales (open weight)', 'Intellicore Agents Platform', 'Datadog para observabilidad'],
    implementacion: ['Assessment de 30 procesos y priorización por retorno.', 'Desarrollo y pruebas de 9 robots en 3 iteraciones.', 'Clasificador de solicitudes con modelo local y revisión humana.', 'Operación asistida y traspaso al equipo interno.'],
    resultados: [['1.400 h', 'liberadas al mes en el área de mantenimiento'], ['95%', 'exactitud en la clasificación de solicitudes'], ['7 meses', 'retorno de la inversión'], ['9', 'procesos automatizados en producción']],
    quote: { text: 'Nuestros ingenieros volvieron a hacer ingeniería. Los reportes llegan solos y a tiempo.', author: 'Superintendente de Mantenimiento (ejemplo)' },
  },
];
