import { existsSync } from 'node:fs';
import { site, categories } from '../data/site.mjs';
import { solutions, products } from '../data/solutions.mjs';
import { articles, articlesDraft } from '../data/articles.mjs';
import { featured, featuredArticles, featuredStack } from './featured.mjs';
import { esc, attr, url, icon, btn, img, pending, sectionHead, breadcrumbs, breadcrumbLd, closingPanel, layout, abs } from './html.mjs';

export const catName = (slug) => categories.find((c) => c.slug === slug)?.name || slug;
const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
export const fmtDate = (d) => { const [y, m, day] = d.split('-').map(Number); return `${day} ${months[m - 1]} ${y}`; };
const plain = (body) => body.map(([t, v]) => (Array.isArray(v) ? v.join(' ') : v)).join(' ');
export const readTime = (a) => Math.max(2, Math.round(plain(a.body).split(/\s+/).length / 200));
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Portada SVG generada por artículo (sin fotos de stock): red de nodos con semilla por slug.
export function coverSvg(a) {
  let seed = [...a.slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pts = Array.from({ length: 16 }, () => [Math.round(40 + rnd() * 720), Math.round(30 + rnd() * 390)]);
  const lines = [];
  pts.forEach((p, i) => { const near = pts.map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1])]).filter(([j]) => j !== i).sort((x, y) => x[1] - y[1]).slice(0, 2); near.forEach(([j]) => { if (i < j) lines.push(`<line x1="${p[0]}" y1="${p[1]}" x2="${pts[j][0]}" y2="${pts[j][1]}"/>`); }); });
  const hue = { 'inteligencia-artificial': '#5AAEDE', automatizacion: '#8FC3EA', ciberseguridad: '#7FA7E0', 'cloud-e-infraestructura': '#5886C5', 'ingenieria-de-software': '#9FD0F0', 'transformacion-digital': '#6FB7E6', 'tecnologia-empresarial': '#A8BFDF', 'noticias-y-tendencias': '#5AAEDE' }[a.categories[0]] || '#5AAEDE';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12264A"/><stop offset="1" stop-color="#1E3660"/></linearGradient><radialGradient id="r" cx=".75" cy=".3" r=".6"><stop offset="0" stop-color="${hue}" stop-opacity=".28"/><stop offset="1" stop-color="${hue}" stop-opacity="0"/></radialGradient></defs><rect width="800" height="450" fill="url(#g)"/><rect width="800" height="450" fill="url(#r)"/><g stroke="${hue}" stroke-opacity=".35" stroke-width="1.2">${lines.join('')}</g><g fill="${hue}">${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 5 === 0 ? 5 : 2.6}" fill-opacity="${i % 5 === 0 ? 1 : 0.7}"/>`).join('')}</g></svg>`;
}

export function articleCard(a) {
  return `<article class="card"><a class="card-link" href="${url(`/contenido/${a.slug}/`)}"><img src="${url(`/assets/img/contenido/${a.slug}.svg`)}" alt="" width="800" height="450" loading="lazy" decoding="async"><div class="card-body"><p class="card-cat">${esc(catName(a.categories[0]))}</p><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><p class="card-meta"><time datetime="${a.date}">${fmtDate(a.date)}</time> · ${readTime(a)} min</p></div></a></article>`;
}

const indexTitle = 'Contenido sobre IA, ciberseguridad, cloud y software | Intellicore';
const catTitle = (c) => `${c.name}: artículos y guías | Intellicore`;

function chips(active) {
  const all = `<li><a href="${url('/contenido/')}"${!active ? ' aria-current="page"' : ''} data-cat="" data-title="${attr(indexTitle)}">Todo</a></li>`;
  return `<ul class="chips chips-cat">${all}${categories.map((c) => `<li><a href="${url(`/contenido/categoria/${c.slug}/`)}"${active === c.slug ? ' aria-current="page"' : ''} data-cat="${c.slug}" data-title="${attr(catTitle(c))}">${esc(c.name)}</a></li>`).join('')}</ul>`;
}

// Portada de Contenido: 'lado' = título a la izquierda y artículos en destaque a la derecha (prueba del 30/12);
// 'centrada' = título centrado y los artículos en destaque debajo de las categorías, como estaba antes.
const CONTENT_TOP = 'lado';
const SIDE = CONTENT_TOP === 'lado';

// Franja superior de «Todo» y de las categorías. Las dos versiones del texto ocupan el mismo espacio:
// así la altura no cambia y el paso de una a otra es un fundido (ver «Contenido: cambio de categoría» en main.js).
function band(crumbs, category) {
  const layer = (on, key, inner, lead = '') => { const t = on ? ['<h1 class="hb-h">', '</h1>'] : ['<p class="hb-h" role="heading" aria-level="1">', '</p>']; return `<div class="hb-t${on ? ' on' : ''}" data-hb="${key}">${t[0]}${inner}${t[1]}${lead}</div>`; };
  return `<section class="hero hero-page hero-band${SIDE ? ' hero-side' : ''}"><div class="wrap">${breadcrumbs(crumbs)}<div class="hb">${layer(!category, 'todo', '<span>Perspectivas para un</span> <span>futuro tecnológico</span>', '<p class="lead">Conocimiento, tendencias y análisis sobre inteligencia artificial, automatización, ciberseguridad e infraestructura para impulsar la evolución de los negocios.</p>')}${layer(!!category, 'cat', category ? esc(category.name) : '')}</div>${SIDE ? featuredStack(fmtDate, !!category) : ''}</div></section>`;
}

// Todas las páginas del listado llevan los mismos artículos; los que no son de la categoría quedan ocultos.
// Formato de lista: imagen cuadrada, título, categoría y fecha. Fotos en src/assets/img/articulos-lista/<slug>.webp (520 × 520).
const listPhoto = (a) => (existsSync(new URL(`../assets/img/articulos-lista/${a.slug}.webp`, import.meta.url)) ? img(`img/articulos-lista/${a.slug}.webp`, '', 520, 520) : `<img src="${url(`/assets/img/contenido/${a.slug}.svg`)}" alt="" width="520" height="520" loading="lazy" decoding="async">`);
const articleRow = (a, cat = a.categories[0]) => `<a class="al-row" href="${url(`/contenido/${a.slug}/`)}"><span class="al-pic">${listPhoto(a)}</span><div class="al-txt"><h3>${esc(a.title)}</h3><div class="al-meta"><span>${esc(catName(cat))}</span> <time datetime="${a.date}">${fmtDate(a.date)}</time></div></div></a>`;

// «Todo»: un bloque por categoría con BLOCK_SIZE artículos. Un artículo puede tener varias categorías: se eligen primero
// los que no están en el bloque vecino (ni abren «En destaque», para el primer bloque), luego los que aún no aparecen en otro
// bloque, los de categoría principal y los más nuevos.
const BLOCK_SIZE = 2;
function categoryBlocks(sorted) {
  const cats = categories.map((c) => ({ ...c, all: sorted.filter((a) => a.categories.includes(c.slug)), pick: [] })).filter((c) => c.all.length);
  const used = (a) => cats.filter((c) => c.pick.includes(a)).length;
  [...cats].sort((x, y) => x.all.length - y.all.length).forEach((c) => {
    const i = cats.indexOf(c), near = (a) => (i === 0 && a.slug === featured[0]) || [cats[i - 1], cats[i + 1]].some((n) => n?.pick.includes(a));
    const rank = (a) => [+near(a), used(a), +(a.categories[0] !== c.slug), sorted.indexOf(a)];
    c.pick = [...c.all].sort((a, b) => { const p = rank(a), q = rank(b), k = p.findIndex((v, n) => v !== q[n]); return k < 0 ? 0 : p[k] - q[k]; }).slice(0, BLOCK_SIZE).sort((a, b) => sorted.indexOf(a) - sorted.indexOf(b));
  });
  return cats.map((c) => `<section class="al"><h2>${esc(c.name)}</h2><a class="al-more" href="${url(`/contenido/categoria/${c.slug}/`)}" data-go-cat="${c.slug}" aria-label="Ver más de ${attr(c.name)}">Ver más</a><div class="al-list">${c.pick.map((a) => `<div>${articleRow(a, c.slug)}</div>`).join('')}</div></section>`).join('\n');
}

function listing(active) {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="content-tools"><label class="search-inline"><span class="sr-only">Buscar artículos</span>${icon('search')}<input type="search" placeholder="Buscar artículos" data-article-search></label>${chips(active)}</div>
${SIDE ? '' : featuredArticles(fmtDate, !!active)}
${articlesDraft ? pending('Artículos heredados del prototipo: revisar contenido, autoría y fechas antes de publicar.') : ''}
<div class="ag" data-ag${active ? ' hidden' : ''}>
${categoryBlocks(sorted)}
</div>
<div class="al" data-al${active ? '' : ' hidden'}><h2 data-al-title>${esc(active ? catName(active) : 'Resultados')}</h2>
<div class="al-list" data-article-list>${sorted.map((a) => `<div data-cats="${a.categories.join(' ')}" data-text="${attr((a.title + ' ' + a.excerpt).toLowerCase())}"${active && !a.categories.includes(active) ? ' hidden' : ''}>${articleRow(a)}</div>`).join('')}</div></div>
<p class="empty" data-empty hidden>No encontramos artículos con ese criterio. <a href="${url('/contenido/')}">Ver todo el contenido</a>.</p><p class="sr-only" role="status" data-cat-status></p>`;
}

const contentCta = () => closingPanel({ title: '¿Tiene un desafío tecnológico?', text: 'Converse con nuestros especialistas.' });

export function contentIndex() {
  const crumbs = [['Inicio', '/'], ['Contenido', '/contenido/']];
  const body = `${band(crumbs)}
<section class="section section-list"><div class="wrap">${listing(null)}</div></section>
${contentCta()}`;
  return layout({ path: '/contenido/', title: indexTitle, description: 'Artículos sobre inteligencia artificial, automatización, ciberseguridad, cloud e infraestructura, ingeniería de software y transformación digital.', body, jsonld: [breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'Blog', name: 'Contenido Intellicore', url: abs('/contenido/'), inLanguage: 'es-CL' }] });
}

export function categoryPage(c) {
  const path = `/contenido/categoria/${c.slug}/`;
  const crumbs = [['Inicio', '/'], ['Contenido', '/contenido/'], [c.name, path]];
  const list = articles.filter((a) => a.categories.includes(c.slug));
  const body = `${band(crumbs, c)}
<section class="section section-list"><div class="wrap">${list.length ? listing(c.slug) : `${chips(c.slug)}<p class="empty">Aún no hay artículos en esta categoría. <a href="${url('/contenido/')}">Ver todo el contenido</a>.</p>`}</div></section>
${contentCta()}`;
  return layout({ path, title: catTitle(c), description: `Artículos de Intellicore sobre ${c.name.toLowerCase()} para empresas.`, body, jsonld: [breadcrumbLd(crumbs)], noindex: list.length === 0 });
}

function renderBody(body) {
  const toc = [];
  const html = body.map(([t, v]) => {
    if (t === 'h2') { const id = slugify(v); toc.push([id, v]); return `<h2 id="${id}">${esc(v)}</h2>`; }
    if (t === 'h3') return `<h3>${esc(v)}</h3>`;
    if (t === 'p') return `<p>${esc(v)}</p>`;
    if (t === 'ul') return `<ul>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (t === 'ol') return `<ol>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
    if (t === 'quote') return `<blockquote><p>${esc(v)}</p></blockquote>`;
    if (t === 'callout') return `<aside class="callout"><p>${esc(v)}</p></aside>`;
    return '';
  }).join('');
  return { html, toc };
}

export function articlePage(a) {
  const path = `/contenido/${a.slug}/`;
  const cat = a.categories[0];
  const crumbs = [['Inicio', '/'], ['Contenido', '/contenido/'], [catName(cat), `/contenido/categoria/${cat}/`], [a.title, path]];
  const { html, toc } = renderBody(a.body);
  const related = articles.filter((x) => x.slug !== a.slug).map((x) => [x, x.categories.filter((c) => a.categories.includes(c)).length + (x.solution === a.solution ? 1 : 0)]).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1] || y[0].date.localeCompare(x[0].date)).slice(0, 3).map(([x]) => x);
  const sol = solutions.find((s) => s.slug === a.solution) || products[a.solution];
  const solHref = sol ? `/soluciones/${sol.slug}/` : '/soluciones/';
  const shareUrl = encodeURIComponent(abs(path)); const shareT = encodeURIComponent(a.title);
  const body = `<article class="post">
<header class="post-hero"><div class="wrap narrow">${breadcrumbs(crumbs)}
<ul class="post-cats">${a.categories.map((c) => `<li><a href="${url(`/contenido/categoria/${c}/`)}">${esc(catName(c))}</a></li>`).join('')}</ul>
<h1>${esc(a.title)}</h1><p class="lead">${esc(a.excerpt)}</p>
<p class="post-meta"><span>${esc(a.author)}</span> · <time datetime="${a.date}">${fmtDate(a.date)}</time> · ${readTime(a)} min de lectura</p>
${articlesDraft ? pending('Borrador heredado del prototipo: revisar contenido, autor y fecha.') : ''}</div></header>
<div class="wrap narrow"><img class="post-cover" src="${url(`/assets/img/contenido/${a.slug}.svg`)}" alt="" width="800" height="450"></div>
<div class="wrap post-grid">
<aside class="post-aside">${toc.length > 1 ? `<nav class="toc" aria-label="Índice del artículo"><p>En este artículo</p><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>` : ''}
<div class="share"><p>Compartir</p><ul>
<li><a href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener" aria-label="Compartir en LinkedIn">${icon('linkedin')}</a></li>
<li><a href="https://twitter.com/intent/tweet?url=${shareUrl}&amp;text=${shareT}" target="_blank" rel="noopener" aria-label="Compartir en X"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-5.8-5.5 5.8H2.6l7-7.9L2.2 3.5h6.2l4.3 5.3 5.1-5.3zm-1 15.3h1.7L7.3 5.1H5.5l11.3 13.7z"/></svg></a></li>
<li><a href="mailto:?subject=${shareT}&amp;body=${shareUrl}" aria-label="Compartir por correo">${icon('mail')}</a></li>
<li><button type="button" class="copy-link" data-copy="${abs(path)}" aria-label="Copiar enlace">${icon('link')}</button></li></ul></div></aside>
<div class="prose">${html}
<aside class="post-cta"><p class="eyebrow">${sol ? esc(sol.name) : 'Intellicore'}</p><p class="post-cta-t">¿Quiere aplicar esto en su organización?</p><p>Converse con un especialista y revisemos su caso.</p><div class="cta-actions">${btn(`/contacto/?area=${a.solution || 'otro'}`, 'Hablar con un especialista', 'light')}${btn(solHref, sol ? `Ver ${sol.name}` : 'Ver soluciones', 'link')}</div></aside>
</div></div>
</article>
${related.length ? `<section class="section section-soft"><div class="wrap">${sectionHead({ eyebrow: 'Artículos relacionados', title: 'Siga leyendo.' })}<div class="cards-3">${related.map(articleCard).join('')}</div></div></section>` : ''}`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.excerpt, datePublished: a.date, dateModified: a.date, inLanguage: 'es-CL', author: { '@type': 'Organization', name: a.author }, publisher: { '@id': `${site.baseUrl}/#org` }, image: abs(`/assets/img/contenido/${a.slug}.svg`), mainEntityOfPage: abs(path), articleSection: catName(cat), keywords: a.categories.map(catName).join(', ') };
  const short = a.title.split(':')[0];
  const title = (a.title + ' | Intellicore').length <= 70 ? `${a.title} | Intellicore` : short.length + 14 <= 70 ? `${short} | Intellicore` : a.title.slice(0, 70);
  return layout({ path, title, description: a.excerpt, body, ogType: 'article', jsonld: [breadcrumbLd(crumbs), ld] });
}
