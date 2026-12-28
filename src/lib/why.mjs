// «Por qué Intellicore» de la portada: cuatro cuadros que se abren al pasar el cursor (o al tocarlos), con texto e ilustración.
// Los cuatro contenidos abiertos miden lo mismo en computador: así, al cambiar de cuadro, el cursor nunca queda sobre otro.
import { site, alliances } from '../data/site.mjs';
import { esc, icon, img, btn } from './html.mjs';

const stages = [['search', 'Iniciación', 'Conocer al cliente'], ['doc', 'Planificación', 'Tiempos y recursos'], ['code', 'Ejecución', 'En forma y plazo'], ['pulse', 'Control', 'Seguimiento continuo'], ['check', 'Cierre', 'Entrega y mantención']];
const brands = ['stellar-cyber', 'versa', 'uipath', 'redhat', 'dell', 'cisco', 'microsoft', 'veracode'];
const names = Object.fromEntries(alliances.flatMap((g) => g.items.map(([k, n]) => [k, n])));

const cities = { Santiago: 'santiago', Bogotá: 'bogota', Lima: 'lima' };

const artMethod = () => `<ol class="wy-steps">${stages.map(([ic, t, s]) => `<li><i>${icon(ic)}</i><b>${esc(t)}</b><small>${esc(s)}</small></li>`).join('')}</ol>`;
const artBrands = () => `<ul class="wy-logos">${brands.map((k) => `<li>${img(`img/logos/alianzas/${k}.webp`, names[k], 160, 64)}</li>`).join('')}</ul>`;
const artProducts = () => `<div class="wy-shots">${[['devsense-960', 'DevSense', 960, 624], ['agents-catalogo', 'Agents Platform', 800, 449]].map(([f, n, w, h]) => `<figure>${img(`img/media/${f}.webp`, `Pantalla de ${n}`, w, h)}<figcaption>${esc(n)}</figcaption></figure>`).join('')}</div>`;
const artCities = () => `<div class="wy-shots wy-cities">${site.offices.map((o) => `<figure>${img(`img/oficinas/${cities[o.city]}.webp`, `Vista de ${o.city}`, 800, 450)}<figcaption>${esc(o.city)}<small>${esc(o.country)} · ${esc(o.role)}</small></figcaption></figure>`).join('')}</div>`;

// Quiebre de línea fijo: «|» en los textos; solo actúa donde el ancho lo permite
const BR = '<br class="why-br">';
const topics = [
  ['Método formal en cinco etapas', 'Iniciación, planificación, ejecución, control y cierre.', 'Partimos por conocer su operación, definimos tiempos y recursos y damos seguimiento a cada actividad hasta el cierre, con altos estándares de seguridad| y gestión de procesos.', artMethod],
  ['Fabricantes líderes, un integrador', 'Las marcas que su proyecto necesita, con un solo equipo a cargo.', 'Combinamos tecnología de ciberseguridad, redes, automatización e infraestructura según su necesidad. Usted trata con un solo integrador, no con cada fabricante.', artBrands],
  ['Tecnología propia', 'DevSense e Intellicore Agents Platform.', 'DevSense desarrolla y valida software a partir de requisitos aprobados, mientras que Agents Platform implementa y gestiona agentes de inteligencia artificial directamente en su infraestructura.', artProducts],
  ['Presencia regional', 'Oficinas en Santiago, Bogotá y Lima.', 'Atendemos proyectos en Chile, Colombia y Perú desde nuestras tres oficinas,| con la casa matriz en Santiago.', artCities],
];

export const whySection = () => `<section class="section section-soft section-why"><div class="wrap why">
<div class="why-intro"><header class="sh"><p class="eyebrow">Por qué Intellicore</p><h2>Experiencia en<br> operaciones que<br> <em>no admiten pausas</em></h2></header>
<p>Desde ${site.founded} trabajamos para organizaciones de sectores regulados y de operación continua, con un método formal${BR} y especialistas por área.</p>${btn('/portafolio/', 'Ver casos y alianzas', 'link')}</div>
<ol class="why-list" data-why>${topics.map(([t, s, text, art], i) => `<li class="wy${i ? '' : ' on'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="wy-${i + 1}"><span class="wy-n">0${i + 1}</span><span class="wy-t">${esc(t)}<small>${esc(s)}</small></span>${icon('chevron')}</button></h3>
<div class="wy-body" id="wy-${i + 1}"><div class="wy-in"><p>${esc(text).replace('|', BR)}</p>${art()}</div></div></li>`).join('\n')}</ol></div></section>`;
