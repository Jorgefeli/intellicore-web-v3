// Artículos heredados del prototipo v2. Estado: borrador, pendiente de revisión y autoría por Intellicore.
export const articlesDraft = true;
export const articles = [
 {
  "slug": "automl-que-es",
  "title": "AutoML: qué es y cómo acelera los proyectos de machine learning",
  "excerpt": "El aprendizaje automático automatizado reduce el tiempo entre los datos y un modelo en producción. Qué etapas automatiza, qué decisiones siguen siendo humanas y cómo empezar.",
  "date": "2026-11-12",
  "author": "Equipo Intellicore",
  "categories": [
   "inteligencia-artificial"
  ],
  "solution": "automatizacion-inteligente",
  "featured": false,
  "body": [
   [
    "h2",
    "Del experimento al modelo en producción"
   ],
   [
    "p",
    "Construir un modelo de machine learning (ML) exige mucho más que elegir un algoritmo. Hay que preparar y limpiar datos, crear variables útiles, probar decenas de combinaciones de modelos y parámetros, validar los resultados y, finalmente, llevar el modelo a producción. En muchos proyectos, la mayor parte del tiempo se va en tareas repetitivas que no requieren criterio de negocio."
   ],
   [
    "p",
    "AutoML (Automated Machine Learning) es una técnica que automatiza ese proceso de creación de modelos, desde la preparación de los datos hasta la implementación. Su objetivo no es reemplazar a los equipos de datos, sino liberarlos para que se concentren en lo que más valor aporta: entender el problema de negocio e interpretar los resultados."
   ],
   [
    "h2",
    "¿Qué etapas automatiza?"
   ],
   [
    "p",
    "Aunque cada plataforma tiene su propio alcance, un flujo de AutoML suele cubrir:"
   ],
   [
    "ul",
    [
     "Preparación de datos: detección de tipos, tratamiento de valores faltantes y codificación de variables categóricas.",
     "Ingeniería y selección de características: creación de nuevas variables y descarte de las que no aportan.",
     "Selección de algoritmos: entrenamiento y comparación de distintas familias de modelos sobre los mismos datos.",
     "Optimización de hiperparámetros: búsqueda sistemática de la configuración que mejor generaliza.",
     "Validación: evaluación con datos no vistos para estimar el desempeño real.",
     "Interpretabilidad y despliegue: explicación de las variables que más influyen y empaquetado del modelo para producción."
    ]
   ],
   [
    "h2",
    "Beneficios para el negocio"
   ],
   [
    "ul",
    [
     "Menor tiempo de desarrollo: ciclos de experimentación mucho más cortos que el ajuste manual.",
     "Foco en el problema: los especialistas dedican más tiempo a definir objetivos y a interpretar resultados.",
     "Experimentos comparables y reproducibles: cada modelo queda registrado con sus métricas.",
     "Acceso más amplio: equipos de negocio pueden explorar modelos sin un conocimiento técnico profundo en ML, con el acompañamiento adecuado."
    ]
   ],
   [
    "quote",
    "AutoML no elimina las decisiones importantes: las hace más visibles. Definir bien el problema y los datos sigue siendo trabajo de las personas."
   ],
   [
    "h2",
    "Lo que AutoML no reemplaza"
   ],
   [
    "p",
    "Automatizar la construcción de modelos no resuelve por sí solo los factores que determinan el éxito de un proyecto de IA:"
   ],
   [
    "ul",
    [
     "La calidad, representatividad y gobierno de los datos.",
     "La definición del problema y de la métrica que realmente importa para el negocio.",
     "La validación con expertos del dominio y la revisión de posibles sesgos.",
     "El monitoreo del modelo en producción, que puede degradarse cuando cambian los datos."
    ]
   ],
   [
    "h2",
    "AutoML con H2O.ai"
   ],
   [
    "p",
    "H2O.ai, empresa pionera en inteligencia artificial desde 2012, ofrece herramientas que llevan AutoML a la práctica. H2O Driverless AI automatiza la selección de características, la optimización de hiperparámetros y la generación de modelos interpretables. H2O-3 es una plataforma de machine learning de código abierto que soporta múltiples lenguajes y algoritmos, y H2O AI Cloud permite desarrollar y escalar modelos en nubes públicas y privadas."
   ],
   [
    "callout",
    "Intellicore es representante de H2O.ai e integra AutoML en las organizaciones: construcción de modelos predictivos avanzados, integración de IA en procesos existentes y optimización de modelos para entornos de producción."
   ],
   [
    "h2",
    "Cómo empezar"
   ],
   [
    "ol",
    [
     "Elija un caso de uso acotado y medible, con datos históricos disponibles.",
     "Defina la métrica de éxito junto al área de negocio antes de entrenar.",
     "Prepare un conjunto de datos de calidad y documente su origen.",
     "Ejecute un primer ciclo de AutoML y revise la interpretabilidad del mejor modelo.",
     "Planifique desde el inicio cómo se desplegará y monitoreará en producción."
    ]
   ]
  ]
 },
 {
  "slug": "agentes-ia-en-su-infraestructura",
  "title": "Intellicore Agents Platform: agentes de IA que operan dentro de su infraestructura",
  "excerpt": "Modelos locales en CPU o GPU propia, modelos frontier por agente y aprobación humana sobre cada acción sensible. Así funciona la nueva plataforma de agentes de Intellicore.",
  "date": "2026-11-24",
  "author": "Equipo Intellicore",
  "categories": [
   "noticias-y-tendencias",
   "inteligencia-artificial"
  ],
  "solution": "agents-platform",
  "featured": true,
  "body": [
   [
    "p",
    "Intellicore Agents Platform es una plataforma de agentes de IA basada en skills e independiente del modelo que los ejecuta. Permite operar agentes con modelos locales —en CPU o GPU propia— o con modelos frontier asignados por agente, con aprobación humana sobre cada acción sensible."
   ],
   [
    "h2",
    "Lo que exige operar agentes en producción"
   ],
   [
    "p",
    "Llevar agentes de IA a procesos reales plantea cuatro condiciones de TI. La plataforma responde a cada una:"
   ],
   [
    "table",
    {
     "head": [
      "Condición de TI",
      "Cómo la resuelve la plataforma"
     ],
     "rows": [
      [
       "Datos sensibles: información que no puede salir de la red",
       "Inferencia local con modelos open-weight en servidores de la organización"
      ],
      [
       "Integración: actuar sobre los sistemas existentes",
       "Capa única de herramientas MCP; cada herramienta se autoriza una a una, se valida y se registra"
      ],
      [
       "Control: acciones productivas con prueba y aprobación",
       "Modos de ejecución, activación gradual y aprobación de la llamada exacta"
      ],
      [
       "Independencia: precios y modelos de proveedores cambian",
       "Modelo asignado por agente, con cambio por configuración del registro"
      ]
     ]
    }
   ],
   [
    "h2",
    "Un agente: SKILL, herramientas y modelo"
   ],
   [
    "p",
    "Cada agente se describe en lenguaje natural (su SKILL), se le asignan las herramientas que puede usar y un modelo. Las tres piezas forman una revisión versionada que un motor común ejecuta con los mismos controles, canales y auditoría. El agente nace inactivo hasta su publicación, y el Copilot puede proponer su definición completa a partir de una conversación o de un documento de especificación."
   ],
   [
    "h2",
    "Modelos locales o frontier, por agente"
   ],
   [
    "ul",
    [
     "GPU local: Qwen3-30B-A3B, Muse Glimmer 30B o Mistral Small 4 con vLLM, para agentes completos de varios pasos.",
     "CPU local: Qwen3 0.6B con llama.cpp y clasificadores ONNX, para clasificar, enrutar y extraer.",
     "Frontier, opcional: Claude, GPT, Gemini o Grok, cuando un agente lo requiere."
    ]
   ],
   [
    "p",
    "En una prueba de egreso con captura de tráfico durante una ejecución real completa, un agente operacional con modelo local no envió ningún paquete hacia Internet ni hacia proveedores de IA. El servidor sí tenía salida a Internet: el resultado es comportamiento de la plataforma, no un bloqueo de firewall."
   ],
   [
    "h2",
    "Ninguna acción irreversible sin aprobación"
   ],
   [
    "p",
    "La revisión humana se aplica sobre la llamada exacta —herramienta y parámetros—, no sobre la ejecución completa del agente, y lo aprobado es lo que se ejecuta. La activación es gradual y reversible en cada etapa: simulación completa, registros reversibles, envíos redirigidos, un caso supervisado y, finalmente, operación continua."
   ],
   [
    "h2",
    "Cómo empezar"
   ],
   [
    "ol",
    [
     "Diagnóstico: selección del proceso, sistemas a conectar y criterios de evaluación, con TI y el área usuaria.",
     "Piloto controlado: 6 a 8 semanas sobre un proceso real, con 2 a 3 agentes y activación gradual.",
     "Producción: dimensionamiento de la infraestructura y extensión a nuevos procesos y canales."
    ]
   ],
   [
    "callout",
    "Agende una sesión de diagnóstico: elegimos el proceso, revisamos los sistemas a conectar y acordamos los criterios del piloto."
   ]
  ]
 },
 {
  "slug": "devsense-desarrollo-autonomo",
  "title": "DevSense: así funciona el desarrollo autónomo de software de Intellicore",
  "excerpt": "Su equipo define la intención y aprueba la entrega; DevSense prepara el entorno, desarrolla, corrige y valida hasta cumplir el requerimiento aprobado.",
  "date": "2026-11-18",
  "author": "Equipo Intellicore",
  "categories": [
   "noticias-y-tendencias",
   "ingenieria-de-software"
  ],
  "solution": "devsense",
  "featured": false,
  "body": [
   [
    "p",
    "DevSense es la AI Software Factory de Intellicore: una plataforma de desarrollo autónomo de software que resuelve de principio a fin la preparación del entorno, el desarrollo, las correcciones y la validación, hasta cumplir el requerimiento aprobado."
   ],
   [
    "h2",
    "De coordinar cada intento a la supervisión extendida"
   ],
   [
    "p",
    "En el modelo developer-driven, el equipo prepara el entorno, coordina cada intento e interpreta los fallos para decidir la siguiente acción. DevSense asume ese trabajo: analiza el código y las reglas del proyecto, especifica el cambio, prepara el entorno de validación e investiga la causa cuando algo falla. Según la presentación institucional de Intellicore, esta supervisión extendida potencia 5x a desarrolladores y equipos de desarrollo."
   ],
   [
    "h2",
    "Cómo funciona"
   ],
   [
    "ol",
    [
     "Su equipo define la intención: describe el resultado de negocio que necesita o adjunta un documento.",
     "DevSense analiza el proyecto y especifica el cambio; su equipo revisa y aprueba el alcance antes del desarrollo.",
     "DevSense desarrolla, revisa, prueba y corrige, sin reducir el alcance ni debilitar los criterios de aceptación aprobados.",
     "Su equipo valida los cambios en un Sandbox privado y revisa el PR/MR con su evidencia. DevSense no hace merge: la integración la decide una persona autorizada."
    ]
   ],
   [
    "h2",
    "Evidencia de cada entrega"
   ],
   [
    "p",
    "DevSense valida web, API, bases de datos y línea de comandos, con resultados por criterio, informe formal y grabaciones de QA web. La evidencia corresponde a la versión entregada, para que su equipo la evalúe antes de aprobar la integración."
   ],
   [
    "h2",
    "Modelos y modalidades"
   ],
   [
    "p",
    "DevSense trabaja con modelos de Anthropic, OpenAI y Gemini. Puede usarse con las claves de las cuentas de su organización (BYOAI) o con facturación por consumo, y se contrata en tres modalidades: Cloud Enterprise, Self Hosted o Servicio de Desarrollo con DevSense, en el que Intellicore opera la plataforma para su proyecto."
   ],
   [
    "callout",
    "Solicite un piloto para evaluar DevSense con hasta diez requerimientos de su organización, sujeto a evaluación y alcance acordado."
   ]
  ]
 },
 {
  "slug": "ciclo-de-vida-proyecto-ti",
  "title": "Las cinco etapas del ciclo de vida de un proyecto de TI",
  "excerpt": "Iniciación, planificación, ejecución, control y cierre: cómo una metodología formal reduce riesgos y mantiene los proyectos bajo control de principio a fin.",
  "date": "2026-11-05",
  "author": "Equipo Intellicore",
  "categories": [
   "tecnologia-y-transformacion-digital"
  ],
  "solution": "ingenieria-digital",
  "featured": false,
  "body": [
   [
    "p",
    "Un proyecto de TI combina personas, tecnología, plazos y presupuesto. Sin un marco común, cada equipo improvisa su forma de trabajar y los riesgos se descubren tarde. Por eso, en Intellicore aplicamos metodologías formales, con altos estándares de seguridad y de gestión de procesos, que ordenan cada proyecto en cinco etapas."
   ],
   [
    "h2",
    "1. Iniciación"
   ],
   [
    "p",
    "Todo comienza por conocer al cliente y sus necesidades. En esta etapa se entiende el contexto de la organización, se identifican los objetivos y las restricciones, y se acuerda el alcance inicial. Una buena iniciación evita construir la solución correcta para el problema equivocado."
   ],
   [
    "h2",
    "2. Planificación"
   ],
   [
    "p",
    "Con el alcance claro, se planifican los tiempos y los recursos requeridos: actividades, responsables, dependencias, hitos y riesgos. La planificación es la referencia contra la que se medirá el avance."
   ],
   [
    "h2",
    "3. Ejecución"
   ],
   [
    "p",
    "Es la etapa en la que se construye e implementa la solución, en la forma y los tiempos establecidos. Un equipo de especialistas certificados ejecuta las actividades de acuerdo con el plan y con las buenas prácticas de cada disciplina."
   ],
   [
    "h2",
    "4. Control"
   ],
   [
    "p",
    "En paralelo a la ejecución, se monitorea, controla y da seguimiento a cada actividad. El control permite detectar desviaciones a tiempo, gestionar cambios de forma ordenada y mantener informadas a todas las partes."
   ],
   [
    "h2",
    "5. Cierre"
   ],
   [
    "p",
    "El proyecto se cierra formalmente: se validan los entregables, se documenta lo aprendido y se realiza el paso a mantención de los productos. Un buen cierre asegura la continuidad de la operación."
   ],
   [
    "h2",
    "Un ciclo, no una línea recta"
   ],
   [
    "p",
    "Las cinco etapas forman un ciclo de vida: lo aprendido en el cierre de un proyecto alimenta la iniciación del siguiente. Esa lógica de mejora continua es también la base de marcos de gestión de la calidad como ISO 9001."
   ],
   [
    "callout",
    "¿Quiere conocer cómo aplicaríamos este ciclo a su proyecto? Converse con un especialista de Intellicore."
   ]
  ]
 },
 {
  "slug": "ams-dtm-llave-en-mano",
  "title": "AMS, equipo dedicado o llave en mano: cómo elegir el modelo de desarrollo",
  "excerpt": "Tres formas de trabajar con un socio de desarrollo de software. Qué resuelve cada una y en qué situaciones conviene.",
  "date": "2026-10-29",
  "author": "Equipo Intellicore",
  "categories": [
   "ingenieria-de-software",
   "tecnologia-y-transformacion-digital"
  ],
  "solution": "ingenieria-digital",
  "featured": false,
  "body": [
   [
    "p",
    "No todas las necesidades de software se resuelven de la misma manera. Una empresa puede necesitar mantener aplicaciones existentes, reforzar su capacidad de desarrollo o construir un producto nuevo. Por eso, en Intellicore trabajamos con tres modelos de servicio."
   ],
   [
    "h2",
    "Servicio de Administración de Aplicaciones (AMS)"
   ],
   [
    "p",
    "Pensado para empresas que necesitan subcontratar o externalizar el soporte del ciclo de vida de desarrollo (SDLC) de sus aplicaciones, de manera parcial o total. Es una buena alternativa cuando el foco está en la continuidad y la evolución de aplicaciones que ya están en uso."
   ],
   [
    "h2",
    "Modelo de Equipo Dedicado (DTM)"
   ],
   [
    "p",
    "Reclutamos y gestionamos un equipo técnico de profesionales expertos que realiza un proyecto alineado a su empresa. Conviene cuando se requiere capacidad sostenida en el tiempo y se busca que el equipo se integre a la forma de trabajar de la organización."
   ],
   [
    "h2",
    "Proyectos llave en mano (Turnkey)"
   ],
   [
    "p",
    "Desarrollamos un producto de software desde el inicio, que se construye e implementa de acuerdo con las necesidades de su empresa. Es adecuado cuando existe un objetivo definido y se prefiere delegar la construcción completa de la solución."
   ],
   [
    "h2",
    "Comparación rápida"
   ],
   [
    "table",
    {
     "head": [
      "Modelo",
      "Ideal para",
      "Qué entrega Intellicore"
     ],
     "rows": [
      [
       "AMS",
       "Aplicaciones en operación que requieren soporte y evolución",
       "Soporte del SDLC, parcial o total"
      ],
      [
       "DTM",
       "Capacidad de desarrollo sostenida y alineada a la empresa",
       "Reclutamiento y gestión de un equipo experto"
      ],
      [
       "Turnkey",
       "Productos nuevos con un objetivo definido",
       "Construcción e implementación completas"
      ]
     ]
    }
   ],
   [
    "h2",
    "Preguntas para decidir"
   ],
   [
    "ul",
    [
     "¿Necesita mantener aplicaciones existentes o construir algo nuevo?",
     "¿Cuánto control diario quiere tener sobre las prioridades del equipo?",
     "¿Su necesidad es puntual o se extenderá en el tiempo?",
     "¿Cuenta con capacidad interna para gestionar el proyecto?"
    ]
   ],
   [
    "p",
    "En los tres modelos aplicamos metodologías ágiles, integración y despliegue continuos (CI/CD) y prácticas de desarrollo seguro (DevSecOps)."
   ]
  ]
 },
 {
  "slug": "edge-ai-borde-de-la-red",
  "title": "Edge AI: inteligencia artificial en el borde de la red",
  "excerpt": "Procesar los datos donde se generan reduce la latencia y el tráfico. Cómo funciona Edge AI y por qué es clave para analizar redes en tiempo real.",
  "date": "2026-10-22",
  "author": "Equipo Intellicore",
  "categories": [
   "inteligencia-artificial",
   "cloud-e-infraestructura"
  ],
  "solution": "automatizacion-inteligente",
  "featured": false,
  "body": [
   [
    "p",
    "Durante años, el modelo dominante fue enviar los datos a un centro de datos o a la nube para analizarlos. Edge AI propone lo contrario: ejecutar modelos de inteligencia artificial directamente en dispositivos ubicados cerca de donde se generan los datos, en el borde de la red."
   ],
   [
    "h2",
    "¿Por qué procesar en el borde?"
   ],
   [
    "ul",
    [
     "Menor latencia: las decisiones se toman sin esperar un viaje de ida y vuelta a la nube.",
     "Menos tráfico: solo se envían resultados o eventos relevantes, no todos los datos en bruto.",
     "Mayor privacidad: la información sensible puede procesarse localmente.",
     "Continuidad: el análisis sigue funcionando aunque la conectividad sea intermitente."
    ]
   ],
   [
    "h2",
    "Edge AI aplicada a redes"
   ],
   [
    "p",
    "En redes de telecomunicaciones y redes corporativas, el borde es un lugar privilegiado para observar el tráfico. Un modelo desplegado allí puede analizar el tráfico en tiempo real, detectar anomalías —patrones inusuales que podrían indicar fallas o ataques— y apoyar la optimización de la red."
   ],
   [
    "h2",
    "El rol de Raspberry Pi"
   ],
   [
    "p",
    "Las placas Raspberry Pi son computadores de bajo costo y bajo consumo que permiten llevar capacidad de análisis a muchos puntos de la red. Con modelos optimizados para su capacidad de cómputo, se convierten en nodos de análisis distribuidos."
   ],
   [
    "callout",
    "Intellicore desarrolla e implementa soluciones de Edge AI con dispositivos Raspberry Pi para optimización de red, análisis de tráfico en tiempo real y detección de anomalías."
   ],
   [
    "h2",
    "Claves para un buen proyecto"
   ],
   [
    "ul",
    [
     "Definir qué decisiones deben tomarse en el borde y cuáles pueden esperar.",
     "Optimizar los modelos para el hardware disponible.",
     "Planificar la actualización remota de modelos y la gestión de los dispositivos.",
     "Integrar los eventos detectados con los sistemas de monitoreo existentes."
    ]
   ]
  ]
 },
 {
  "slug": "rpa-ipa-bpa-diferencias",
  "title": "RPA, IPA y BPA: de automatizar tareas a automatizar procesos",
  "excerpt": "Tres siglas que suelen confundirse. Qué automatiza cada enfoque, cómo se complementan y por dónde empezar.",
  "date": "2026-10-15",
  "author": "Equipo Intellicore",
  "categories": [
   "automatizacion",
   "tecnologia-y-transformacion-digital"
  ],
  "solution": "automatizacion-inteligente",
  "featured": false,
  "body": [
   [
    "p",
    "La automatización avanzó en etapas: primero se automatizaron tareas; luego, decisiones; y hoy el objetivo es que procesos de negocio completos operen de forma automatizada. Entender las diferencias ayuda a elegir el enfoque correcto."
   ],
   [
    "h2",
    "RPA: robots de software para tareas repetitivas"
   ],
   [
    "p",
    "La automatización robótica de procesos (RPA) utiliza robots de software que ejecutan tareas repetitivas o de uso frecuente, tal como lo haría una persona frente a un sistema: copiar datos, completar formularios o generar reportes. Es rápida de implementar y funciona bien con reglas claras."
   ],
   [
    "h2",
    "IPA: automatización con capacidades cognitivas"
   ],
   [
    "p",
    "La automatización inteligente de procesos (IPA) suma inteligencia artificial a los robots: machine learning, procesamiento de lenguaje o lectura de documentos. Así es posible automatizar tareas con datos no estructurados y anticipar resoluciones."
   ],
   [
    "h2",
    "BPA: el proceso de punta a punta"
   ],
   [
    "p",
    "La automatización de procesos de negocio (BPA) mira el proceso completo: cómo fluyen la información y las decisiones entre áreas y sistemas. Combina integración, flujos de trabajo, robots e IA para que el proceso opere automatizado de principio a fin."
   ],
   [
    "table",
    {
     "head": [
      "Enfoque",
      "Automatiza",
      "Ejemplo"
     ],
     "rows": [
      [
       "RPA",
       "Tareas repetitivas basadas en reglas",
       "Traspaso de datos entre dos sistemas"
      ],
      [
       "IPA",
       "Tareas que requieren interpretar información",
       "Clasificar solicitudes y extraer datos de documentos"
      ],
      [
       "BPA",
       "Procesos completos entre áreas",
       "Gestión de una solicitud desde su ingreso hasta su resolución"
      ]
     ]
    }
   ],
   [
    "h2",
    "Por dónde empezar"
   ],
   [
    "p",
    "El primer paso es un assessment de las áreas de negocio: identificar procesos de alto volumen, medir su costo actual y priorizar según impacto y factibilidad. Con ese mapa, se combinan RPA, IA y orquestación en una solución integral."
   ],
   [
    "callout",
    "Intellicore realiza el assessment completo de sus áreas de negocio y trabaja con plataformas como UiPath y Automation Anywhere."
   ]
  ]
 },
 {
  "slug": "xdr-cybersoc-ia",
  "title": "XDR y CyberSOC con IA: detección y respuesta unificadas",
  "excerpt": "Cuando las alertas llegan desde decenas de herramientas, la visibilidad se fragmenta. Qué aporta XDR y cómo la IA ayuda a un SOC a priorizar.",
  "date": "2026-10-08",
  "author": "Equipo Intellicore",
  "categories": [
   "ciberseguridad"
  ],
  "solution": "ciberseguridad",
  "featured": false,
  "body": [
   [
    "p",
    "Un centro de operaciones de seguridad (SOC) recibe a diario una gran cantidad de eventos desde firewalls, endpoints, servidores, nubes y aplicaciones. Cuando cada herramienta funciona de manera aislada, los analistas deben correlacionar manualmente la información y las amenazas reales pueden quedar ocultas entre el ruido."
   ],
   [
    "h2",
    "¿Qué es XDR?"
   ],
   [
    "p",
    "XDR (Extended Detection and Response) es un enfoque que integra la telemetría de múltiples capas —endpoints, red, nube, identidades y aplicaciones— en una sola plataforma de detección y respuesta. Al correlacionar eventos de distintas fuentes, permite reconstruir un incidente completo en lugar de ver alertas sueltas."
   ],
   [
    "h2",
    "El aporte de la inteligencia artificial"
   ],
   [
    "ul",
    [
     "Correlación automática de eventos relacionados en un mismo incidente.",
     "Priorización de alertas según su riesgo, para reducir el ruido.",
     "Detección de comportamientos anómalos que no responden a firmas conocidas.",
     "Apoyo a la respuesta, con acciones sugeridas o automatizadas."
    ]
   ],
   [
    "h2",
    "Un enfoque en capas"
   ],
   [
    "p",
    "La detección y respuesta en la operación es uno de los frentes de una estrategia de ciberseguridad. Se complementa con la protección del riesgo digital —la exposición de la organización fuera de su perímetro— y con la seguridad en el código (AppSec), que busca vulnerabilidades desde el desarrollo."
   ],
   [
    "callout",
    "Intellicore ofrece CyberSOC con IA y tecnología XDR de Stellar Cyber, protección de riesgo digital con Constella Intelligence y seguridad en el desarrollo con Veracode."
   ]
  ]
 },
 {
  "slug": "sase-sd-wan",
  "title": "SASE y SD-WAN: la red empresarial en la era de la nube",
  "excerpt": "Con aplicaciones en la nube y equipos distribuidos, la red tradicional quedó corta. Cómo SD-WAN y SASE unen conectividad y seguridad.",
  "date": "2026-10-01",
  "author": "Equipo Intellicore",
  "categories": [
   "cloud-e-infraestructura",
   "ciberseguridad"
  ],
  "solution": "infraestructura-ti",
  "featured": false,
  "body": [
   [
    "p",
    "Las redes corporativas fueron diseñadas para un mundo en el que las aplicaciones vivían en el centro de datos y las personas trabajaban en oficinas. Hoy las aplicaciones están en la nube y los usuarios se conectan desde cualquier lugar. Ese cambio impulsa dos tendencias complementarias: SD-WAN y SASE."
   ],
   [
    "h2",
    "SD-WAN: conectividad definida por software"
   ],
   [
    "p",
    "SD-WAN (Software-Defined Wide Area Network) gestiona de forma centralizada la red que une sucursales, centros de datos y nubes. Permite combinar distintos enlaces —fibra, internet, redes móviles— y dirigir el tráfico de cada aplicación por el camino más adecuado, según políticas definidas."
   ],
   [
    "h2",
    "SASE: red y seguridad como servicio"
   ],
   [
    "p",
    "SASE (Secure Access Service Edge) da un paso más: converge funciones de red, como SD-WAN, con servicios de seguridad entregados desde la nube, como el acceso de confianza cero, el firewall como servicio y la protección de la navegación. La seguridad acompaña al usuario y a la aplicación, dondequiera que estén."
   ],
   [
    "h2",
    "Beneficios"
   ],
   [
    "ul",
    [
     "Visibilidad y control centralizados de la red y la seguridad.",
     "Mejor experiencia en aplicaciones en la nube.",
     "Políticas de seguridad consistentes para todos los usuarios y sedes.",
     "Analítica para optimizar el desempeño de la red."
    ]
   ],
   [
    "callout",
    "Intellicore integra soluciones de SASE, seguridad, networking, SD-WAN, nube y analítica con tecnología de Versa Networks."
   ]
  ]
 },
 {
  "slug": "modelos-ia-open-weight",
  "title": "Modelos de IA locales (open weight): control y privacidad sobre sus datos",
  "excerpt": "Ejecutar modelos de lenguaje en infraestructura propia permite personalizarlos y mantener los datos en casa. Ventajas y consideraciones.",
  "date": "2026-09-24",
  "author": "Equipo Intellicore",
  "categories": [
   "inteligencia-artificial",
   "noticias-y-tendencias"
  ],
  "solution": "automatizacion-inteligente",
  "featured": false,
  "body": [
   [
    "p",
    "Los modelos de lenguaje de gran tamaño (LLM) transformaron la forma de trabajar con texto, código y conocimiento. Muchas organizaciones los usan como servicio en la nube, pero existe otra alternativa: los modelos de pesos abiertos (open weight), que pueden descargarse y ejecutarse en infraestructura propia."
   ],
   [
    "h2",
    "¿Qué significa open weight?"
   ],
   [
    "p",
    "Un modelo open weight es aquel cuyos parámetros entrenados —sus «pesos»— se publican para que terceros puedan ejecutarlo y adaptarlo. Familias como Llama, Mistral, Qwen o Gemma han hecho posible desplegar modelos competitivos en servidores locales, siempre de acuerdo con la licencia de cada modelo."
   ],
   [
    "h2",
    "Ventajas"
   ],
   [
    "ul",
    [
     "Control de los datos: la información sensible no sale de la organización.",
     "Personalización: los modelos pueden ajustarse a la terminología y los procesos propios.",
     "Costos más previsibles en escenarios de uso intensivo.",
     "Menor dependencia de un único proveedor."
    ]
   ],
   [
    "h2",
    "Consideraciones"
   ],
   [
    "ul",
    [
     "Requieren infraestructura adecuada —por ejemplo, servidores con GPU— y capacidad de operación.",
     "Es necesario revisar la licencia de cada modelo y los usos que permite.",
     "La calidad depende del modelo elegido y de su ajuste para cada caso de uso.",
     "Deben incorporarse prácticas de seguridad y monitoreo, como en cualquier sistema crítico."
    ]
   ],
   [
    "callout",
    "Intellicore implementa modelos locales o personalizados, adaptados a las necesidades específicas de cada empresa y optimizados para un rendimiento superior."
   ]
  ]
 },
 {
  "slug": "hardware-pre-owned",
  "title": "Hardware pre-owned: cuándo conviene y qué exigir",
  "excerpt": "Los equipos reacondicionados pueden reducir costos de forma importante. Qué evaluar para que el ahorro no comprometa la continuidad.",
  "date": "2026-09-17",
  "author": "Equipo Intellicore",
  "categories": [
   "tecnologia-y-transformacion-digital",
   "cloud-e-infraestructura"
  ],
  "solution": "infraestructura-ti",
  "featured": false,
  "body": [
   [
    "p",
    "Servidores, almacenamiento y equipos de red representan una inversión relevante para cualquier organización. El hardware pre-owned —equipos usados, revisados y certificados— es una alternativa cada vez más considerada para ampliar capacidad, reemplazar componentes o extender la vida de una plataforma."
   ],
   [
    "h2",
    "¿Cuándo conviene?"
   ],
   [
    "ul",
    [
     "Para ampliar plataformas existentes con equipos compatibles.",
     "Para contar con repuestos de equipos que ya no se fabrican.",
     "En ambientes de desarrollo, pruebas o laboratorio.",
     "Cuando el presupuesto exige maximizar la capacidad por cada peso invertido."
    ]
   ],
   [
    "h2",
    "Qué exigir a un proveedor"
   ],
   [
    "ul",
    [
     "Garantía y soporte claros, idealmente locales.",
     "Pruebas y certificación del estado de cada equipo.",
     "Trazabilidad del origen de los equipos.",
     "Revisión de las licencias de software y de las fechas de fin de soporte del fabricante.",
     "Compatibilidad con la infraestructura existente."
    ]
   ],
   [
    "h2",
    "Un beneficio adicional: sostenibilidad"
   ],
   [
    "p",
    "Extender la vida útil del hardware reduce la generación de residuos electrónicos y la demanda de nuevos equipos, en línea con los principios de la economía circular."
   ],
   [
    "callout",
    "Intellicore ofrece venta y arriendo de servidores, almacenamiento, baterías, SFPs y transceivers ópticos con soporte y garantía local, además de soluciones pre-owned con garantía y soporte de por vida que generan ahorros de más del 60%."
   ]
  ]
 }
];
