// Mockups de interfaz en HTML + SVG (sin imágenes): consolas, dashboards y gráficos ilustrativos.
// Los valores son ilustrativos y así se rotulan en el sitio.
import { esc, icon } from './html.mjs';

let uid = 0;
const id = (p) => `${p}${++uid}`;

export function lineChart(series, { w = 520, h = 160, area = true, labels = [] } = {}) {
  const all = series.flatMap((s) => s.data); const hi = Math.max(...all), lo = Math.min(...all); const max = hi + (hi - lo) * 0.15; const min = Math.max(0, lo - (hi - lo) * 0.35);
  const x = (i, n) => 8 + (i * (w - 16)) / (n - 1); const y = (v) => h - 22 - ((v - min) / (max - min)) * (h - 36);
  const grid = [0.25, 0.5, 0.75].map((t) => `<line x1="8" x2="${w - 8}" y1="${(h - 22) * t + 6}" y2="${(h - 22) * t + 6}"/>`).join('');
  const paths = series.map((s, si) => {
    const pts = s.data.map((v, i) => [x(i, s.data.length), y(v)]);
    const d = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('');
    const gid = id('lg');
    return `${area && si === 0 ? `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity=".35"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${x(s.data.length - 1, s.data.length)},${h - 22}L8,${h - 22}Z" fill="url(#${gid})"/>` : ''}<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  }).join('');
  const lab = labels.map((l, i) => `<text x="${x(i, labels.length)}" y="${h - 6}" text-anchor="middle">${esc(l)}</text>`).join('');
  return `<svg class="mk-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><g class="mk-grid">${grid}</g>${paths}<g class="mk-lab">${lab}</g></svg>`;
}

export function barChart(values, { w = 260, h = 120, color = '#5AAEDE', labels = [], hi = -1 } = {}) {
  const max = Math.max(...values) * 1.1; const bw = (w - 16) / values.length;
  const bars = values.map((v, i) => { const bh = (v / max) * (h - 26); return `<rect x="${8 + i * bw + bw * 0.18}" y="${h - 20 - bh}" width="${bw * 0.64}" height="${bh}" rx="3" fill="${i === hi ? '#fff' : color}" fill-opacity="${i === hi ? 1 : 0.85}"/>`; }).join('');
  const lab = labels.map((l, i) => `<text x="${8 + i * bw + bw / 2}" y="${h - 5}" text-anchor="middle">${esc(l)}</text>`).join('');
  return `<svg class="mk-chart" viewBox="0 0 ${w} ${h}" aria-hidden="true">${bars}<g class="mk-lab">${lab}</g></svg>`;
}

export function donut(pct, { size = 96, color = '#5AAEDE', label = '' } = {}) {
  const r = 38; const c = 2 * Math.PI * r;
  return `<svg class="mk-donut" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(143,195,234,.16)" stroke-width="10"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(c * pct) / 100} ${c}" transform="rotate(-90 50 50)"/><text x="50" y="${label ? 50 : 56}" text-anchor="middle" class="mk-dv">${pct}%</text>${label ? `<text x="50" y="66" text-anchor="middle" class="mk-dl">${esc(label)}</text>` : ''}</svg>`;
}

const spark = (data, color = '#5AAEDE') => lineChart([{ data, color }], { w: 120, h: 40, area: true }).replace('class="mk-chart"', 'class="mk-spark"');

export function kpi(label, value, delta, data, color) {
  return `<div class="mk-kpi"><p class="mk-k">${esc(label)}</p><p class="mk-v">${esc(value)}${delta ? `<span class="mk-d${delta.startsWith('-') ? ' neg' : ''}">${esc(delta)}</span>` : ''}</p>${data ? spark(data, color) : ''}</div>`;
}

export function frame(title, body, { cls = '', caption = 'Interfaz ilustrativa · datos de ejemplo' } = {}) {
  return `<figure class="mk ${cls}"><div class="mk-win"><div class="mk-bar"><span></span><span></span><span></span><p>${esc(title)}</p></div><div class="mk-body">${body}</div></div>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
}

const rows = (items) => `<ul class="mk-rows">${items.map(([a, b, st]) => `<li><span class="mk-dot ${st || 'ok'}"></span><span class="mk-rt">${esc(a)}</span><span class="mk-rs">${esc(b)}</span></li>`).join('')}</ul>`;
const tile = (title, inner, cls = '') => `<div class="mk-tile ${cls}"><p class="mk-tt">${esc(title)}</p>${inner}</div>`;

const months = ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export function homeConsole() {
  return frame('Intellicore · Centro de operaciones', `
<div class="mk-kpis">${kpi('Disponibilidad', '99,98%', '+0,04', [97, 98, 98.5, 99.2, 99.6, 99.9, 99.98], '#5AAEDE')}${kpi('Incidentes abiertos', '3', '-62%', [9, 8, 7, 6, 5, 4, 3], '#8FC3EA')}${kpi('Procesos automatizados', '148', '+18', [90, 98, 110, 120, 131, 140, 148], '#AEB9F2')}</div>
<div class="mk-split">${tile('Eventos de seguridad correlacionados', lineChart([{ data: [42, 55, 48, 70, 62, 88, 76, 94, 81, 104, 96, 118], color: '#5AAEDE' }, { data: [30, 33, 31, 40, 38, 45, 41, 48, 44, 52, 50, 55], color: '#AEB9F2', dash: true }], { labels: ['L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V'] }), 'mk-wide')}
${tile('Estado de servicios', rows([['CyberSOC · XDR', 'Operativo'], ['SD-WAN · 42 sedes', 'Operativo'], ['Robots RPA', '12 en ejecución'], ['Pipeline CI/CD', 'Desplegando', 'warn']]))}</div>`, { cls: 'mk-hero' });
}

export function mockAutomation() {
  return frame('Orquestador de procesos', `
<div class="mk-kpis">${kpi('Ejecuciones hoy', '2.184', '+12%', [1200, 1350, 1500, 1640, 1800, 1990, 2184], '#8FC3EA')}${kpi('Horas liberadas / mes', '1.320', '+9%', [800, 900, 980, 1050, 1150, 1240, 1320], '#5AAEDE')}</div>
<div class="mk-split">${tile('Ejecuciones por proceso', barChart([64, 82, 48, 96, 71, 55], { labels: ['Fact.', 'Concil.', 'Altas', 'Tickets', 'Pagos', 'Reportes'], hi: 3 }))}
${tile('Robots', rows([['Conciliación bancaria', 'Completado'], ['Alta de clientes', 'En curso', 'warn'], ['Clasificación de tickets · IA', 'Completado'], ['Reporte regulatorio', 'Programado', 'idle']]))}</div>`);
}

export function mockSecurity() {
  const dots = [[18, 40], [26, 55], [48, 30], [52, 62], [70, 45], [80, 28], [36, 70], [62, 22]].map(([x, y], i) => `<circle cx="${x}%" cy="${y}%" r="${i % 3 === 0 ? 5 : 3.2}" class="${i % 3 === 0 ? 'crit' : ''}"/>`).join('');
  return frame('CyberSOC · Detección y respuesta', `
<div class="mk-kpis">${kpi('Eventos analizados (24 h)', '1,2 M', '', null)}${kpi('Incidentes priorizados', '7', '-41%', [16, 14, 12, 11, 9, 8, 7], '#8FC3EA')}${kpi('Tiempo medio de respuesta', '18 min', '-35%', [40, 36, 31, 28, 24, 21, 18], '#5AAEDE')}</div>
<div class="mk-split">${tile('Incidentes por severidad', `<div class="mk-sev"><span class="c">Crítica</span><span class="h">Alta</span><span class="m">Media</span><span class="l">Baja</span></div>`)}
${tile('Origen de amenazas', `<svg class="mk-map" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">${dots}</svg>`)}</div>`);
}

export function mockInfra() {
  const nodes = [[50, 50], [20, 22], [80, 22], [16, 78], [84, 78], [50, 12], [50, 88]];
  const ln = nodes.slice(1).map(([x, y]) => `<line x1="50%" y1="50%" x2="${x}%" y2="${y}%"/>`).join('');
  const nd = nodes.map(([x, y], i) => `<circle cx="${x}%" cy="${y}%" r="${i ? 5 : 9}" class="${i === 4 ? 'warn' : ''}"/>`).join('');
  return frame('Red y centro de datos', `
<div class="mk-kpis">${kpi('Sedes conectadas', '42', '', null)}${kpi('Latencia promedio', '24 ms', '-18%', [38, 34, 31, 29, 27, 25, 24], '#5AAEDE')}${kpi('Uso de capacidad', '63%', '', [52, 55, 58, 61, 60, 62, 63], '#8FC3EA')}</div>
<div class="mk-split">${tile('Topología SD-WAN', `<svg class="mk-topo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ln}${nd}</svg>`)}
${tile('Energía y climatización', `<div class="mk-gauges">${donut(71, { size: 82, label: 'UPS' })}${donut(48, { size: 82, color: '#AEB9F2', label: 'PUE' })}</div>`)}</div>`);
}

export function mockEngineering() {
  const st = [['Plan', 'ok'], ['Build', 'ok'], ['Test', 'ok'], ['SAST', 'ok'], ['Release', 'run'], ['Deploy', 'idle']];
  return frame('Pipeline CI/CD · DevSecOps', `
<div class="mk-pipe">${st.map(([s, c]) => `<span class="${c}">${c === 'ok' ? icon('check') : ''}${s}</span>`).join('')}</div>
<div class="mk-split">${tile('Despliegues por semana', lineChart([{ data: [3, 4, 4, 6, 7, 9, 10, 12], color: '#5AAEDE' }], { w: 300, h: 130, labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'] }))}
${tile('Calidad del último build', `<div class="mk-gauges">${donut(92, { size: 82, label: 'Cobertura' })}${donut(100, { size: 82, color: '#AEB9F2', label: 'Pruebas' })}</div>`)}</div>
<pre class="mk-code"><span>$</span> git push origin feature/portal-clientes
<span class="g">✓</span> 214 pruebas · 0 vulnerabilidades críticas · listo para revisión</pre>`);
}

export function mockSolution(slug) {
  return { 'automatizacion-inteligente': mockAutomation, ciberseguridad: mockSecurity, 'infraestructura-ti': mockInfra, 'ingenieria-digital': mockEngineering }[slug]();
}

export function approvalCard() {
  return frame('Agents Platform · Bandeja de revisión', `
<div class="mk-approve"><p class="mk-pill warn">Pendiente de aprobación</p><p class="mk-at"><strong>Agente de voz</strong> solicita ejecutar:</p>
<pre class="mk-code">make_interactive_call(
  to: "+56 9 •••• ••12",
  message: "Confirmación de visita…",
  choices: ["1 confirma", "2 reagenda"]
)</pre><p class="mk-small">Modos de seguridad vigentes verificados al decidir.</p><div class="mk-btns"><span class="ok">Aprobar</span><span>Rechazar</span></div></div>`, { caption: 'Basado en la presentación de Agents Platform' });
}

export function prCard() {
  return frame('DevSense · Entrega', `
<div class="mk-pr"><p class="mk-pill ok">PR #128 listo para revisión</p><p class="mk-at"><strong>feat: exportación de reportes a PDF</strong></p>
${rows([['Criterio 1 · Exportación desde el panel', 'Cumple'], ['Criterio 2 · Formato corporativo', 'Cumple'], ['Criterio 3 · Permisos por rol', 'Cumple'], ['QA web · grabación adjunta', 'Evidencia']])}
<div class="mk-btns"><span>Abrir Sandbox</span><span class="ok">Revisar PR</span></div></div>`);
}

// Mini visual para tarjetas del "bento"
export function miniBars() { return barChart([30, 52, 41, 66, 58, 80, 72], { w: 220, h: 90 }); }
export function miniLine() { return lineChart([{ data: [12, 18, 15, 24, 22, 31, 29, 38], color: '#8FC3EA' }], { w: 240, h: 90 }); }

export function miniVisual(slug) {
  if (slug === 'automatizacion-inteligente') return `<div class="mini">${barChart([30, 52, 41, 66, 58, 80, 72, 94], { w: 260, h: 100, hi: 7 })}<p class="mini-chip">${icon('check')}Robot «Conciliación» completado</p></div>`;
  if (slug === 'ciberseguridad') return `<div class="mini"><div class="mk-sev"><span class="c">Crítica</span><span class="h">Alta</span><span class="m">Media</span><span class="l">Baja</span></div><p class="mini-chip">${icon('shield')}Incidente contenido · 18 min</p></div>`;
  if (slug === 'infraestructura-ti') return `<div class="mini">${lineChart([{ data: [62, 60, 64, 58, 61, 57, 55, 54, 52, 50], color: '#8FC3EA' }], { w: 260, h: 100 })}<p class="mini-chip">${icon('server')}42 sedes · 99,95% disponibilidad</p></div>`;
  return `<div class="mini">${lineChart([{ data: [3, 4, 4, 6, 7, 9, 10, 12], color: '#AEB9F2' }], { w: 260, h: 100 })}<div class="mk-pipe mk-pipe-sm"><span class="ok">${icon('check')}Build</span><span class="ok">${icon('check')}Test</span><span class="ok">${icon('check')}SAST</span><span class="run">Deploy</span></div><p class="mini-chip">${icon('code')}214 pruebas · listo para revisión</p></div>`;
}
