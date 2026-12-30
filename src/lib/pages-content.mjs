import { existsSync } from 'node:fs';
import { site, categories } from '../data/site.mjs';
import { solutions, products } from '../data/solutions.mjs';
import { articles, articlesDraft } from '../data/articles.mjs';
import { featuredArticles, featuredStack } from './featured.mjs';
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
  const hue = { 'inteligencia-artificial': '#5AAEDE', automatizacion: '#8FC3EA', ciberseguridad: '#7FA7E0', 'cloud-e-infraestructura': '#5886C5', 'ingenieria-de-software': '#9FD0F0', 'tecnologia-y-transformacion-digital': '#6FB7E6', 'noticias-y-tendencias': '#5AAEDE' }[a.categories[0]] || '#5AAEDE';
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
  return `<section class="hero hero-page hero-band${SIDE ? ' hero-side' : ''}"><div class="wrap">${breadcrumbs(crumbs)}<div class="hb">${layer(!category, 'todo', '<span>Perspectivas</span> <span>para un futuro</span> <span>tecnológico</span>', '<p class="lead">Conocimiento, tendencias y análisis sobre inteligencia artificial, automatización, ciberseguridad e infraestructura para impulsar la evolución de los negocios.</p>')}${layer(!!category, 'cat', category ? esc(category.name) : '')}</div>${SIDE ? featuredStack(!!category) : ''}</div></section>`;
}

// Todas las páginas del listado llevan los mismos artículos; los que no son de la categoría quedan ocultos.
// Formato: cuadrícula de cuatro por fila; imagen cuadrada y, debajo, título, categoría y fecha. Fotos en src/assets/img/articulos-lista/<slug>.webp (800 × 800).
const listPhoto = (a) => (existsSync(new URL(`../assets/img/articulos-lista/${a.slug}.webp`, import.meta.url)) ? img(`img/articulos-lista/${a.slug}.webp`, '', 800, 800) : `<img src="${url(`/assets/img/contenido/${a.slug}.svg`)}" alt="" width="800" height="800" loading="lazy" decoding="async">`);
const articleRow = (a) => `<a class="al-row" href="${url(`/contenido/${a.slug}/`)}"><span class="al-pic">${listPhoto(a)}</span><div class="al-txt"><h3>${esc(a.title)}</h3><div class="al-meta"><span>${esc(catName(a.categories[0]))}</span> <time datetime="${a.date}">${fmtDate(a.date)}</time></div></div></a>`;

function listing(active) {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="content-tools"><label class="search-inline"><span class="sr-only">Buscar artículos</span>${icon('search')}<input type="search" placeholder="Buscar artículos" data-article-search></label>${chips(active)}</div>
${SIDE ? '' : featuredArticles(fmtDate, !!active)}
${articlesDraft ? pending('Artículos heredados del prototipo: revisar contenido, autoría y fechas antes de publicar.') : ''}
<div class="al" data-al><h2 class="sr-only" data-al-title>${esc(active ? catName(active) : 'Todos los artículos')}</h2>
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
    if (t === 'table') return `<div class="prose-table"><table><thead><tr>${v.head.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${v.rows.map((f) => `<tr>${f.map((x, i) => (i ? `<td data-t="${esc(v.head[i])}">${esc(x)}</td>` : `<th scope="row">${esc(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
    throw new Error(`Bloque de artículo sin plantilla: ${t}`);
  }).join('');
  return { html, toc };
}

const coverTop = ['rpa-ipa-bpa-diferencias', 'ams-dtm-llave-en-mano']; // portadas que se recortan desde arriba (hay una persona)

export function articlePage(a) {
  const path = `/contenido/${a.slug}/`;
  const cat = a.categories[0];
  const crumbs = [['Inicio', '/'], ['Contenido', '/contenido/'], [catName(cat), `/contenido/categoria/${cat}/`], [a.title, path]];
  const { html, toc } = renderBody(a.body);
  const related = articles.filter((x) => x.slug !== a.slug).map((x) => [x, x.categories.filter((c) => a.categories.includes(c)).length + (x.solution === a.solution ? 1 : 0)]).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1] || y[0].date.localeCompare(x[0].date)).slice(0, 3).map(([x]) => x);
  const sol = solutions.find((s) => s.slug === a.solution) || products[a.solution];
  const solHref = sol ? `/soluciones/${sol.slug}/` : '/soluciones/';
  const shareUrl = encodeURIComponent(abs(path)); const shareT = encodeURIComponent(a.title);
  // Índice numerado. «Introducción» lleva al párrafo de entrada; no se agrega si los subtítulos del artículo ya vienen numerados.
  const numbered = toc.some(([, t]) => /^\d+\. /.test(t));
  const index = [...(a.body[0][0] === 'h2' || numbered ? [] : [['introduccion', 'Introducción']]), ...toc.map(([id, t]) => [id, t.replace(/^\d+\. /, '')])];
  const tocList = `<ol>${index.map(([id, t], i) => `<li><a href="#${id}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(t)}</a></li>`).join('')}</ol>`;
  const catLink = (c) => `<a href="${url(`/contenido/categoria/${c}/`)}">${esc(catName(c))}</a>`;
  const cover = `img/articulos-portada/${a.slug}.webp`;
  const hasCover = existsSync(new URL(`../assets/${cover}`, import.meta.url));
  const body = `<article class="post">
<header class="post-hero"><div class="wrap">${breadcrumbs(crumbs)}
<h1>${esc(a.title)}</h1>
<p class="post-meta"><time datetime="${a.date}">${fmtDate(a.date)}</time> · ${readTime(a)} min de lectura</p>
${articlesDraft ? pending('Borrador heredado del prototipo: revisar contenido, autor y fecha.') : ''}</div></header>
<div class="post-cover${coverTop.includes(a.slug) ? ' pos-t' : ''}">${hasCover ? img(cover, '', 2000, 900, { lazy: false }) : `<img src="${url(`/assets/img/contenido/${a.slug}.svg`)}" alt="" width="800" height="450">`}</div>
<div class="wrap post-grid">
<div class="post-index">${index.length > 1 ? `<nav class="toc" aria-label="Índice del artículo">${tocList}</nav><details class="toc toc-m"><summary>En este artículo${icon('chevron')}</summary>${tocList}</details>` : ''}</div>
<div class="prose"><p class="post-lead" id="introduccion">${esc(a.excerpt)}</p>${html}
<aside class="post-cta"><p class="eyebrow">${sol ? esc(sol.name) : 'Intellicore'}</p><p class="post-cta-t">¿Quiere aplicar esto en su organización?</p><p>Converse con un especialista y revisemos su caso.</p><div class="cta-actions">${btn(`/contacto/?area=${a.solution || 'otro'}`, 'Hablar con un especialista', 'light')}${btn(solHref, sol ? `Ver ${sol.name}` : 'Ver soluciones', 'link')}</div></aside>
</div>
<aside class="post-info" aria-label="Datos del artículo"><dl>
<div><dt>Publicado</dt><dd><time datetime="${a.date}">${fmtDate(a.date)}</time></dd></div>
<div><dt>Categoría</dt><dd>${catLink(cat)}</dd></div>
${a.categories.length > 1 ? `<div><dt>Temas</dt><dd>${a.categories.slice(1).map(catLink).join('')}</dd></div>` : ''}
<div><dt>Autor</dt><dd>${esc(a.author)}</dd></div>
<div><dt>Lectura</dt><dd>${readTime(a)} min</dd></div>
<div class="share"><dt>Compartir</dt><dd><ul>
<li><a href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener" aria-label="Compartir en LinkedIn">${icon('linkedin')}</a></li>
<li><a href="https://twitter.com/intent/tweet?url=${shareUrl}&amp;text=${shareT}" target="_blank" rel="noopener" aria-label="Compartir en X"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-5.8-5.5 5.8H2.6l7-7.9L2.2 3.5h6.2l4.3 5.3 5.1-5.3zm-1 15.3h1.7L7.3 5.1H5.5l11.3 13.7z"/></svg></a></li>
<li><a href="mailto:?subject=${shareT}&amp;body=${shareUrl}" aria-label="Compartir por correo">${icon('mail')}</a></li>
<li><button type="button" class="copy-link" data-copy="${abs(path)}" aria-label="Copiar enlace">${icon('link')}</button></li></ul></dd></div>
</dl></aside>
</div>
</article>
${related.length ? `<section class="section section-soft post-more"><div class="wrap"><h2>Siga leyendo</h2><div class="al-list">${related.map((x) => `<div>${articleRow(x)}</div>`).join('')}</div></div></section>` : ''}`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.excerpt, datePublished: a.date, dateModified: a.date, inLanguage: 'es-CL', author: { '@type': 'Organization', name: a.author }, publisher: { '@id': `${site.baseUrl}/#org` }, image: abs(`/assets/img/contenido/${a.slug}.svg`), mainEntityOfPage: abs(path), articleSection: catName(cat), keywords: a.categories.map(catName).join(', ') };
  const short = a.title.split(':')[0];
  const title = (a.title + ' | Intellicore').length <= 70 ? `${a.title} | Intellicore` : short.length + 14 <= 70 ? `${short} | Intellicore` : a.title.slice(0, 70);
  return layout({ path, title, description: a.excerpt, body, ogType: 'article', jsonld: [breadcrumbLd(crumbs), ld] });
}
