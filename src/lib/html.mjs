import { site, nav } from '../data/site.mjs';
import { sprite as iconSprite } from './icons.mjs';
import { solutions, products } from '../data/solutions.mjs';

export const cfg = { mode: 'prod', showPending: false, version: '' };
let current = '/';

export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const attr = esc;

// Convierte una ruta del sitio ("/soluciones/") en el enlace correcto según el modo de build.
export function url(target) {
  if (/^(https?:|mailto:|tel:|#)/.test(target)) return target;
  const [p, hash = ''] = target.split('#');
  const [pathOnly, query = ''] = p.split('?');
  const suffix = (query ? `?${query}` : '') + (hash ? `#${hash}` : '');
  if (cfg.mode !== 'preview') return pathOnly + suffix;
  const from = current.split('/').filter(Boolean);
  if (from.length && /\.[a-z0-9]+$/i.test(from[from.length - 1])) from.pop();
  const isFile = /\.[a-z0-9]+$/i.test(pathOnly);
  const to = pathOnly.split('/').filter(Boolean);
  let i = 0;
  while (i < from.length && i < to.length && from[i] === to[i]) i++;
  const rel = [...Array(from.length - i).fill('..'), ...to.slice(i)].join('/');
  const out = isFile ? rel : (rel ? `${rel}/` : '') + 'index.html';
  return out + suffix;
}
export const asset = (p) => url(`/assets/${p}${cfg.version && /\.(css|js)$/.test(p) ? `?v=${cfg.version}` : ''}`);
export const abs = (p) => site.baseUrl + p;

export const icon = (name, cls = 'ic') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="${cfg.mode === 'preview' ? '' : asset('icons.svg')}#i-${name}"></use></svg>`;

export function pending(text, inline = false) {
  if (!cfg.showPending || !text) return '';
  return inline
    ? `<span class="pend" title="${attr(text)}">${icon('alert')}<span class="sr-only">Pendiente de validación: ${esc(text)}</span></span>`
    : `<p class="pend-note">${icon('alert')}<span><strong>Pendiente de validación.</strong> ${esc(text)}</span></p>`;
}

export function img(src, alt, w, h, { cls = '', lazy = true, sizes = '' } = {}) {
  return `<img src="${asset(src)}" alt="${attr(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}${sizes ? ` sizes="${sizes}"` : ''}>`;
}

export const btn = (href, label, kind = 'primary', extra = '') => `<a class="btn btn-${kind}" href="${url(href)}"${extra}>${esc(label)}${kind === 'link' ? icon('arrow') : ''}</a>`;

export function sectionHead({ eyebrow, title, text, align = 'left', id }) {
  return `<header class="sh sh-${align}">${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<h2${id ? ` id="${id}"` : ''}>${esc(title)}</h2>${text ? `<p class="lead">${esc(text)}</p>` : ''}</header>`;
}

export function breadcrumbs(items) {
  const list = items.map((it, i) => i === items.length - 1
    ? `<li aria-current="page">${esc(it[0])}</li>`
    : `<li><a href="${url(it[1])}">${esc(it[0])}</a></li>`).join('');
  return `<nav class="crumbs" aria-label="Ruta de navegación"><ol>${list}</ol></nav>`;
}
export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: abs(it[1]) })),
  };
}

export function ctaBand({ title, text, area, primary = 'Solicitar una reunión', secondary }) {
  const href = area ? `/contacto/?area=${area}` : '/contacto/';
  return `<section class="cta-band"><div class="wrap cta-inner"><div><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}</div><div class="cta-actions">${btn(href, primary, 'light')}${secondary ? btn(secondary[1], secondary[0], 'ghost-light') : ''}</div></div></section>`;
}

// v5: cierre de la página inicial, un panel sobre el mismo fondo del pie.
export function closingPanel({ title, text, label = 'Solicitar una reunión' }) {
  return `<section class="fin"><div class="wrap"><div class="fin-box"><h2>${esc(title)}</h2><p>${esc(text)}</p><a class="btn btn-ghost-light" href="${url('/contacto/')}">${esc(label)}${icon('arrow')}</a></div></div></section>`;
}

export function faq(items) {
  return `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}${icon('chevron')}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
}
export function faqLd(items) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

export function logo(dir, slug, name) {
  return `<li class="logo"><img src="${asset(`img/logos/${dir}/${slug}.webp`)}" alt="${attr(name)}" loading="lazy" decoding="async" width="160" height="64"></li>`;
}

export function networkArt(cls = 'net') {
  // Gráfico de red decorativo (nodos y conexiones). Animación sutil sólo si el usuario no pidió reducir movimiento.
  const nodes = [[60, 70], [170, 40], [280, 95], [390, 50], [500, 110], [110, 180], [230, 205], [350, 175], [470, 230], [60, 290], [190, 310], [320, 290], [440, 330], [540, 300]];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 6], [2, 7], [3, 7], [4, 8], [5, 6], [6, 7], [7, 8], [5, 9], [6, 10], [7, 11], [8, 12], [9, 10], [10, 11], [11, 12], [12, 13], [8, 13]];
  const l = links.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"/>`).join('');
  const n = nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${[2, 6, 7, 11].includes(i) ? 5 : 3}"${[2, 6, 7, 11].includes(i) ? ' class="hub"' : ''}/>`).join('');
  return `<svg class="${cls}" viewBox="0 0 600 360" aria-hidden="true" focusable="false"><g class="links">${l}</g><g class="nodes">${n}</g><circle class="pulse" cx="230" cy="205" r="5"/><circle class="pulse p2" cx="350" cy="175" r="5"/></svg>`;
}

function megaMenu() {
  const sol = solutions.map((s) => `<li><a href="${url(`/soluciones/${s.slug}/`)}">${icon(s.icon)}<span><strong>${esc(s.name)}</strong><small>${esc(s.short)}</small></span></a></li>`).join('');
  const prod = Object.values(products).map((p) => `<li><a href="${url(`/soluciones/${p.slug}/`)}">${icon(p.slug === 'devsense' ? 'spark' : 'agents')}<span><strong>${esc(p.name)}</strong><small>${esc(p.tag)}</small></span></a></li>`).join('');
  return `<div class="mega" id="mega-soluciones"><div class="mega-inner"><div><p class="mega-title">Áreas de solución</p><ul class="mega-list">${sol}</ul></div><div class="mega-side"><p class="mega-title">Plataformas propias</p><ul class="mega-list">${prod}</ul><a class="btn btn-link" href="${url('/soluciones/')}">Ver todas las soluciones${icon('arrow')}</a></div></div></div>`;
}

function header() {
  const items = nav.map((n) => {
    const active = n.href === '/' ? current === '/' : current.startsWith(n.href);
    const a = active ? ' aria-current="page"' : '';
    if (n.mega) {
      return `<li class="has-mega"><a href="${url(n.href)}"${a}>${esc(n.label)}</a><button class="mega-toggle" type="button" aria-expanded="false" aria-controls="mega-soluciones"><span class="sr-only">Abrir submenú de soluciones</span>${icon('chevron')}</button>${megaMenu()}</li>`;
    }
    return `<li><a href="${url(n.href)}"${a}>${esc(n.label)}</a></li>`;
  }).join('');
  return `<a class="skip" href="#main">Saltar al contenido</a>
<header class="site-header"><div class="hdr">
<a class="brand" href="${url('/')}" aria-label="Intellicore, ir al inicio"><img src="${asset('img/brand/logo.svg')}" alt="Intellicore" width="148" height="25"></a>
<button class="icon-btn sq menu-btn" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Abrir menú">${icon('menu', 'ic i-open')}${icon('close', 'ic i-close')}</button>
<nav class="main-nav" id="main-nav" aria-label="Principal"><ul>${items}</ul>
<div class="nav-mobile-cta">${btn('/contacto/', 'Contáctenos')}</div></nav>
<div class="hdr-actions">
${btn('/contacto/', 'Contáctenos', 'primary', ' data-hdr-cta')}
</div></div></header>
<dialog class="search" id="search" aria-label="Buscar en el sitio"><form method="dialog" class="search-box" role="search"><label for="q" class="sr-only">Buscar</label>${icon('search')}<input id="q" type="search" placeholder="Buscar soluciones, productos o artículos" autocomplete="off"><button class="icon-btn" value="close" aria-label="Cerrar búsqueda">${icon('close')}</button></form><ul class="search-results" id="search-results" aria-live="polite"></ul><p class="search-hint">Escriba al menos 2 letras. <kbd>Esc</kbd> para cerrar.</p></dialog>`;
}

function footer() {
  const sol = solutions.map((s) => `<li><a href="${url(`/soluciones/${s.slug}/`)}">${esc(s.name)}</a></li>`).join('');
  const prod = Object.values(products).map((p) => `<li><a href="${url(`/soluciones/${p.slug}/`)}">${esc(p.name)}</a></li>`).join('');
  const offices = site.offices.map((o) => `<li><strong>${esc(o.city)}, ${esc(o.country)}</strong><span>${esc(o.address)}</span>${o.phone ? `<a href="tel:${o.phoneHref}">${esc(o.phone)}</a>` : ''}<a href="mailto:${o.email}">${esc(o.email)}</a></li>`).join('');
  // En teléfonos el título es un botón que abre su lista (main.js y «Celular» en main.css); en pantallas anchas, texto.
  const sec = (id, title, list, cls = '') => `<div class="ft-sec${cls}"><p class="ft-title"><span>${title}</span><button type="button" aria-expanded="false" aria-controls="ft-${id}">${title}${icon('chevron')}</button></p>${list.replace('<ul', `<ul id="ft-${id}"`)}</div>`;
  const year = new Date().getFullYear();
  return `<footer class="site-footer"><div class="wrap">
<div class="ft-grid">
<div class="ft-brand"><img src="${asset('img/brand/logo-light.svg')}" alt="Intellicore" width="160" height="27" loading="lazy"><p>Empresa chilena de ingeniería tecnológica desde ${site.founded}. Automatización, ciberseguridad, infraestructura e ingeniería digital para organizaciones que no pueden detenerse.</p>
<a class="ft-social" href="${site.linkedin}" rel="noopener" target="_blank">${icon('linkedin')}<span>LinkedIn</span><span class="sr-only"> (abre en una pestaña nueva)</span></a>${pending(site.linkedinPending ? 'Confirmar la URL de la página de empresa en LinkedIn.' : '', true)}</div>
<div>${sec('soluciones', 'Soluciones', `<ul>${sol}</ul>`)}${sec('plataformas', 'Plataformas', `<ul>${prod}</ul>`)}</div>
<div>${sec('empresa', 'Empresa', `<ul><li><a href="${url('/portafolio/')}">Portfolio y alianzas</a></li><li><a href="${url('/equipo/')}">Equipo</a></li><li><a href="${url('/contenido/')}">Contenido</a></li><li><a href="${url('/contacto/')}">Contacto</a></li><li><a href="${url('/privacidad/')}">Política de privacidad</a></li></ul>`)}</div>
<div>${sec('oficinas', 'Oficinas', `<ul class="ft-offices">${offices}</ul>`, ' ft-ofi')}</div>
</div>
<div class="ft-bottom"><p>© ${year} Intellicore. ${site.legalNames.join(' · ')}.</p><p><a href="${url('/privacidad/')}">Privacidad</a> · <a href="${url('/sitemap.xml')}">Mapa del sitio</a></p></div>
</div></footer>
<a class="to-top" href="#main" aria-label="Volver arriba">${icon('arrow')}</a>`;
}

export function orgLd() {
  return {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site.baseUrl}/#org`,
    name: 'Intellicore', legalName: site.legalNames[0], url: site.baseUrl + '/', logo: abs('/assets/img/brand/favicon-512.png'),
    foundingDate: String(site.founded), email: site.email,
    address: site.offices.map((o) => ({ '@type': 'PostalAddress', streetAddress: o.address, addressCountry: { Chile: 'CL', Colombia: 'CO', 'Perú': 'PE' }[o.country] })),
    sameAs: [site.linkedin],
  };
}

export function layout({ path, title, description, body, jsonld = [], ogType = 'website', ogImage = '/assets/img/og/default.png', noindex = false, bodyClass = '' }) {
  current = path;
  const canonical = abs(path);
  const ld = [...jsonld].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('');
  const html = `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${attr(description)}">
${noindex || cfg.noindexAll ? '<meta name="robots" content="noindex, follow">' : ''}
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Intellicore">
<meta property="og:locale" content="es_CL">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${asset('img/brand/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${asset('img/brand/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${asset('img/brand/favicon-180.png')}">
<link rel="preload" href="${asset('fonts/montserrat-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/main.css')}">
<script src="${asset('js/main.js')}" defer></script>
${ld}
</head>
<body class="${bodyClass}" data-root="${cfg.mode === 'preview' ? url('/').replace(/index\.html$/, '') : '/'}" data-mode="${cfg.mode}">${cfg.mode === 'preview' ? iconSprite().replace('<svg ', '<svg aria-hidden="true" class="sr-only" ') : ''}
${header()}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>`;
  return html.replace(/\n{2,}/g, '\n');
}

export function setCurrent(p) { current = p; }
