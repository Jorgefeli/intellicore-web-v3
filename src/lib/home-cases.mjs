// «Casos de estudio» de la portada: tres imágenes cuadradas con el sector al centro y el título debajo.
// Usa los casos de src/data/portfolio.mjs; los que tienen demo: true se rotulan como «Caso de demostración».
// Cuando haya casos reales autorizados, el sector puede reemplazarse por el logo del cliente en blanco.
import { cases } from '../data/portfolio.mjs';
import { solutions } from '../data/solutions.mjs';
import { esc, url, icon, btn, img } from './html.mjs';

const marks = { 'Telecomunicaciones': 'antenna', 'Banca y finanzas': 'bank', 'Industria y minería': 'mountain' };
const solName = (slug) => solutions.find((s) => s.slug === slug)?.name || '';

const card = (c) => `<li class="hc"><a href="${url(`/portafolio/${c.slug}/`)}"><span class="hc-pic hc-${marks[c.sector] || 'layers'}">${img(`img/casos/${c.slug}.webp`, '', 1400, 800)}<span class="hc-mark">${icon(marks[c.sector] || 'layers')}<span>${esc(c.sector)}</span></span></span>
<h3>${esc(c.title)}</h3><p>${esc(solName(c.solution))}${c.demo ? ' · <span>Caso de demostración</span>' : ''}</p></a></li>`;

export function casesSection() {
  const list = cases.filter((c) => c.approved).slice(0, 3);
  if (!list.length) return '';
  return `<section class="section section-cases"><div class="wrap">
<div class="sh-row"><header class="sh"><p class="eyebrow">Portfolio</p><h2>Casos de estudio</h2></header>${btn('/portafolio/#casos', 'Ver todos los casos', 'link')}</div>
<ul class="hc-list">${list.map(card).join('\n')}</ul>
</div></section>`;
}
