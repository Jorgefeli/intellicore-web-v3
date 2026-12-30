// «Destacados» de la página Contenido: tres artículos que pasan solos hacia el lado (texto a la izquierda, imagen grande a la derecha).
// Para cambiar los artículos basta con editar esta lista de slugs, en el orden en que deben aparecer.
// Fotos en src/assets/img/destacados/<slug>.webp (1600 × 900); si un artículo no tiene foto, se usa su portada ilustrada.
import { existsSync } from 'node:fs';
import { articles } from '../data/articles.mjs';
import { categories } from '../data/site.mjs';
import { esc, url, icon, img } from './html.mjs';

export const featured = ['agentes-ia-en-su-infraestructura', 'rpa-ipa-bpa-diferencias', 'xdr-cybersoc-ia'];

const catName = (slug) => categories.find((c) => c.slug === slug)?.name || '';
const hasPhoto = (slug) => existsSync(new URL(`../assets/img/destacados/${slug}.webp`, import.meta.url));
const pad = (n) => String(n).padStart(2, '0');

export function featuredArticles(fmtDate, hidden = false) {
  const list = featured.map((s) => { const a = articles.find((x) => x.slug === s); if (!a) throw new Error(`Destacados: no existe el artículo «${s}»`); return a; });
  const on = (i) => (i ? ' inert' : '');
  const text = (a, i) => `<article class="fa-txt${i ? '' : ' on'}"${on(i)}><p class="fa-meta"><span>${esc(catName(a.categories[0]))}</span> <time datetime="${a.date}">${fmtDate(a.date)}</time></p><h3><a href="${url(`/contenido/${a.slug}/`)}">${esc(a.title)}</a></h3><p class="fa-sum">${esc(a.excerpt)}</p></article>`;
  const pic = (a, i) => `<a class="fa-pic${i ? '' : ' on'}" href="${url(`/contenido/${a.slug}/`)}" tabindex="-1" aria-hidden="true">${hasPhoto(a.slug) ? img(`img/destacados/${a.slug}.webp`, '', 1600, 900, { lazy: false }).replace(' fetchpriority="high"', hidden ? ' loading="lazy"' : i ? ' decoding="async"' : ' fetchpriority="high"') : `<img src="${url(`/assets/img/contenido/${a.slug}.svg`)}" alt="" width="800" height="450" loading="lazy">`}</a>`;
  return `<section class="fa" data-featured aria-label="Artículos destacados"${hidden ? ' hidden' : ''}><h2 class="eyebrow fa-tag">En destaque</h2>
<div class="fa-side"><div class="fa-texts">${list.map(text).join('')}</div>
<div class="fa-nav"><button type="button" data-dir="-1" aria-label="Artículo anterior">${icon('arrow')}</button><p><span class="sr-only">Artículo </span><span data-fa-n>01</span> / ${pad(list.length)}</p><button type="button" data-dir="1" aria-label="Artículo siguiente">${icon('arrow')}</button></div></div>
<div class="fa-pics">${list.map(pic).join('')}</div></section>`;
}

// Variante para la portada de Contenido: tarjeta con la foto y el texto encima.
// Usa las mismas piezas (.fa-txt, .fa-pic, .fa-nav), así que el paso de un artículo a otro es el mismo.
// Títulos en tres líneas dentro de la tarjeta: «|» marca cada corte. Si el título cambia o el artículo no está aquí, el corte es natural.
const cuts = ['Intellicore Agents Platform:|agentes de IA que operan|dentro de su infraestructura', 'RPA, IPA y BPA:|de automatizar tareas|a automatizar procesos', 'XDR y CyberSOC con IA:|detección y respuesta|unificadas'];
const titleLines = (a) => { const c = cuts.find((x) => x.replace(/\|/g, ' ') === a.title); return c ? c.split('|').map((l) => `<span>${esc(l)}</span>`).join(' ') : esc(a.title); };
const focusRight = ['rpa-ipa-bpa-diferencias']; // fotos cuyo motivo está a la derecha: la tarjeta casi cuadrada recorta desde ese lado
export function featuredStack(hidden = false) {
  const list = featured.map((s) => { const a = articles.find((x) => x.slug === s); if (!a) throw new Error(`Destacados: no existe el artículo «${s}»`); return a; });
  const src = (a) => (hasPhoto(a.slug) ? [`img/destacados/${a.slug}.webp`, 1600, 900] : [`contenido/${a.slug}.svg`, 800, 450]);
  const photo = (a, i) => { const [p, w, h] = src(a); return `<img src="${url(`/assets/${p.startsWith('img/') ? p : `img/${p}`}`)}" alt="" width="${w}" height="${h}" decoding="async"${hidden ? ' loading="lazy"' : i ? '' : ' fetchpriority="high"'}>`; };
  const text = (a, i) => `<article class="fa-txt${i ? '' : ' on'}"${i ? ' inert' : ''}><p class="fa-meta"><span>${esc(catName(a.categories[0]))}</span></p><h3><a href="${url(`/contenido/${a.slug}/`)}">${titleLines(a)}</a></h3><p class="fa-go" aria-hidden="true">Leer artículo ${icon('arrow')}</p></article>`;
  const pic = (a, i) => `<a class="fa-pic${i ? '' : ' on'}${focusRight.includes(a.slug) ? ' pos-r' : ''}" href="${url(`/contenido/${a.slug}/`)}" tabindex="-1" aria-hidden="true">${photo(a, i)}</a>`;
  return `<section class="fa fa-stack" data-featured aria-label="Artículos destacados"${hidden ? ' hidden' : ''}><h2 class="sr-only">Artículos destacados</h2>
<div class="fa-card"><div class="fa-pics">${list.map(pic).join('')}</div><div class="fa-texts">${list.map(text).join('')}</div></div>
<div class="fa-nav"><button type="button" data-dir="-1" aria-label="Artículo anterior">${icon('arrow')}</button><p class="sr-only">Artículo <span data-fa-n>01</span> de ${list.length}</p><button type="button" data-dir="1" aria-label="Artículo siguiente">${icon('arrow')}</button></div></section>`;
}
