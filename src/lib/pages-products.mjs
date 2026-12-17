import { site } from '../data/site.mjs';
import { products } from '../data/solutions.mjs';
import { articles } from '../data/articles.mjs';
import { esc, url, icon, btn, img, pending, sectionHead, breadcrumbs, breadcrumbLd, ctaBand, faq, faqLd, logo, layout, abs } from './html.mjs';
import { articleCard } from './pages-content.mjs';
import { prCard, approvalCard } from './mockups.mjs';

const li = (arr) => arr.map((x) => `<li>${icon('check')}${esc(x)}</li>`).join('');
const grid = (arr, cls = 'feat') => `<ul class="${cls}">${arr.map(([t, d]) => `<li><strong>${esc(t)}</strong><p>${esc(d)}</p></li>`).join('')}</ul>`;
const rel = (slugs) => `<div class="cards-3">${slugs.map((s) => articles.find((a) => a.slug === s)).filter(Boolean).map(articleCard).join('')}</div>`;

function productLd(p, path) {
  return { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'BusinessApplication', description: p.metaDesc, url: abs(path), publisher: { '@id': `${site.baseUrl}/#org` }, ...(p.external ? { sameAs: [p.external] } : {}) };
}

export function devsense() {
  const p = products.devsense; const path = '/soluciones/devsense/';
  const crumbs = [['Inicio', '/'], ['Soluciones', '/soluciones/'], ['DevSense', path]];
  const qa = [
    ['¿Con qué modelos de IA trabaja DevSense?', 'Con modelos de Anthropic, OpenAI y Gemini. Puede usar las claves de su organización (BYOAI), facturación por consumo o BYOAI con respaldo de facturación DevSense.'],
    ['¿DevSense hace merge en nuestro repositorio?', 'No. Entrega un PR/MR en GitHub o GitLab con su evidencia. La integración la decide una persona autorizada.'],
    ['¿De quién es el código?', 'El código resultante del proyecto es propiedad del cliente.'],
    ['¿Cómo se evalúa antes de contratar?', 'Con un piloto de hasta diez requerimientos de su organización, con alcance y criterios de aceptación acordados, sujeto a evaluación.'],
  ];
  const body = `
<section class="hero hero-page hero-devsense"><div class="wrap hero-grid">
<div>${breadcrumbs(crumbs)}<p class="eyebrow eyebrow-light">Plataforma propia · AI Software Factory</p><h1>DevSense: de un requerimiento aprobado a software probado.</h1>
<p class="lead">DevSense resuelve de principio a fin la preparación del entorno, el desarrollo, las correcciones y la validación, hasta cumplir el requerimiento aprobado. Su equipo define la intención y aprueba la entrega.</p>
<div class="hero-actions">${btn('/contacto/?area=devsense', 'Solicitar un piloto', 'light')}<a class="btn btn-ghost-light" href="${p.external}" target="_blank" rel="noopener">Visitar devsense.ai${icon('external')}<span class="sr-only"> (abre en una pestaña nueva)</span></a></div></div>
<div class="hero-visual stack"><figure class="shot">${img('img/media/devsense-960.webp', 'Panel de uso de pipelines de DevSense', 960, 624, { lazy: false })}</figure>${prCard()}</div>
</div></section>
<nav class="subnav" aria-label="En esta página"><div class="wrap"><ul><li><a href="#diferencial">Diferencial</a></li><li><a href="#como-funciona">Cómo funciona</a></li><li><a href="#casos-de-uso">Casos de uso</a></li><li><a href="#seguridad">Seguridad</a></li><li><a href="#modalidades">Modalidades</a></li><li><a href="#piloto">Piloto</a></li></ul></div></nav>
<section class="section" id="diferencial"><div class="wrap">${sectionHead({ eyebrow: 'Lo que nos diferencia', title: 'Usted aprueba el objetivo. DevSense determina cómo cumplirlo.', text: 'Otras plataformas exigen preparar el entorno y los procedimientos de sus agentes. DevSense resuelve ese trabajo hasta cumplir el requerimiento aprobado.' })}
${grid([['De principio a fin', 'Prepara el entorno y los procedimientos que otras plataformas le exigen a su equipo.'], ['Entiende su proyecto', 'Analiza el código y las reglas del proyecto, y prepara el entorno para validar el cambio.'], ['Investiga y corrige', 'Si algo falla, investiga la causa, corrige y vuelve a probar, manteniendo los criterios aprobados.'], ['Supervisión extendida', 'Su equipo no necesita «empujar» a los agentes en cada intento: revisa y aprueba software probado.']], 'feat feat-4')}</div></section>
<section class="section section-soft" id="como-funciona"><div class="wrap">${sectionHead({ eyebrow: 'Cómo funciona', title: 'Usted define y aprueba. DevSense ejecuta y verifica.' })}
<ol class="flow">
<li><span class="who">Su equipo</span><strong>01 · Define la intención</strong><p>Describe el resultado de negocio que necesita o adjunta un documento.</p></li>
<li class="flow-ds"><span class="who">DevSense</span><strong>02 · Prepara, desarrolla y verifica</strong><p>Analiza el proyecto, especifica el cambio y gestiona desarrollo, correcciones y QA. Su equipo aprueba el alcance antes del desarrollo.</p></li>
<li><span class="who">Su equipo</span><strong>03 · Valida y aprueba la integración</strong><p>Prueba los cambios en un Sandbox privado y revisa el PR/MR con su evidencia. DevSense no hace merge.</p></li>
</ol></div></section>
<section class="section" id="casos-de-uso"><div class="wrap">${sectionHead({ eyebrow: 'Casos de uso', title: '¿Qué necesita desarrollar?' })}
${grid([['Crear un producto desde cero', 'Convierta una idea o un documento en un proyecto con requerimientos e hitos.'], ['Mejorar software existente', 'Agregue funciones y resuelva problemas respetando las reglas de su sistema actual.'], ['Migrar o refactorizar una plataforma', 'Migre componentes y refactorice conservando reglas de negocio e integraciones.']], 'feat feat-3')}
<div class="compare"><div class="cmp-col"><p class="cmp-t">Modelo developer-driven</p><ul>${li(['Un desarrollador prepara el entorno y dirige cada corrección', 'El equipo interpreta los fallos y decide el siguiente paso', 'Pruebas y entrega coordinadas a mano'])}</ul></div>
<div class="cmp-col cmp-ds"><p class="cmp-t">Con DevSense</p><ul>${li(['DevSense analiza y especifica; su equipo aprueba el requerimiento', 'DevSense comprueba, corrige y vuelve a validar', 'Su equipo valida en Sandbox y aprueba el merge'])}</ul></div></div></div></section>
<section class="section section-soft"><div class="wrap">${sectionHead({ eyebrow: 'Capacidades', title: '«Terminé» no es un resultado.', text: 'La dificultad técnica también forma parte del encargo.' })}
${grid([['Entorno preparado por DevSense', 'Prepara dependencias y servicios para validar el proyecto e investiga los problemas de puesta en marcha.'], ['Investigar un fallo es parte del encargo', 'Solicita intervención sólo ante una condición externa o una decisión del responsable.'], ['QA full stack con evidencia', 'Web, API, bases de datos y línea de comandos, con resultados por criterio, informe formal y grabaciones de QA web.'], ['El alcance aprobado no se reduce', 'Puede cambiar la solución técnica, pero no debilitar los criterios aprobados.'], ['Reglas de ingeniería del proyecto', 'Cada cambio se evalúa con los requisitos de calidad acordados: seguridad, concurrencia y comportamiento existente.'], ['Evidencia de la versión entregada', 'La evidencia corresponde al software que recibe su equipo.']], 'feat feat-3')}
<div class="integr"><div><p class="cmp-t">Acceso a la plataforma</p><ul>${li(['Interfaz web: proyectos, desarrollo y pruebas', 'Copilot: consulta y operación desde una conversación', 'API: sistemas y automatizaciones con API Key'])}</ul></div><div><p class="cmp-t">Entrega</p><ul>${li(['PR/MR en GitHub o GitLab', 'Su CI/CD ejecuta compilación, pruebas y controles', 'Sandbox privado con acceso controlado'])}</ul></div></div></div></section>
<section class="section" id="seguridad"><div class="wrap">${sectionHead({ eyebrow: 'Seguridad y control', title: 'Accesos, permisos y control de cambios.' })}
${grid([['Acceso según responsabilidades', 'Cada organización opera por separado; los usuarios acceden sólo a sus proyectos.'], ['Acciones con aprobación', 'Copilot pide confirmación explícita antes de modificar el proyecto.'], ['Sandboxes controlados', 'Entornos de prueba separados de producción.'], ['Código en sus repositorios', 'El trabajo se entrega en GitHub o GitLab de su organización.'], ['Trazabilidad', 'Estados, acciones, decisiones y evidencia técnica quedan registrados.'], ['Control humano de la integración', 'DevSense no hace merge.']], 'feat feat-3')}
<p class="note">Las API Keys tienen expiración obligatoria, pueden revocarse de inmediato y cada uso queda registrado. El código resultante es propiedad del cliente. DevSense utiliza Azure como base y puede expandirse a regiones acordadas en Enterprise.</p></div></section>
<section class="section section-soft" id="modalidades"><div class="wrap">${sectionHead({ eyebrow: 'Modelos de servicio', title: 'Elija cómo contratar DevSense.' })}
<div class="plans"><article><p class="plan-k">En la nube</p><h3>Cloud Enterprise</h3><p>Su equipo usa DevSense como plataforma cloud: define requerimientos, sigue el desarrollo y revisa las entregas.</p><p class="plan-f">Condiciones de plataforma acordadas para su organización.</p></article>
<article><p class="plan-k">En su infraestructura</p><h3>Self Hosted</h3><p>Instale DevSense en su entorno. Su equipo usa la plataforma y gestiona la infraestructura.</p><p class="plan-f">Pago anual de plataforma; el consumo de modelos se paga por separado.</p></article>
<article><p class="plan-k">Por encargo</p><h3>Servicio de Desarrollo</h3><p>Intellicore opera la plataforma para desarrollar y probar su proyecto. Usted define y revisa.</p><p class="plan-f">Alcance y condiciones acordados por proyecto.</p></article></div>
<p class="note">Consumo de modelos: las tres modalidades permiten BYOAI (claves de Anthropic, OpenAI o Gemini), facturación por consumo o BYOAI con respaldo de facturación DevSense. Puede registrar varias claves por proveedor.</p></div></section>
<section class="section"><div class="wrap">${sectionHead({ eyebrow: 'Clientes', title: 'Organizaciones que trabajan con DevSense.', text: 'Según devsense.ai.' })}
<ul class="logo-grid logo-grid-sm">${[['remate-libre', 'Remate Libre'], ['pegasus', 'The Pegasus Group'], ['jv-security', 'JV Security'], ['ejercito-salvacion', 'Ejército de Salvación']].map(([k, n]) => logo('devsense', k, n)).join('')}</ul>
${pending('Confirmar la autorización de uso de cada marca. La presentación también menciona Carabineros, Entel y WOM como clientes de DevSense.')}</div></section>
<section class="section section-soft" id="piloto"><div class="wrap split">${sectionHead({ eyebrow: 'Piloto', title: 'Evalúe DevSense con sus propios requerimientos.', text: 'Hasta diez requerimientos de su organización, con alcance y criterios de aceptación acordados, sujeto a evaluación.' })}
<div>${faq(qa)}</div></div></section>
<section class="section"><div class="wrap">${sectionHead({ eyebrow: 'Aprender', title: 'Más sobre DevSense.' })}${rel(['devsense-desarrollo-autonomo', 'ams-dtm-llave-en-mano', 'ciclo-de-vida-proyecto-ti'])}</div></section>
${ctaBand({ title: 'Solicite un piloto de DevSense.', text: 'Revisemos su proyecto, la modalidad de servicio y la opción de consumo de modelos que más le conviene.', area: 'devsense', primary: 'Solicitar un piloto', secondary: ['Ingeniería digital', '/soluciones/ingenieria-digital/'] })}`;
  return layout({ path, title: p.seoTitle, description: p.metaDesc, body, jsonld: [breadcrumbLd(crumbs), productLd(p, path), faqLd(qa)] });
}

export function agents() {
  const p = products['agents-platform']; const path = '/soluciones/agents-platform/';
  const crumbs = [['Inicio', '/'], ['Soluciones', '/soluciones/'], ['Agents Platform', path]];
  const qa = [
    ['¿Los datos salen de nuestra red?', 'Con modelo local, ningún dato sale a un proveedor de IA: la inferencia corre en servidores de la organización, con o sin GPU. Los modelos frontier son una opción que se asigna por agente.'],
    ['¿Qué necesitamos para un piloto?', 'Infraestructura de contenedores, una GPU de 80 GB o inferencia gestionada por Intellicore, acceso a las APIs del proceso elegido, clasificación de datos sensibles y una contraparte técnica y de negocio.'],
    ['¿Un agente puede ejecutar acciones irreversibles por sí solo?', 'No. Las acciones sensibles esperan la aprobación humana de la llamada exacta, y la activación es gradual y reversible.'],
  ];
  const layers = [
    ['Canales', 'Cómo llega el trabajo', ['Chat web', 'WhatsApp', 'Voz e IVR (Twilio)', 'Correo (Microsoft Graph)', 'Teams', 'Disparadores y eventos']],
    ['Agentes', 'Qué hace cada agente', ['SKILL versionado', 'Agent Studio', 'Copilot de agentes', 'Bandeja de revisión humana']],
    ['Herramientas', 'Cómo actúa sobre los sistemas', ['Servidor MCP único', 'APIs OpenAPI', 'Modos de ejecución', 'Credenciales por referencia']],
    ['Modelos', 'Quién razona', ['GPU local · vLLM', 'CPU local · llama.cpp · ONNX', 'Frontier · Claude · GPT · Gemini · Grok']],
  ];
  const body = `
<section class="hero hero-page hero-agents"><div class="wrap hero-grid">
<div>${breadcrumbs(crumbs)}<p class="eyebrow eyebrow-light">Plataforma propia · Agentes de IA</p><h1>Agentes de IA que operan dentro de su infraestructura.</h1>
<p class="lead">Modelos locales en CPU o GPU propia, modelos frontier por agente y aprobación humana sobre cada acción sensible. Una plataforma basada en skills, independiente del modelo que los ejecuta.</p>
<div class="hero-actions">${btn('/contacto/?area=agents-platform', 'Agendar sesión de diagnóstico', 'light')}${btn('#arquitectura', 'Ver arquitectura', 'ghost-light')}</div>${pending('Confirmar nombre comercial definitivo y fecha de lanzamiento público de la plataforma.')}</div>
<div class="hero-visual stack"><figure class="shot">${img('img/media/agents-catalogo.webp', 'Catálogo de agentes con versión, estado y canales', 800, 449, { lazy: false })}</figure>${approvalCard()}</div>
</div></section>
<nav class="subnav" aria-label="En esta página"><div class="wrap"><ul><li><a href="#plataforma">Plataforma</a></li><li><a href="#arquitectura">Arquitectura</a></li><li><a href="#modelos">Modelos</a></li><li><a href="#control">Control</a></li><li><a href="#comparativa">Comparativa</a></li><li><a href="#piloto">Piloto</a></li></ul></div></nav>
<section class="section" id="plataforma"><div class="wrap">${sectionHead({ eyebrow: 'La plataforma', title: 'Cualquier modelo. Cualquier hardware. Su red.' })}
${grid([['Modelo', 'Qwen3, Muse Glimmer y Mistral Small 4 en local. Claude, GPT, Gemini o Grok cuando un agente lo requiere.'], ['Hardware', 'GPU para agentes de varios pasos. CPU para consultas acotadas y para toda la plataforma.'], ['Datos', 'Con modelo local, ningún dato sale a un proveedor de IA. Verificado con captura de tráfico de red.']], 'feat feat-3')}
${sectionHead({ title: 'Lo que exige operar agentes en producción.' })}
<ol class="problems">${[['Datos sensibles', 'Inferencia local con modelos open-weight en servidores de la organización.'], ['Integración', 'Capa única de herramientas MCP: cada herramienta autorizada, validada y registrada.'], ['Control', 'Modos de ejecución, activación gradual y aprobación de la llamada exacta.'], ['Independencia', 'Modelo asignado por agente y cambiable por configuración.']].map(([t, d], i) => `<li><span class="p-num">0${i + 1}</span><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="section section-dark" id="arquitectura"><div class="wrap">${sectionHead({ eyebrow: 'Arquitectura', title: 'Una plataforma, cuatro capas.', text: 'Los agentes comparten motor, herramientas, controles y registro de modelos. Microservicios en contenedores, on-premise o en nube propia.' })}
<ol class="layers">${layers.map(([t, s, items], i) => `<li><div class="ly-h"><span>0${i + 1}</span><strong>${t}</strong><small>${s}</small></div><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol>
<p class="layers-foot">Registro y auditoría en cada capa</p></div></section>
<section class="section"><div class="wrap split">${sectionHead({ eyebrow: 'Construir agentes', title: 'Un agente = SKILL + herramientas + modelo.', text: 'Se describe en lenguaje natural, se le asignan herramientas y un modelo, y se publica desde la consola o el Copilot. El agente nace inactivo hasta su publicación.' })}
<div class="code-card"><pre><code><span class="c"># SKILL.md · Agente de voz</span>
Realiza una llamada a un contacto, entrega el
mensaje de la tarea, captura la respuesta y la
documenta. Nunca inventa un número ni un mensaje.

<span class="c"># config.yaml</span>
role: voz
enabled: false
allowed_tools: [get_task_context, make_interactive_call, get_call_result]

<span class="c"># modelo</span>
Qwen3-30B-A3B · local · GPU · vLLM</code></pre></div></div></section>
<section class="section section-soft" id="modelos"><div class="wrap">${sectionHead({ eyebrow: 'Modelos locales', title: 'La inferencia corre en servidores de la organización.', text: 'Con o sin GPU. Los proveedores frontier son una opción por agente.' })}
<div class="table-wrap"><table class="tbl"><caption class="sr-only">Capacidad según hardware</caption><thead><tr><th scope="col">Hardware</th><th scope="col">Motor</th><th scope="col">Modelos</th><th scope="col">Sirve para</th></tr></thead><tbody>
<tr><th scope="row">Sólo CPU</th><td>llama.cpp · ONNX Runtime</td><td>Qwen3 0.6B (GGUF) · encoders</td><td>Clasificar, enrutar, extraer</td></tr>
<tr><th scope="row">1 GPU de 80 GB (A100)</th><td>vLLM, fp8 o bf16</td><td>Qwen3-30B-A3B · Muse Glimmer 30B</td><td>Agentes completos de varios pasos</td></tr>
<tr><th scope="row">GPU fp8 nativo (H100 / L40S)</th><td>vLLM con fp8 nativo</td><td>Los mismos, sin cambios</td><td>Alto volumen y concurrencia</td></tr></tbody></table></div>
<div class="sovereign"><p class="big">0</p><p>paquetes hacia Internet y hacia proveedores de IA durante una ejecución real completa con modelo local. El servidor tenía salida a Internet: el resultado es comportamiento de la plataforma, no un bloqueo de firewall.</p></div></div></section>
<section class="section" id="control"><div class="wrap"><div class="split split-visual">${sectionHead({ eyebrow: 'Control y operación', title: 'Ninguna acción irreversible sin aprobación.', text: 'Revisión humana desde la consola o el Copilot. Las acciones sensibles esperan aprobación y cada ejecución queda registrada.' })}<div class="gallery2"><figure class="shot">${img('img/media/agents-ejecucion.webp', 'Detalle de una ejecución de agente', 800, 449)}</figure><figure class="shot">${img('img/media/agents-modelos.webp', 'Registro de modelos de Agents Platform', 800, 449)}</figure></div></div>
<ol class="steps steps-5">${[['Simulación completa', 'Recorre el proceso real sin enviar ni escribir nada.'], ['Registros reversibles', 'Escribe notas reversibles; no contacta a nadie.'], ['Envíos redirigidos', 'Envíos reales a contactos internos designados.'], ['Un caso supervisado', 'Un caso real con una persona observando.'], ['Operación', 'Ejecución continua con monitoreo y registro.']].map(([t, d], i) => `<li><span>${i + 1}</span><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol>
${grid([['Aislamiento por espacio', 'Organizaciones, roles y credenciales por referencia.'], ['Auditoría completa', 'Versión, modelo, herramientas, resultados y costo de cada ejecución.'], ['Defensa de entrada', 'Filtro de inyección en correos y documentos.'], ['Destinos validados', 'Llamadas externas validadas contra SSRF.'], ['Detención de emergencia', 'Un control detiene todos los agentes en ejecución.'], ['Operación continua', 'Procesos que duran horas o días, sin duplicados tras reinicios.']], 'feat feat-3')}</div></section>
<section class="section section-soft" id="comparativa"><div class="wrap">${sectionHead({ eyebrow: 'Comparativa', title: 'Cuatro caminos para operar agentes.' })}
<div class="table-wrap"><table class="tbl tbl-cmp"><thead><tr><th scope="col">Criterio</th><th scope="col">Desarrollo propio</th><th scope="col">Orquestador + LLM</th><th scope="col">Nube o proveedor de IA</th><th scope="col">Intellicore Agents Platform</th></tr></thead><tbody>
<tr><th scope="row">Dónde razona el modelo</th><td>Donde se construya</td><td>Según el modelo conectado</td><td>Nube del proveedor</td><td>En su red, o en un proveedor por agente</td></tr>
<tr><th scope="row">Elección de modelo</th><td>La que se programe</td><td>Integración por proveedor</td><td>Modelos del proveedor</td><td>Locales y frontier, por configuración</td></tr>
<tr><th scope="row">Control de acciones</th><td>Por construir</td><td>Tareas humanas por paso</td><td>Los del proveedor</td><td>Aprobación de la llamada exacta y activación gradual</td></tr>
<tr><th scope="row">Canales</th><td>Por construir</td><td>Conectores</td><td>Según el proveedor</td><td>Voz, IVR, WhatsApp, correo y Teams</td></tr>
<tr><th scope="row">Soporte</th><td>Equipo propio</td><td>Proveedor</td><td>Proveedor</td><td>Intellicore, en Chile y en español</td></tr></tbody></table></div>
<p class="note">Información pública de cada alternativa a octubre de 2026.</p></div></section>
<section class="section" id="piloto"><div class="wrap">${sectionHead({ eyebrow: 'Cómo empezar', title: 'Del diagnóstico a la producción.' })}
<ol class="flow"><li><strong>01 · Diagnóstico</strong><p>Selección del proceso, sistemas a conectar y criterios de evaluación, con TI y el área usuaria.</p></li><li class="flow-ds"><strong>02 · Piloto controlado</strong><p>6 a 8 semanas sobre un proceso real, con 2 a 3 agentes y activación gradual.</p></li><li><strong>03 · Producción</strong><p>Dimensionamiento de la infraestructura y extensión a nuevos procesos y canales.</p></li></ol>
<div class="integr"><div><p class="cmp-t">Intellicore aporta</p><ul>${li(['Instalación y configuración de la plataforma', 'Configuración de modelos según datos y procesos', 'Construcción de los agentes con el área usuaria', 'Informe de resultados y dimensionamiento'])}</ul></div><div><p class="cmp-t">TI del cliente aporta</p><ul>${li(['Infraestructura de contenedores', 'GPU de 80 GB o inferencia gestionada por Intellicore', 'Acceso a las APIs del proceso elegido', 'Contraparte técnica y de negocio'])}</ul></div></div>
<div class="narrow">${faq(qa)}</div></div></section>
<section class="section section-soft"><div class="wrap">${sectionHead({ eyebrow: 'Aprender', title: 'Más sobre agentes y modelos locales.' })}${rel(['agentes-ia-en-su-infraestructura', 'modelos-ia-open-weight', 'edge-ai-borde-de-la-red'])}</div></section>
${ctaBand({ title: 'Agende una sesión de diagnóstico.', text: 'Elegimos el proceso, revisamos los sistemas a conectar y acordamos los criterios del piloto.', area: 'agents-platform', primary: 'Agendar sesión', secondary: ['Automatización inteligente', '/soluciones/automatizacion-inteligente/'] })}`;
  return layout({ path, title: p.seoTitle, description: p.metaDesc, body, jsonld: [breadcrumbLd(crumbs), productLd(p, path), faqLd(qa)] });
}
