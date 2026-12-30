// «Contenido» de la portada: título y botón a la izquierda; a la derecha, tarjetas altas que se deslizan hasta el borde de la pantalla.
// Cada artículo necesita su foto en src/assets/img/articulos/<slug>.webp (720 × 936).
import { articles } from '../data/articles.mjs';
import { categories } from '../data/site.mjs';
import { esc, url, icon, btn, img } from './html.mjs';

const photos = ['agentes-ia-en-su-infraestructura', 'devsense-desarrollo-autonomo', 'automl-que-es', 'ciclo-de-vida-proyecto-ti', 'ams-dtm-llave-en-mano', 'edge-ai-borde-de-la-red', 'rpa-ipa-bpa-diferencias', 'xdr-cybersoc-ia'];
const catName = (slug) => categories.find((c) => c.slug === slug)?.name || '';

const card = (a) => `<li><a class="nw-card" href="${url(`/contenido/${a.slug}/`)}">${img(`img/articulos/${a.slug}.webp`, '', 720, 936)}<span class="nw-txt"><span class="nw-cat">${esc(catName(a.categories[0]))}</span><strong>${esc(a.title)}</strong><span class="nw-btn">Leer artículo${icon('arrow')}</span></span></a></li>`;

export const homeNews = () => articles.filter((a) => photos.includes(a.slug)).sort((a, b) => b.date.localeCompare(a.date));

// Sin flechas (arrows: false) las tarjetas se arrastran con el mouse, se deslizan con el dedo o se recorren con Tab.
// La usan la portada y, como «Siga leyendo», las páginas de artículo.
export function newsSection(cls = '', { title = 'Conocimiento para decidir mejor sobre tecnología', label = 'Artículos recientes', list = homeNews(), arrows = true } = {}) {
  return `<section class="section section-news${cls}"><div class="wrap nw" data-news>
<div class="nw-intro"><p class="eyebrow">Contenido</p><h2>${title}</h2>${btn('/contenido/', 'Ver todo el contenido')}</div>
<ul class="nw-track" id="nw-track" aria-label="${label}">${list.map(card).join('\n')}</ul>
${arrows ? `<div class="nw-nav"><button type="button" data-dir="-1" aria-controls="nw-track" aria-label="Artículos anteriores" disabled>${icon('chevron')}</button><button type="button" data-dir="1" aria-controls="nw-track" aria-label="Artículos siguientes">${icon('chevron')}</button></div>` : ''}
</div></section>`;
}
