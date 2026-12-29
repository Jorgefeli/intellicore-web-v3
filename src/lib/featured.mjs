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
  return `<section class="fa" data-featured aria-label="Artículos destacados"${hidden ? ' hidden' : ''}><h2 class="sr-only">Artículos destacados</h2>
<div class="fa-side"><div class="fa-texts">${list.map(text).join('')}</div>
<div class="fa-nav"><button type="button" data-dir="-1" aria-label="Artículo anterior">${icon('arrow')}</button><p><span class="sr-only">Artículo </span><span data-fa-n>01</span> / ${pad(list.length)}</p><button type="button" data-dir="1" aria-label="Artículo siguiente">${icon('arrow')}</button></div></div>
<div class="fa-pics">${list.map(pic).join('')}</div></section>`;
}
