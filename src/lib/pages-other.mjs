import { site, alliances, team, interestAreas, aiTech } from '../data/site.mjs';
import { solutions } from '../data/solutions.mjs';
import { cases } from '../data/portfolio.mjs';
import { esc, attr, url, icon, btn, pending, sectionHead, breadcrumbs, breadcrumbLd, ctaBand, layout, logo, abs, img } from './html.mjs';
import { clientsBlock } from './pages-solutions.mjs';
import { mockSolution } from './mockups.mjs';

const solName = (slug) => solutions.find((s) => s.slug === slug)?.name || '';

function caseCard(c) {
  const [kv, kl] = c.resultados[0];
  return `<article class="case-card"><a href="${url(`/portafolio/${c.slug}/`)}"><div class="case-photo"><img src="${url(`/assets/img/casos/${c.slug}.webp`)}" alt="" width="1400" height="800" loading="lazy" decoding="async"><div class="case-over"><p class="case-sector">${esc(c.sector)}</p><p class="case-big">${esc(kv)}</p><p class="case-bigl">${esc(kl)}</p></div></div><div class="case-txt">${c.demo ? '<p class="demo-tag">Caso de demostración</p>' : ''}<p class="card-cat">${esc(solName(c.solution))}</p><h3>${esc(c.title)}</h3><p>${esc(c.excerpt)}</p><ul class="case-kpis">${c.resultados.slice(1, 3).map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul><p class="case-meta">${esc(c.client)} · ${c.year}</p><span class="btn btn-link">Leer caso${icon('arrow')}</span></div></a></article>`;
}

export function portfolio() {
  const crumbs = [['Inicio', '/'], ['Portfolio y alianzas', '/portafolio/']];
  const published = cases.filter((c) => c.approved);
  const sectors = [...new Set(published.map((c) => c.sector))];
  const casesHtml = published.length
    ? `<ul class="chips" data-case-filter><li><button type="button" aria-pressed="true" data-sector="">Todos</button></li>${sectors.map((s) => `<li><button type="button" aria-pressed="false" data-sector="${attr(s)}">${esc(s)}</button></li>`).join('')}</ul><div class="cases-grid">${published.map((c) => `<div data-sector="${attr(c.sector)}">${caseCard(c)}</div>`).join('')}</div>${published.some((c) => c.demo) ? pending('Los casos marcados como «Caso de demostración» son ficticios y sirven para mostrar la estructura. Reemplazarlos por casos reales aprobados por cada cliente antes de publicar.') : ''}`
    : `<div class="case-empty"><div><p class="eyebrow">Casos de estudio</p><h3>Estamos documentando nuestros proyectos con cada cliente.</h3><p>Publicaremos sólo casos aprobados por escrito por el cliente, con resultados verificables. Mientras tanto, podemos presentarle referencias en una reunión.</p>${btn('/contacto/?area=otro', 'Solicitar referencias', 'primary')}</div>
<ol class="case-model" aria-label="Estructura de cada caso de estudio">${[['Contexto', 'Organización, sector y punto de partida.'], ['Desafío', 'Problema de negocio o técnico a resolver.'], ['Solución', 'Servicios y plataformas de Intellicore aplicados.'], ['Tecnologías', 'Fabricantes y herramientas utilizados.'], ['Implementación', 'Etapas, plazos y equipo.'], ['Resultados', 'Indicadores validados por el cliente.']].map(([t, d], i) => `<li><span>0${i + 1}</span><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol></div>
${pending('No hay casos documentados ni autorizados. Entregar al menos 3 casos (uno por sector clave) con aprobación del cliente.')}`;
  const body = `<section class="hero hero-page"><div class="wrap">${breadcrumbs(crumbs)}<p class="eyebrow eyebrow-light">Portfolio y alianzas</p><h1>Proyectos, clientes y fabricantes que respaldan cada entrega.</h1><p class="lead">Desde ${site.founded}, más de 600 proyectos para organizaciones de telecomunicaciones, banca, industria, minería y gobierno, con tecnología de los fabricantes líderes.</p>
<div class="hero-actions">${btn('/contacto/', 'Solicitar una reunión', 'light')}${btn('#alianzas', 'Ver alianzas', 'ghost-light')}</div></div></section>
<nav class="subnav" aria-label="En esta página"><div class="wrap"><ul><li><a href="#casos">Casos de estudio</a></li><li><a href="#clientes">Clientes</a></li><li><a href="#alianzas">Alianzas</a></li></ul></div></nav>
<section class="section" id="casos"><div class="wrap">${sectionHead({ eyebrow: 'Proyectos', title: 'Casos de estudio.', text: 'Contexto, desafío, solución, tecnologías, implementación y resultados de cada proyecto.' })}${casesHtml}</div></section>
<section class="section section-soft" id="clientes"><div class="wrap">${sectionHead({ eyebrow: 'Clientes', title: 'Organizaciones que confían en Intellicore.' })}${clientsBlock()}</div></section>
<section class="section" id="alianzas"><div class="wrap">${sectionHead({ eyebrow: 'Alianzas', title: 'Matriz de fabricantes por área.', text: 'Integramos la tecnología de cada fabricante con servicios de diseño, implementación y soporte propios.' })}
<div class="alliance-matrix">${alliances.map((g) => `<div class="alliance-group"><p class="cs-name">${esc(g.area)}</p><ul class="alliance-list">${g.items.map(([k, n, d]) => `<li><img src="${url(`/assets/img/logos/alianzas/${k}.webp`)}" alt="${attr(n)}" width="120" height="48" loading="lazy" decoding="async"><div><strong>${esc(n)}</strong><p>${esc(d)}</p></div></li>`).join('')}</ul>${btn(`/soluciones/${g.solution}/`, `Ver ${solName(g.solution).toLowerCase()}`, 'link')}</div>`).join('')}</div>
${pending('Confirmar con cada fabricante el nivel de partnership vigente antes de mencionarlo. Los logos se muestran sin nivel.')}
<div class="ai-tech"><p class="cs-name">Modelos de IA integrados en nuestras plataformas</p><ul class="logo-grid logo-grid-sm">${aiTech.map(([k, n]) => logo('alianzas', k, n)).join('')}</ul><p class="note">Tecnologías que DevSense y Agents Platform utilizan. No constituyen una alianza comercial.</p></div>
<div class="benefits-band">${sectionHead({ title: 'Qué gana su organización con estas alianzas.' })}<ul class="benefits"><li><strong>Un solo responsable</strong><p>Varias marcas integradas y soportadas por un mismo equipo.</p></li><li><strong>La marca adecuada</strong><p>Recomendamos la tecnología según su necesidad, no según un catálogo único.</p></li><li><strong>Soporte local</strong><p>Implementación y soporte en español, con hardware con garantía local.</p></li></ul></div></div></section>
${ctaBand({ title: '¿Es fabricante o socio tecnológico?', text: 'Conversemos sobre cómo trabajar juntos.', area: 'alianza', primary: 'Proponer una alianza', secondary: ['Solicitar una reunión', '/contacto/'] })}`;
  return layout({ path: '/portafolio/', title: 'Portfolio, clientes y alianzas tecnológicas | Intellicore', description: 'Clientes de telecomunicaciones, banca, minería y gobierno, y alianzas con Stellar Cyber, Versa Networks, UiPath, Red Hat, Dell, Cisco y otros fabricantes.', body, jsonld: [breadcrumbLd(crumbs)] });
}

export function casePage(c) {
  const path = `/portafolio/${c.slug}/`;
  const crumbs = [['Inicio', '/'], ['Portfolio y alianzas', '/portafolio/'], [c.title, path]];
  const more = cases.filter((x) => x.slug !== c.slug && x.approved);
  const body = `<section class="hero hero-page"><div class="wrap hero-grid">
<div>${breadcrumbs(crumbs)}${c.demo ? '<p class="demo-tag demo-tag-light">Caso de demostración · ficticio</p>' : ''}<p class="eyebrow eyebrow-light">${esc(c.sector)} · ${esc(solName(c.solution))}</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.excerpt)}</p>
<dl class="case-facts"><div><dt>Cliente</dt><dd>${esc(c.client)}</dd></div><div><dt>Duración</dt><dd>${esc(c.duration)}</dd></div><div><dt>Año</dt><dd>${c.year}</dd></div></dl></div>
<div class="hero-visual">${mockSolution(c.solution)}</div></div></section>
<section class="kpi-band"><div class="wrap"><ul class="kpis">${c.resultados.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul></div></section>
<section class="section"><div class="wrap case-body">
<aside class="case-aside"><p class="cs-name">Tecnologías</p><ul class="tick">${c.tecnologias.map((t) => `<li>${icon('check')}${esc(t)}</li>`).join('')}</ul>${btn(`/soluciones/${c.solution}/`, `Ver ${solName(c.solution).toLowerCase()}`, 'link')}</aside>
<div class="prose">
<h2>Contexto</h2><p>${esc(c.contexto)}</p><h2>Desafío</h2><p>${esc(c.desafio)}</p><h2>Solución</h2><p>${esc(c.solucion)}</p>
<h2>Implementación</h2><ol class="timeline">${c.implementacion.map((t, i) => `<li><span>Etapa ${i + 1}</span><p>${esc(t)}</p></li>`).join('')}</ol>
<h2>Resultados</h2><ul>${c.resultados.map(([v, l]) => `<li><strong>${esc(v)}</strong> ${esc(l)}</li>`).join('')}</ul>
${c.quote ? `<blockquote><p>«${esc(c.quote.text)}»</p><footer>${esc(c.quote.author)}</footer></blockquote>` : ''}
${c.demo ? pending('Caso ficticio creado para demostrar la estructura editorial. No describe un cliente ni resultados reales.') : ''}
</div></div></section>
${more.length ? `<section class="section section-soft"><div class="wrap">${sectionHead({ eyebrow: 'Más casos', title: 'Otros proyectos.' })}<div class="cases-grid">${more.slice(0, 2).map(caseCard).join('')}</div></div></section>` : ''}
${ctaBand({ title: '¿Un desafío similar?', text: 'Conversemos sobre su operación.', area: c.solution, primary: 'Agendar un diagnóstico' })}`;
  return layout({ path, title: `${c.title.slice(0, 54)} | Intellicore`, description: c.excerpt, body, jsonld: [breadcrumbLd(crumbs)], noindex: !!c.demo });
}

export function teamPage() {
  const crumbs = [['Inicio', '/'], ['Equipo', '/equipo/']];
  const initials = (n) => n.split(' ').filter((w) => /^[A-ZÁÉÍÓÚ]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
  let k = 0;
  const card = (p) => {
    const pic = p.demo ? `<img src="${url(`/assets/img/equipo/ejemplo-${++k}.webp`)}" alt="Fotografía de referencia para el perfil de ${attr(p.name)}" width="800" height="600" loading="lazy" decoding="async">` : p.photo ? img(p.photo, p.name, 360, 360) : `<div class="avatar" aria-hidden="true">${esc(initials(p.name))}</div>`;
    return `<article class="person${p.demo ? ' person-demo' : ' person-lead'}"><div class="person-pic">${pic}${p.demo ? '<span class="demo-tag">Perfil de ejemplo</span>' : ''}</div><div class="person-txt"><p class="card-cat">${esc(p.area || '')}${p.office ? ` · ${esc(p.office)}` : ''}</p><h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p>${p.company ? `<p class="org">${esc(p.company)}</p>` : ''}${p.bio ? `<p>${esc(p.bio)}</p>` : ''}${p.linkedin ? `<a class="btn btn-link" href="${p.linkedin}" target="_blank" rel="noopener">${icon('linkedin')}LinkedIn<span class="sr-only"> (abre en una pestaña nueva)</span></a>` : ''}${pending(p.pending)}</div></article>`;
  };
  const lead = team.filter((p) => !p.demo); const demo = team.filter((p) => p.demo);
  const offices = { Chile: ['santiago', 'Santiago: casa matriz y centro de operaciones'], Colombia: ['bogota', 'Bogotá: proyectos y soporte para Colombia'], 'Perú': ['lima', 'Lima: soluciones de red y preventa para Perú'] };
  const body = `<section class="hero hero-page"><div class="wrap hero-grid"><div>${breadcrumbs(crumbs)}<p class="eyebrow eyebrow-light">Equipo</p><h1>Especialistas por área, con un mismo estándar de trabajo.</h1><p class="lead">Más de 50 colaboradores en Chile, Colombia y Perú, organizados por área de solución y con soporte 7x24x365 en monitorización.</p></div>
<div class="hero-team">${demo.slice(0, 4).map((p, i) => `<img src="${url(`/assets/img/equipo/ejemplo-${i + 1}.webp`)}" alt="" width="800" height="600">`).join('')}</div></div></section>
<section class="section"><div class="wrap">${sectionHead({ eyebrow: 'Liderazgo', title: 'Quienes lideran Intellicore.' })}<div class="people people-lead">${lead.map(card).join('')}</div>
${sectionHead({ title: 'Líderes por área.' })}<div class="people">${demo.map(card).join('')}</div>
${pending('Los perfiles marcados como «Perfil de ejemplo» son ficticios y muestran el formato final (imagen, área, cargo y reseña). Las fotografías son de banco de imágenes (Pexels) y no corresponden a colaboradores. Reemplazarlos por personas reales con su fotografía y autorización.')}</div></section>
<section class="section section-soft"><div class="wrap">${sectionHead({ eyebrow: 'Cómo nos organizamos', title: 'Un equipo por área de solución.' })}
<ul class="sol-rows sol-rows-static sol-rows-ic">${solutions.map((s) => `<li><a href="${url(`/soluciones/${s.slug}/`)}"><span class="sol-ic">${icon(s.icon)}</span><span class="sol-txt"><strong>${esc(s.name)}</strong><span>${esc(s.short)}</span></span><span class="sol-go">${icon('arrow')}</span></a></li>`).join('')}</ul></div></section>
<section class="section"><div class="wrap">${sectionHead({ eyebrow: 'Presencia', title: 'Tres oficinas, un mismo estándar.' })}
<ul class="offices offices-img">${site.offices.map((o) => { const [slug, cap] = offices[o.country]; return `<li><figure class="office-pic"><img src="${url(`/assets/img/oficinas/${slug}.webp`)}" alt="Vista de ${attr(o.city)}" width="960" height="540" loading="lazy" decoding="async"><figcaption>${esc(cap)}</figcaption></figure><div class="office-txt"><p class="cs-name">${esc(o.country)} · ${esc(o.role)}</p><h3>${esc(o.city)}</h3><p>${icon('pin')}${esc(o.address)}</p>${o.phone ? `<p>${icon('phone')}<a href="tel:${o.phoneHref}">${esc(o.phone)}</a></p>` : ''}<p>${icon('mail')}<a href="mailto:${o.email}">${esc(o.email)}</a></p>${pending(o.pending)}</div></li>`; }).join('')}</ul>
<p class="note">Fotografías de cada ciudad: Pexels. Se pueden reemplazar por fotografías de las oficinas.</p></div></section>
${ctaBand({ title: 'Hablemos con el especialista adecuado.', text: 'Cuéntenos qué necesita y lo ponemos en contacto con el área correspondiente.' })}`;
  return layout({ path: '/equipo/', title: 'Equipo y oficinas en Chile, Colombia y Perú | Intellicore', description: 'El equipo de Intellicore: más de 50 colaboradores especialistas en automatización, ciberseguridad, infraestructura e ingeniería digital, en Santiago, Bogotá y Lima.', body, jsonld: [breadcrumbLd(crumbs)] });
}

export function contactPage() {
  const crumbs = [['Inicio', '/'], ['Contacto', '/contacto/']];
  const opts = interestAreas.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const body = `<section class="hero hero-page hero-compact"><div class="wrap">${breadcrumbs(crumbs)}<p class="eyebrow eyebrow-light">Contacto</p><h1>Solicite una reunión con un especialista.</h1><p class="lead">Cuéntenos su desafío. Le proponemos un diagnóstico de 30 minutos con el área que corresponde.</p></div></section>
<section class="section"><div class="wrap contact-grid">
<div class="form-card">
<form id="contact-form" class="form" action="${url('/api/contacto.php')}" method="post" novalidate data-endpoint="${url('/api/contacto.php')}">
<div class="form-row"><div class="field"><label for="f-nombre">Nombre y apellido <span aria-hidden="true">*</span></label><input id="f-nombre" name="nombre" autocomplete="name" required maxlength="100"><p class="err" id="e-nombre"></p></div>
<div class="field"><label for="f-empresa">Empresa <span aria-hidden="true">*</span></label><input id="f-empresa" name="empresa" autocomplete="organization" required maxlength="120"><p class="err" id="e-empresa"></p></div></div>
<div class="form-row"><div class="field"><label for="f-email">Correo corporativo <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="160" aria-describedby="h-email"><p class="hint" id="h-email">Use el correo de su empresa para una respuesta más rápida.</p><p class="err" id="e-email"></p></div>
<div class="field"><label for="f-cargo">Cargo <span aria-hidden="true">*</span></label><input id="f-cargo" name="cargo" autocomplete="organization-title" required maxlength="100"><p class="err" id="e-cargo"></p></div></div>
<div class="form-row"><div class="field"><label for="f-area">Área de interés <span aria-hidden="true">*</span></label><select id="f-area" name="area" required><option value="">Seleccione…</option>${opts}</select><p class="err" id="e-area"></p></div>
<div class="field"><label for="f-telefono">Teléfono <span class="opt">(opcional)</span></label><input id="f-telefono" name="telefono" type="tel" autocomplete="tel" maxlength="30"><p class="err" id="e-telefono"></p></div></div>
<div class="field"><label for="f-mensaje">Mensaje <span aria-hidden="true">*</span></label><textarea id="f-mensaje" name="mensaje" rows="5" required minlength="10" maxlength="3000" placeholder="¿Qué necesita resolver? Sistemas involucrados, plazos, tamaño del equipo…"></textarea><p class="err" id="e-mensaje"></p></div>
<div class="hp" aria-hidden="true"><label for="f-website">No completar</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
<input type="hidden" name="token" value="">
<input type="hidden" name="origen" value="">
<div class="field check"><input id="f-consent" name="consentimiento" type="checkbox" value="si" required><label for="f-consent">Acepto que Intellicore trate estos datos para responder a mi solicitud, según la <a href="${url('/privacidad/')}">política de privacidad</a>. <span aria-hidden="true">*</span></label><p class="err" id="e-consentimiento"></p></div>
<div class="cf-turnstile" data-turnstile hidden></div>
<div class="form-foot"><button class="btn btn-primary" type="submit"><span class="btn-label">Enviar solicitud</span><span class="spinner" aria-hidden="true"></span></button><p class="req">* Campos obligatorios</p></div>
<div class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
</form></div>
<aside class="contact-side">
<div class="offer"><p class="cs-name">Qué puede solicitar</p><ul class="tick"><li>${icon('check')}Diagnóstico de 30 minutos por área</li><li>${icon('check')}Piloto de DevSense con hasta diez requerimientos</li><li>${icon('check')}Sesión de diagnóstico de Agents Platform</li><li>${icon('check')}Cotización de hardware o servicios</li></ul></div>
<div class="offer"><p class="cs-name">Escríbanos directamente</p><p>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></p></div>
<ul class="offices offices-compact">${site.offices.map((o) => `<li><p class="cs-name">${esc(o.city)}, ${esc(o.country)}</p><p>${esc(o.address)}</p>${o.phone ? `<p><a href="tel:${o.phoneHref}">${esc(o.phone)}</a></p>` : ''}<p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(o.address)}" target="_blank" rel="noopener">Ver en el mapa<span class="sr-only"> (abre en una pestaña nueva)</span></a></p>${pending(o.pending, true)}</li>`).join('')}</ul>
</aside></div></section>`;
  return layout({ path: '/contacto/', title: 'Contacto: solicite una reunión con un especialista | Intellicore', description: 'Solicite un diagnóstico de 30 minutos en automatización, ciberseguridad, infraestructura TI o ingeniería digital, o un piloto de DevSense o Agents Platform.', body, jsonld: [breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'ContactPage', url: abs('/contacto/'), about: { '@id': `${site.baseUrl}/#org` } }] });
}

export function thanksPage() {
  const body = `<section class="hero hero-page hero-compact"><div class="wrap narrow"><p class="eyebrow eyebrow-light">Solicitud recibida</p><h1>Gracias. Recibimos su solicitud.</h1><p class="lead">Un especialista de Intellicore la revisará y le responderá por correo electrónico.</p></div></section>
<section class="section"><div class="wrap narrow">${pending('Confirmar el plazo de respuesta que Intellicore puede comprometer (por ejemplo, un día hábil) para indicarlo aquí.')}
<p>Mientras tanto, puede conocer más sobre nuestras soluciones.</p><div class="cta-actions">${btn('/soluciones/', 'Explorar soluciones')}${btn('/contenido/', 'Leer contenido', 'link')}</div></div></section>`;
  return layout({ path: '/contacto/gracias/', title: 'Gracias por su solicitud | Intellicore', description: 'Su solicitud fue recibida.', body, noindex: true });
}

export function privacyPage() {
  const crumbs = [['Inicio', '/'], ['Política de privacidad', '/privacidad/']];
  const body = `<section class="hero hero-page hero-compact"><div class="wrap narrow">${breadcrumbs(crumbs)}<h1>Política de privacidad</h1><p class="lead">Cómo tratamos los datos personales que recibimos a través de este sitio.</p></div></section>
<section class="section"><div class="wrap narrow prose">
${pending('Texto base para revisión del área legal de Intellicore. Debe ajustarse a la Ley 19.628 y a la Ley 21.719 (exigible desde el 15/10/2027, según la auditoría). Confirmar responsable, RUT y domicilio legal.')}
<h2>1. Responsable del tratamiento</h2><p>${esc(site.legalNames.join(' e '))} (en adelante, «Intellicore»), con domicilio en ${esc(site.offices[0].address)}, Chile. Contacto: <a href="mailto:${site.email}">${site.email}</a>.</p>
<h2>2. Datos que recopilamos</h2><ul><li>Datos que usted entrega en el formulario de contacto: nombre, empresa, correo, cargo, teléfono (opcional), área de interés y mensaje.</li><li>Datos técnicos mínimos para la seguridad del sitio: dirección IP y fecha de envío, usados para prevenir abuso y spam.</li></ul><p>Este sitio no utiliza cookies de publicidad. Si se incorporan herramientas de analítica, se solicitará su consentimiento antes de activarlas.</p>
<h2>3. Finalidad</h2><p>Responder su solicitud, coordinar reuniones y enviar información comercial relacionada con lo que usted consultó. No vendemos ni cedemos sus datos a terceros.</p>
<h2>4. Base de licitud</h2><p>Su consentimiento, otorgado al enviar el formulario, y el interés en responder a una solicitud que usted inició.</p>
<h2>5. Conservación</h2><p>Conservamos los datos mientras sean necesarios para atender su solicitud y la relación comercial que resulte de ella, y luego los eliminamos o anonimizamos.</p>
<h2>6. Encargados</h2><p>Proveedores de hospedaje y de correo electrónico que procesan los datos por cuenta de Intellicore, con obligaciones de confidencialidad y seguridad.</p>
<h2>7. Sus derechos</h2><p>Puede solicitar acceso, rectificación, supresión, oposición, portabilidad y bloqueo de sus datos, y retirar su consentimiento, escribiendo a <a href="mailto:${site.email}">${site.email}</a>. Responderemos dentro de los plazos legales.</p>
<h2>8. Seguridad</h2><p>El sitio usa conexión cifrada (HTTPS), validación de datos en el servidor y medidas contra envíos automatizados.</p>
<h2>9. Cambios</h2><p>Publicaremos en esta página cualquier cambio a esta política, con su fecha de actualización.</p>
<p class="note">Última actualización: borrador del 17 de diciembre de 2026.</p>
</div></section>`;
  return layout({ path: '/privacidad/', title: 'Política de privacidad | Intellicore', description: 'Política de privacidad y tratamiento de datos personales de Intellicore.', body, jsonld: [breadcrumbLd(crumbs)] });
}

export function notFound() {
  const body = `<section class="hero hero-page hero-compact"><div class="wrap narrow"><p class="eyebrow eyebrow-light">Error 404</p><h1>No encontramos esta página.</h1><p class="lead">Es posible que la dirección haya cambiado con el nuevo sitio.</p><div class="hero-actions">${btn('/', 'Ir al inicio', 'light')}${btn('/soluciones/', 'Ver soluciones', 'ghost-light')}</div></div></section>`;
  return layout({ path: '/404.html', title: 'Página no encontrada | Intellicore', description: 'La página solicitada no existe.', body, noindex: true });
}
