import { site, alliances, clientSectors, aiTech } from '../data/site.mjs';
import { solutions, products } from '../data/solutions.mjs';
import { articles } from '../data/articles.mjs';
import { esc, attr, url, icon, btn, img, pending, sectionHead, breadcrumbs, breadcrumbLd, ctaBand, faq, faqLd, logo, networkArt, layout, orgLd, abs } from './html.mjs';
import { articleCard } from './pages-content.mjs';
import { heroStage } from './hero-stage.mjs';
import { mockSolution, miniVisual, prCard, approvalCard } from './mockups.mjs';

const byArea = (names) => alliances.filter((a) => names.includes(a.area));

export function statsStrip(dark = false) {
  return `<section class="stats${dark ? ' stats-dark' : ''}" aria-label="Intellicore en cifras"><div class="wrap"><dl class="stats-grid">${site.stats.map((s) => `<div><dt>${esc(s.label)}${pending(s.pending, true)}</dt><dd class="v">${esc(s.value)}</dd><dd class="n">${esc(s.note)}</dd></div>`).join('')}</dl></div></section>`;
}

function solutionRows() {
  return `<ol class="sol-rows">${solutions.map((s) => `<li><a href="${url(`/soluciones/${s.slug}/`)}"><span class="sol-num">${s.num}</span><span class="sol-ic">${icon(s.icon)}</span><span class="sol-txt"><strong>${esc(s.name)}</strong><span>${esc(s.short)}</span></span><span class="sol-go">${icon('arrow')}</span></a></li>`).join('')}</ol>`;
}

export function productPanels() {
  const d = products.devsense; const a = products['agents-platform'];
  return `<div class="prod-panels">
<article class="prod prod-devsense"><p class="prod-tag">${icon('spark')}${esc(d.tag)}</p><h3>${esc(d.name)}</h3><p class="prod-line">${esc(d.tagline)}</p><p>${esc(d.short)}</p>
<ul class="prod-points"><li>${icon('check')}Sandbox privado y QA full stack con evidencia</li><li>${icon('check')}Entrega en PR/MR de GitHub o GitLab; la integración la decide su equipo</li><li>${icon('check')}Piloto con hasta diez requerimientos</li></ul>
<div class="prod-actions">${btn('/soluciones/devsense/', 'Conocer DevSense', 'light')}<a class="btn btn-ghost-light" href="${d.external}" target="_blank" rel="noopener">devsense.ai${icon('external')}<span class="sr-only"> (abre en una pestaña nueva)</span></a></div></article>
<article class="prod prod-agents"><p class="prod-tag">${icon('agents')}${esc(a.tag)}</p><h3>${esc(a.name)}</h3><p class="prod-line">${esc(a.tagline)}</p><p>${esc(a.short)}</p>
<ul class="prod-points"><li>${icon('check')}Modelos locales en CPU o GPU propia, o frontier por agente</li><li>${icon('check')}Aprobación humana de la llamada exacta</li><li>${icon('check')}Piloto de 6 a 8 semanas con 2 a 3 agentes</li></ul>
<div class="prod-actions">${btn('/soluciones/agents-platform/', 'Conocer Agents Platform', 'light')}${btn('/contacto/?area=agents-platform', 'Agendar diagnóstico', 'ghost-light')}</div></article>
</div>`;
}

function clientsBlock() {
  return `<div class="clients">${clientSectors.map((s) => `<div class="client-sector"><p class="cs-name">${esc(s.name)}</p><ul class="logo-grid">${s.items.map(([k, n]) => logo('clientes', k, n)).join('')}</ul></div>`).join('')}</div>${pending('Logos tomados de la presentación institucional y del sitio actual. Confirmar la autorización de uso de cada marca antes de publicar.')}`;
}

// Miniaturas de los cuadros de servicio (trazos sobre un degradado definido en el CSS)
const serviceThumbs = {
  'automatizacion-inteligente': '<path class="l" d="M27 34h16M69 34h16M56 21V13M56 47v8"/><rect class="g" x="11" y="26" width="16" height="16" rx="5"/><rect class="s" x="43" y="21" width="26" height="26" rx="8"/><path class="k" d="m50.5 34 4 4 7.5-8"/><rect class="g" x="85" y="26" width="16" height="16" rx="5"/><circle class="s" cx="56" cy="10.5" r="3"/><circle class="s" cx="56" cy="57.5" r="3"/>',
  ciberseguridad: '<circle class="r" cx="56" cy="34" r="21"/><circle class="r" cx="56" cy="34" r="30"/><path class="s" d="M56 17.5 70 22v10.5c0 9-6 15-14 18.5-8-3.5-14-9.5-14-18.5V22z"/><path class="k" d="m50 34 4.5 4.5 8-9"/><circle class="g" cx="28" cy="22" r="3"/><circle class="g" cx="84" cy="46" r="3"/>',
  'infraestructura-ti': '<rect class="s" x="30" y="13" width="52" height="12" rx="4"/><rect class="g" x="30" y="28" width="52" height="12" rx="4"/><rect class="s" x="30" y="43" width="52" height="12" rx="4"/><path class="k" d="M37 19h12M37 49h12"/><path class="l" d="M37 34h12"/><circle class="d" cx="75" cy="19" r="2"/><circle class="d" cx="75" cy="34" r="2"/><circle class="d" cx="75" cy="49" r="2"/>',
  'ingenieria-digital': '<rect class="g" x="22" y="12" width="68" height="44" rx="7"/><path class="l" d="M22 22h68"/><circle class="s" cx="29" cy="17" r="1.6"/><circle class="s" cx="35" cy="17" r="1.6"/><path class="w" d="m44 32-7 7 7 7M68 32l7 7-7 7M59 30l-6 18"/>',
};

// Soluciones de la portada: cuatro cuadros a la izquierda y, a la derecha, el texto y la ilustración del que está activo.
// En pantallas angostas cada texto se abre debajo de su cuadro.
export function serviceExplorer() {
  return `<div class="sx" data-sx>${solutions.map((s, i) => `<h3 class="sx-row"><button type="button" aria-expanded="${i === 0}" aria-controls="sx-${s.slug}"><svg class="sx-thumb" viewBox="0 0 112 68" aria-hidden="true">${serviceThumbs[s.slug] || ''}</svg><span class="sx-name"><span class="sx-n">${s.num}</span>${esc(s.name)}</span>${icon('chevron')}</button></h3>
<div class="sx-panel${i === 0 ? ' on' : ''}" id="sx-${s.slug}"><div class="sx-txt"><p class="sx-k">${esc(s.name)}</p><p class="sx-t">${esc(s.h1)}</p><p>${esc(s.lead)}</p><a class="btn btn-link" href="${url(`/soluciones/${s.slug}/`)}">Ver solución${icon('arrow')}<span class="sr-only">: ${esc(s.name)}</span></a></div><div class="sx-art">${mockSolution(s.slug)}</div></div>`).join('\n')}</div>`;
}

/** Franja de clientes en movimiento continuo hacia la derecha. La segunda lista es la copia que cierra el bucle. */
function trustStrip() {
  const names = Object.fromEntries(clientSectors.flatMap((g) => g.items));
  // Orden pensado para alternar sectores y formas; los clientes que se agreguen a los datos aparecen al final.
  const order = ['entel', 'banco-ripley', 'codelco', 'claro', 'carabineros', 'cencosud', 'enaex', 'wom', 'bolsa-santiago', 'gtd', 'chilecompra', 'pdi', 'skberge', 'etb', 'paygroup', 'armada', 'skc', 'subdere'];
  const keys = [...order.filter((k) => names[k]), ...Object.keys(names).filter((k) => !order.includes(k))];
  const list = (copy) => `<ul${copy ? ' aria-hidden="true"' : ' aria-label="Clientes de Intellicore"'}>${keys.map((k) => `<li><img src="${url(`/assets/img/logos/clientes/${k}.webp`)}" alt="${copy ? '' : attr(names[k])}" width="120" height="44" decoding="async"></li>`).join('')}</ul>`;
  return `<div class="trust"><div class="trust-view"><div class="trust-track">${list(false)}${list(true)}</div></div></div>`;
}

const modelChips = (models) => `<ul class="ds-models" aria-label="Modelos integrados">${models.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`;

/** Plataformas de la portada: DevSense (pantalla sobre degradado, texto a la derecha) y Agents Platform (espejado, con un teléfono). */
export function platformCards() {
  const d = products.devsense; const a = products['agents-platform'];
  const stages = [['Entorno preparado', 'ok'], ['Desarrollo', 'ok'], ['Correcciones', 'ok'], ['Validación en curso', 'run']];
  const agents = [['Asistente de escritura', 'Publicado', 'ok'], ['Asistente de voz', 'Por aprobar', 'warn'], ['Fuentes privadas', 'Publicado', 'ok'], ['Accesos', 'En pausa', '']];
  return `<article class="ds"><figure class="ds-stage"><div class="ds-screen">${img('img/media/devsense.webp', 'Panel de uso de pipelines de DevSense', 1440, 936)}</div>
<div class="ds-win" aria-hidden="true"><p class="ds-wt">${icon('infinity')}DevSense</p><ul>${stages.map(([t, c]) => `<li class="${c}"><span>${c === 'ok' ? icon('check') : ''}</span>${esc(t)}</li>`).join('')}</ul><p class="ds-in"><span>Portal de clientes</span><i>${icon('arrow')}</i></p></div>
<figcaption>Interfaz ilustrativa · datos de ejemplo</figcaption></figure>
<div class="ds-copy"><h3>${esc(d.name)}</h3><p class="ds-line">AI Software Factory. No Babysitting as a Service.</p>
<p class="ds-text">DevSense resuelve de principio a fin la preparación del entorno, el desarrollo, las correcciones y la validación, hasta cumplir el requerimiento aprobado. Su equipo define la intención y aprueba la entrega.</p>
${modelChips(['Anthropic', 'OpenAI', 'Gemini'])}${btn('/soluciones/devsense/', 'Conocer DevSense', 'link')}</div></article>
<article class="ds ds-rev"><figure class="ds-stage"><div class="ds-phone" aria-hidden="true"><div class="ds-scr"><p class="ds-status"><span>9:41</span><i></i><span>5G</span></p>
<p class="ds-top"><i>${icon('menu')}</i><b>Agentes${icon('chevron')}</b><i>${icon('search')}</i></p>
<div class="ds-list"><p class="ds-tabs"><b>Todos</b><span>Publicados</span><span class="dot">Pendientes</span></p><p class="ds-h">Operación</p>
<ul>${agents.map(([n, st, c]) => `<li>${icon('agents')}<span>${esc(n)}</span><em class="${c}">${esc(st)}</em></li>`).join('')}</ul></div></div></div>
<figcaption>Interfaz ilustrativa · datos de ejemplo</figcaption></figure>
<div class="ds-copy"><h3>${esc(a.name)}</h3><p class="ds-line">${esc(a.tagline.replace(/^Agentes de IA dentro/, 'Agentes de IA que operan dentro'))}</p>
<p class="ds-text">Modelos locales en CPU o GPU propia, modelos frontier por agente y aprobación humana sobre cada acción sensible. Una plataforma de agentes basada en skills, independiente del modelo que los ejecuta.</p>
${modelChips(['Qwen3', 'Mistral', 'Muse Glimmer', 'Claude', 'GPT', 'Gemini', 'Grok'])}${btn('/soluciones/agents-platform/', 'Conocer Agents Platform', 'link')}</div></article>`;
}

export function productShowcase(which) {
  const d = products.devsense; const a = products['agents-platform'];
  if (which === 'devsense') return `<div class="show-row"><div class="show-copy"><p class="prod-tag">${icon('spark')}${esc(d.tag)}</p><h2>${esc(d.name)}</h2><p class="prod-line">${esc(d.tagline)}</p><p>${esc(d.short)}</p>
<ul class="prod-points"><li>${icon('check')}Sandbox privado y QA full stack con evidencia</li><li>${icon('check')}Entrega en PR/MR de GitHub o GitLab; la integración la decide su equipo</li><li>${icon('check')}Piloto con hasta diez requerimientos</li></ul>
<div class="prod-actions">${btn('/soluciones/devsense/', 'Conocer DevSense', 'primary')}<a class="btn btn-ghost" href="${d.external}" target="_blank" rel="noopener">devsense.ai${icon('external')}<span class="sr-only"> (abre en una pestaña nueva)</span></a></div></div>
<div class="show-visual stack"><figure class="shot">${img('img/media/devsense-960.webp', 'Panel de uso de pipelines de DevSense', 960, 624)}</figure>${prCard()}</div></div>`;
  return `<div class="show-row rev"><div class="show-copy"><p class="prod-tag alt">${icon('agents')}${esc(a.tag)}</p><h2>${esc(a.name)}</h2><p class="prod-line">${esc(a.tagline)}</p><p>${esc(a.short)}</p>
<ul class="prod-points"><li>${icon('check')}Modelos locales en CPU o GPU propia, o frontier por agente</li><li>${icon('check')}Aprobación humana de la llamada exacta</li><li>${icon('check')}Piloto de 6 a 8 semanas con 2 a 3 agentes</li></ul>
<div class="prod-actions">${btn('/soluciones/agents-platform/', 'Conocer Agents Platform', 'primary')}${btn('/contacto/?area=agents-platform', 'Agendar diagnóstico', 'ghost')}</div></div>
<div class="show-visual stack"><figure class="shot">${img('img/media/agents-catalogo.webp', 'Catálogo de agentes de Intellicore Agents Platform', 800, 449)}</figure>${approvalCard()}</div></div>`;
}

export function home() {
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const allianceLogos = alliances.flatMap((g) => g.items).slice(0, 12);
  const body = `
<section class="hero hero-home"><div class="hero-top"><div class="wrap">
<div class="hero-copy"><p class="eyebrow">Ingeniería tecnológica desde ${site.founded}</p>
<h1><span>La continuidad de tu negocio</span> <span>comienza con una tecnología</span> <span>que nunca se detiene</span></h1>
<p class="lead">Integramos seguridad, automatización y gestión inteligente para optimizar el rendimiento de tu empresa.</p>
<div class="hero-actions">${btn('/contacto/', 'Solicitar una reunión', 'light')}${btn('/soluciones/', 'Explorar soluciones', 'ghost-light')}</div></div>
<div class="hero-visual">${heroStage()}</div>
</div></div><div class="wrap">${trustStrip()}</div></section>
<section class="section section-soft"><div class="wrap">
<header class="sh sh-sol"><p class="eyebrow">Soluciones</p><h2>Cuatro áreas, <em>un solo responsable técnico</em></h2><p class="lead"><span>Diseñamos, implementamos y operamos la tecnología de punta a punta,</span> <span>para que su equipo no tenga que coordinar a cinco proveedores.</span></p>${btn('/soluciones/', 'Ver todas las soluciones', 'link')}</header>
${serviceExplorer()}
</div></section>
<section class="section section-platforms"><div class="wrap">
<header class="sh sh-plat"><p class="eyebrow">Plataformas propias</p><h2><span>Tecnología desarrollada</span> <span>por Intellicore</span></h2><p class="lead"><span>Dos plataformas para desarrollar software y operar agentes de IA</span> <span>con control humano sobre lo que importa.</span></p></header>
${platformCards()}
</div></section>
<section class="section"><div class="wrap why">
<div class="why-intro">${sectionHead({ eyebrow: 'Por qué Intellicore', title: 'Experiencia en operaciones que no admiten pausas.' })}
<p>Desde ${site.founded} trabajamos para organizaciones de sectores regulados y de operación continua, con un método formal y especialistas por área.</p>${btn('/portafolio/', 'Ver casos y alianzas', 'link')}</div>
<ol class="why-list">
<li><strong>Método formal en cinco etapas</strong><span>Iniciación, planificación, ejecución, control y cierre, con altos estándares de seguridad y gestión de procesos.</span></li>
<li><strong>Fabricantes líderes, un integrador</strong><span>Stellar Cyber, Versa Networks, UiPath, Red Hat, Dell y otras marcas, combinadas según su necesidad.</span></li>
<li><strong>Tecnología propia</strong><span>DevSense e Intellicore Agents Platform, desarrolladas y soportadas en Chile, en español.</span></li>
<li><strong>Presencia regional</strong><span>Oficinas en Santiago, Bogotá y Lima.</span></li>
</ol></div></section>
<section class="section section-soft"><div class="wrap">
${sectionHead({ eyebrow: 'Clientes', title: 'Organizaciones que exigen continuidad trabajan con nosotros.', text: 'Telecomunicaciones, banca, industria y minería, gobierno y defensa.' })}
${clientsBlock()}
</div></section>
<section class="section"><div class="wrap">
<div class="sh-row">${sectionHead({ eyebrow: 'Alianzas', title: 'Trabajamos con los fabricantes líderes de cada área.' })}${btn('/portafolio/#alianzas', 'Ver matriz de alianzas', 'link')}</div>
<ul class="logo-grid logo-grid-dense">${allianceLogos.map(([k, n]) => logo('alianzas', k, n)).join('')}</ul>
</div></section>
<section class="section section-soft"><div class="wrap">
<div class="sh-row">${sectionHead({ eyebrow: 'Contenido', title: 'Conocimiento para decidir mejor sobre tecnología.' })}${btn('/contenido/', 'Ver todo el contenido', 'link')}</div>
<div class="cards-3">${latest.map(articleCard).join('')}</div>
</div></section>
${ctaBand({ title: 'Cuéntenos qué necesita su operación.', text: 'Un especialista revisará su caso y le propondrá un diagnóstico de 30 minutos, sin costo.', secondary: ['Explorar soluciones', '/soluciones/'] })}`;
  return layout({
    path: '/', title: 'Intellicore | Integración de TI y ciberseguridad en Chile',
    description: 'Automatización, ciberseguridad, infraestructura TI e ingeniería digital para empresas en Chile, Colombia y Perú. Plataformas propias DevSense y Agents Platform.',
    body, jsonld: [orgLd(), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Intellicore', url: site.baseUrl + '/', inLanguage: 'es-CL' }],
  });
}

export function solutionsIndex() {
  const crumbs = [['Inicio', '/'], ['Soluciones', '/soluciones/']];
  const generalFaq = [
    ['¿En qué países opera Intellicore?', 'Intellicore es una empresa chilena con oficinas en Santiago (Chile), Bogotá (Colombia) y Lima (Perú).'],
    ['¿Pueden hacerse cargo de un proyecto completo?', 'Sí. Combinamos las cuatro áreas y las plataformas propias para diseñar, implementar y operar una solución con un solo responsable técnico.'],
    ['¿Cómo empieza un proyecto?', 'Con un diagnóstico de 30 minutos con un especialista del área. Luego proponemos alcance, plazos y modelo de trabajo.'],
  ];
  const body = `
<section class="hero hero-page"><div class="wrap">${breadcrumbs(crumbs)}
<p class="eyebrow">Soluciones</p><h1>Tecnología que resuelve problemas de negocio, no sólo de TI.</h1>
<p class="lead">Cuatro áreas de solución y dos plataformas propias. Cada una parte de un problema concreto de su operación y termina en un resultado que se puede medir.</p>
<div class="hero-actions">${btn('/contacto/', 'Contactar a un especialista', 'primary')}${btn('#plataformas', 'Ver plataformas propias', 'ghost')}</div></div></section>
<section class="section"><div class="wrap"><div class="area-list">${solutions.map((s) => `
<article class="area"><div class="area-head"><span class="sol-num">${s.num}</span>${icon(s.icon)}<h2><a href="${url(`/soluciones/${s.slug}/`)}">${esc(s.name)}</a></h2></div>
<p class="area-h">${esc(s.h1)}</p><p>${esc(s.short)}</p>${miniVisual(s.slug)}
<ul class="tick">${s.services.slice(0, 4).map((x) => `<li>${icon('check')}${esc(x[0])}</li>`).join('')}</ul>
${btn(`/soluciones/${s.slug}/`, `Ver ${s.name.toLowerCase()}`, 'link')}</article>`).join('')}</div></div></section>
<section class="section section-soft show-light" id="plataformas"><div class="wrap">${productShowcase('devsense')}</div></section>
<section class="section show-light" id="agents-platform"><div class="wrap">${productShowcase('agents')}</div></section>
<section class="section section-soft"><div class="wrap split">${sectionHead({ eyebrow: 'Cómo trabajamos', title: 'Un ciclo de vida formal en cada proyecto.' })}
<ol class="steps">${[['Iniciación', 'Conocimiento del cliente y sus necesidades.'], ['Planificación', 'Tiempos y recursos requeridos.'], ['Ejecución', 'En la forma y los tiempos establecidos.'], ['Control', 'Monitoreo y seguimiento de cada actividad.'], ['Cierre', 'Entrega y paso a mantención.']].map(([t, d], i) => `<li><span>${i + 1}</span><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="section"><div class="wrap narrow">${sectionHead({ eyebrow: 'Preguntas frecuentes', title: 'Lo que suelen preguntarnos.' })}${faq(generalFaq)}</div></section>
${ctaBand({ title: '¿No sabe por qué área empezar?', text: 'Cuéntenos el problema. Nosotros armamos el equipo adecuado.' })}`;
  return layout({
    path: '/soluciones/', title: 'Soluciones de TI para empresas en Chile | Intellicore',
    description: 'Automatización inteligente, ciberseguridad, infraestructura TI e ingeniería digital, más las plataformas DevSense e Intellicore Agents Platform.',
    body, jsonld: [breadcrumbLd(crumbs), faqLd(generalFaq)],
  });
}

export function solutionPage(s) {
  const path = `/soluciones/${s.slug}/`;
  const crumbs = [['Inicio', '/'], ['Soluciones', '/soluciones/'], [s.name, path]];
  const groups = byArea(s.allianceArea);
  const rel = s.articles.map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean);
  const prods = s.products.map((k) => products[k]);
  const body = `
<section class="hero hero-page"><div class="wrap hero-grid">
<div>${breadcrumbs(crumbs)}<p class="eyebrow">${esc(s.eyebrow)}</p><h1>${esc(s.h1)}</h1><p class="lead">${esc(s.lead)}</p>
<div class="hero-actions">${btn(`/contacto/?area=${s.slug}`, 'Agendar un diagnóstico', 'primary')}${btn('#servicios', 'Ver servicios', 'ghost')}</div></div>
<div class="hero-visual">${mockSolution(s.slug)}</div></div></section>
<nav class="subnav" aria-label="En esta página"><div class="wrap"><ul><li><a href="#desafios">Desafíos</a></li><li><a href="#servicios">Servicios</a></li><li><a href="#beneficios">Beneficios</a></li><li><a href="#aplicaciones">Aplicaciones</a></li>${groups.length ? '<li><a href="#alianzas">Alianzas</a></li>' : ''}<li><a href="#preguntas">Preguntas</a></li></ul></div></nav>
<section class="section" id="desafios"><div class="wrap">${sectionHead({ eyebrow: 'Desafíos de negocio', title: 'Lo que suele frenar a las organizaciones.' })}
<ol class="problems">${s.problems.map(([t, d], i) => `<li><span class="p-num">0${i + 1}</span><strong>${esc(t)}</strong><p>${esc(d)}</p></li>`).join('')}</ol></div></section>
<section class="section section-soft" id="servicios"><div class="wrap split">${sectionHead({ eyebrow: 'Servicios', title: 'Qué hacemos en esta área.', text: 'Servicios que se combinan según el punto de partida de su organización.' })}
<ul class="services">${s.services.map(([t, d, p]) => `<li>${icon('check')}<div><h3>${esc(t)}</h3><p>${esc(d)}</p>${pending(p)}</div></li>`).join('')}</ul></div>${s.pending ? `<div class="wrap">${pending(s.pending)}</div>` : ''}</section>
<section class="section" id="beneficios"><div class="wrap">${sectionHead({ eyebrow: 'Beneficios', title: 'El valor para su operación.' })}
<ul class="benefits">${s.benefits.map(([t, d]) => `<li><strong>${esc(t)}</strong><p>${esc(d)}</p></li>`).join('')}</ul></div></section>
<section class="section section-soft" id="aplicaciones"><div class="wrap">${sectionHead({ eyebrow: 'Aplicaciones prácticas', title: 'Dónde se aplica.', text: 'Escenarios típicos de uso. Son ilustrativos y no describen proyectos de clientes específicos.' })}
<div class="apps">${s.applications.map(([t, d]) => `<div class="app"><p class="app-t">${esc(t)}</p><p>${esc(d)}</p></div>`).join('')}</div>
<p class="more">${btn('/portafolio/#casos', 'Ver casos de estudio', 'link')}</p></div></section>
${prods.length ? `<section class="section section-dark"><div class="wrap split">${sectionHead({ eyebrow: 'Plataforma relacionada', title: prods[0].name, text: prods[0].short })}<div class="rel-prod"><p class="prod-line">${esc(prods[0].tagline)}</p>${btn(`/soluciones/${prods[0].slug}/`, `Conocer ${prods[0].name}`, 'light')}</div></div></section>` : ''}
${groups.length ? `<section class="section" id="alianzas"><div class="wrap">${sectionHead({ eyebrow: 'Alianzas', title: 'Tecnología de fabricantes líderes.' })}
${groups.map((g) => `<div class="alliance-group"><p class="cs-name">${esc(g.area)}</p><ul class="alliance-list">${g.items.map(([k, n, d]) => `<li><img src="${url(`/assets/img/logos/alianzas/${k}.webp`)}" alt="${attr(n)}" width="120" height="48" loading="lazy" decoding="async"><div><strong>${esc(n)}</strong><p>${esc(d)}</p></div></li>`).join('')}</ul></div>`).join('')}</div></section>` : ''}
<section class="section section-soft" id="preguntas"><div class="wrap narrow">${sectionHead({ eyebrow: 'Preguntas frecuentes', title: 'Preguntas sobre ' + s.name.toLowerCase() + '.' })}${faq(s.faq)}</div></section>
${rel.length ? `<section class="section"><div class="wrap">${sectionHead({ eyebrow: 'Contenido relacionado', title: 'Para profundizar.' })}<div class="cards-3">${rel.map(articleCard).join('')}</div></div></section>` : ''}
${ctaBand({ title: s.ctaTitle, text: s.ctaText, area: s.slug, primary: 'Agendar un diagnóstico', secondary: ['Ver otras soluciones', '/soluciones/'] })}`;
  const service = { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.metaDesc, provider: { '@id': `${site.baseUrl}/#org` }, areaServed: ['CL', 'CO', 'PE'], url: abs(path), hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.services.map(([t, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t, description: d } })) } };
  return layout({ path, title: s.seoTitle, description: s.metaDesc, body, jsonld: [breadcrumbLd(crumbs), service, faqLd(s.faq)] });
}

export { aiTech, clientsBlock };
