// Portada: composición de panel de escritorio, tablet y teléfono (HTML + SVG, sin imágenes). Datos ilustrativos.
// Todas las medidas del CSS usan --u (1/120 del ancho de la escena), por lo que la composición escala completa.
import { esc, icon, img } from './html.mjs';
import { lineChart } from './mockups.mjs';

const EVENTS = [42, 55, 48, 70, 62, 88, 76, 94, 81, 104, 96, 118];
const area = (data, h, color = '#5AAEDE') => lineChart([{ data, color }], { w: 400, h });
const card = (title, inner, cls = '') => `<div class="st-card ${cls}"><p class="st-ct">${esc(title)}</p>${inner}</div>`;
const metric = (value, note, delta) => `<p class="st-v">${esc(value)}</p><p class="st-n">${esc(note)}${delta ? `<span>${esc(delta)}</span>` : ''}</p>`;

function gauge(value, label) {
  const len = Math.PI * 40;
  const arc = 'M10,50A40,40 0 0 1 90,50';
  return `<svg class="st-gauge" viewBox="0 0 100 58"><path d="${arc}" class="st-g0"/><path d="${arc}" class="st-g1" stroke-dasharray="${(len * value) / 100} ${len}"/><text x="50" y="50" text-anchor="middle">${esc(label)}</text></svg>`;
}

const head = (ic, chip = true, title = 'Centro de operaciones') => `<div class="st-head"><span class="st-ic">${icon(ic)}</span><p>${esc(title)}</p>${chip ? `<span class="st-chip">${icon('clock')}24 h</span>` : ''}</div>`;
const services = () => `<ul class="st-list">${[['CyberSOC · XDR', 'Operativo'], ['SD-WAN · 42 sedes', 'Operativo'], ['Robots RPA', '12 en ejecución'], ['Pipeline CI/CD', 'Desplegando', 'warn']].map(([a, b, c]) => `<li class="${c || ''}"><strong>${esc(a)}</strong><small>${esc(b)}</small></li>`).join('')}</ul>`;
const availability = () => card('Disponibilidad', `${metric('99,98%', 'últimos 30 días', '+0,04')}${area([52, 60, 55, 64, 58, 66, 61, 70, 63, 72], 74)}`, 'st-flush');

function desktop() {
  const modules = [['automation', 'Procesos'], ['shield', 'Seguridad'], ['server', 'Redes'], ['code', 'Software'], ['agents', 'Agentes'], ['users', 'Equipos']];
  const boards = [['target', 'Centro de operaciones'], ['shield', 'CyberSOC'], ['globe', 'Red SD-WAN'], ['automation', 'Robots RPA'], ['code', 'Entregas CI/CD']];
  return `<div class="st-desktop"><div class="st-side">${img('img/brand/logo.svg', '', 148, 25, { lazy: false })}
<p class="st-proj"><b>TI</b><span>Operación TI<small>Producción</small></span>${icon('chevron')}</p>
<ul class="st-mods">${modules.map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul>
<p class="st-lab">Paneles</p><ul class="st-boards">${boards.map(([i, t], n) => `<li${n ? '' : ' class="on"'}>${icon(i)}${t}</li>`).join('')}</ul></div>
<div class="st-main">${head('target')}
<div class="st-r1">${availability()}${card('Automatización', gauge(73, '73%'))}${card('Incidentes', `${metric('3', 'abiertos', '-62%')}${area([9, 8, 8, 7, 6, 5, 4, 3], 90, '#8FC3EA')}`, 'st-flush')}</div>
<div class="st-r2">${card('Eventos de seguridad', area(EVENTS, 150))}${card('Servicios', services())}</div>
<div class="st-r2">${card('Despliegues por semana', area([3, 4, 4, 6, 7, 9, 10, 12], 150, '#AEB9F2'))}${card('Robots', services())}</div></div></div>`;
}

const tablet = () => `<div class="st-tablet"><ul class="st-rail">${['automation', 'shield', 'server', 'target', 'code', 'agents', 'users'].map((i) => `<li${i === 'target' ? ' class="on"' : ''}>${icon(i)}</li>`).join('')}</ul>
<div class="st-main">${head('target', false)}<div class="st-r3">${availability()}${card('Automatización', gauge(73, '73%'))}</div>${card('Eventos de seguridad', area(EVENTS, 150))}${card('Servicios', services())}</div></div>`;

const phone = () => `<div class="st-phone"><p class="st-status"><span>9:41</span><i></i><span>5G</span></p><div class="st-main">${head('target', false, 'Operaciones')}${availability()}${card('Automatización', gauge(73, '73%'))}${card('Servicios', services())}</div></div>`;

export const heroStage = () => `<figure class="stage"><div class="st-box" aria-hidden="true"><div class="st-scene">${desktop()}${tablet()}${phone()}</div></div><figcaption>Interfaz ilustrativa · datos de ejemplo</figcaption></figure>`;
