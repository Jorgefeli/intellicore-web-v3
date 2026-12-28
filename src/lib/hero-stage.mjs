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

const operations = () => desktop() + tablet() + phone();

// ---- Piezas compartidas por las demás escenas ----
const list = (items, on, cls) => `<ul class="${cls}">${items.map(([i, t]) => `<li${t === on ? ' class="on"' : ''}>${icon(i)}${esc(t)}</li>`).join('')}</ul>`;
const rail = (icons, on) => `<ul class="st-rail">${icons.map((i) => `<li${i === on ? ' class="on"' : ''}>${icon(i)}</li>`).join('')}</ul>`;
const tags = (items, on) => `<p class="st-tags">${items.map((t) => `<span${t === on ? ' class="on"' : ''}>${esc(t)}</span>`).join('')}</p>`;
const pair = (a, b) => `<p class="st-pair"><span>${esc(a)}</span><span>${esc(b)}</span></p>`;
const status = '<p class="st-status"><span>9:41</span><i></i><span>5G</span></p>';
const states = (items) => `<ul class="st-list">${items.map(([a, b, c]) => `<li class="${c || ''}"><strong>${esc(a)}</strong><small>${esc(b)}</small></li>`).join('')}</ul>`;
/** Barra horizontal de uno o más tramos [porcentaje, color]. */
function pct(...parts) {
  let x = 0;
  return `<svg class="st-pct" viewBox="0 0 100 4" preserveAspectRatio="none">${parts.map(([v, c = '#335B85']) => { const r = `<rect x="${x}" width="${v}" height="4" fill="${c}"/>`; x += v; return r; }).join('')}</svg>`;
}
/** Líneas de código o terminal: [b]clave[/b], [e]cadena[/e], [i]comentario[/i], [u]estado[/u]. */
const code = (text, num = false) => `<div class="st-code${num ? ' num' : ''}">${text.split('\n').map((l) => `<span>${esc(l).replace(/\[(\/?)([beiu])\]/g, (m, end, t) => `<${end}${t === 'e' ? 'em' : t}>`)}</span>`).join('')}</div>`;

// ---- Desarrollo: editor de código ----
const SETTINGS = `{
  [i]// Guarda los cambios al salir del editor[/i]
  [b]"archivos.autoguardado"[/b]: [e]"alSalir"[/e],

  [i]// Tamaño y familia de la fuente[/i]
  [b]"editor.tamano"[/b]: [u]14[/u],
  [b]"editor.fuente"[/b]: [e]"monospace"[/e],

  [i]// Espacios por tabulación[/i]
  [b]"editor.tabulacion"[/b]: [u]2[/u],

  [i]// Revisión de seguridad en cada cambio[/i]
  [b]"seguridad.analisis"[/b]: [u]true[/u],
  [b]"seguridad.nivel"[/b]: [e]"estricto"[/e]
}`;
const SERVICE = `[i]// Registro de un pedido[/i]
[b]export async function[/b] crear(pedido) {
  [b]const[/b] datos = validar(pedido);
  [b]if[/b] (!datos.ok) {
    [b]return[/b] error([u]422[/u], datos.motivo);
  }
  [b]const[/b] id = [b]await[/b] guardar(datos);
  [b]await[/b] avisar([e]"pedido.creado"[/e], id);
  [b]return[/b] { id, estado: [e]"recibido"[/e] };
}`;
const termTabs = (on) => `<p class="st-tt">${['PROBLEMAS', 'SALIDA', 'TERMINAL'].map((t) => `<span${t === on ? ' class="on"' : ''}>${t}</span>`).join('')}</p>`;
const files = [['d', 'servicio-pedidos'], ['d', '.config'], ['s on', 'ajustes.json'], ['s', 'tareas.json'], ['d', 'src'], ['s', 'pedidos.js'], ['s', 'inventario.js'], ['s', 'clientes.js'], ['d', 'pruebas'], ['s', 'pedidos.test.js'], ['s', 'clientes.test.js'], ['d', 'docs'], ['s', 'arquitectura.md'], ['s', 'api.md'], ['', 'pipeline.yml'], ['', 'LEEME.md']];
const development = () => `<div class="st-desktop st-ide">${rail(['doc', 'search', 'share', 'check', 'layers'], 'doc')}
<div class="st-tree"><p class="st-lab">EXPLORADOR</p><ul>${files.map(([c, t]) => `<li class="${c}">${esc(t)}</li>`).join('')}</ul></div>
<div class="st-edit"><p class="st-ftabs"><span class="on">ajustes.json</span><span>pedidos.js</span></p>
<div class="st-panes"><div>${code(SETTINGS, true)}</div><div><p class="st-lab">Ajustes del equipo</p>${code(`{
  [b]"terminal.shell"[/b]: [e]"bash"[/e],
  [b]"idioma"[/b]: [e]"es-CL"[/e]
}`)}</div></div>
<div class="st-term">${termTabs('TERMINAL')}${code(`~/servicio-pedidos $ npm run build
[u]✓[/u] Compilado en 2,4 s
[u]✓[/u] Análisis de seguridad: 0 hallazgos
~/servicio-pedidos $ `)}</div></div></div>
<div class="st-tablet">${rail(['doc', 'search', 'share', 'check', 'layers'], 'check')}<div class="st-edit"><p class="st-ftabs"><span class="on">pedidos.js</span><span>pedidos.test.js</span></p><div class="st-panes st-one"><div>${code(SERVICE, true)}</div></div>
<div class="st-term">${termTabs('SALIDA')}${code(`$ npm test
[u]✓[/u] crea un pedido válido
[u]✓[/u] rechaza un pedido sin cliente
[u]✓[/u] avisa a inventario
[u]✓[/u] registra la auditoría
Pruebas: [u]48 correctas[/u], 48 en total`)}</div></div></div>
<div class="st-phone">${status}<div class="st-main">${head('code', false, 'Entrega')}${card('Cobertura', `${metric('92%', 'del código', '+3')}${area([70, 74, 73, 79, 83, 86, 92], 90)}`, 'st-flush')}${card('Pipeline', states([['Compilación', 'Lista · 2,4 s'], ['Pruebas', '48 de 48'], ['Seguridad', 'Sin hallazgos'], ['Despliegue', 'En curso', 'warn']]))}</div></div>`;

// ---- DevSense: uso de los pipelines ----
const VIOLET = '#6D43E8';
const RUNS = [9, 7, 7, 11, 2, 4, 6, 6, 18, 4, 22, 2, 18, 18, 18, 7, 4, 13, 22, 24, 2];
const runs = (data, w, h) => { const s = w / data.length; const top = Math.max(...data); return `<svg class="st-bars" viewBox="0 0 ${w} ${h}">${data.map((v, i) => { const b = (v / top) * h; const x = (i * s + s * 0.1).toFixed(1); const bw = (s * 0.8).toFixed(1); return `<rect x="${x}" width="${bw}" height="${h}" rx="2" fill="#F4F1FD"/><rect x="${x}" y="${(h - b).toFixed(1)}" width="${bw}" height="${b.toFixed(1)}" rx="2" fill="${VIOLET}"/>`; }).join('')}</svg>`; };
const quality = (name, ok, changes, blocked) => `<div>${pair(name, `${ok}%`)}${pct([ok, '#2FA673'], [changes, VIOLET], [blocked, '#F0805A'])}<p class="st-key"><span>Aprobado</span><span>Con cambios</span><span>Bloqueado</span></p></div>`;
const stats = (items) => `<ul class="st-stats">${items.map(([a, b, c]) => `<li>${esc(a)}<strong>${esc(b)}</strong>${esc(c)}</li>`).join('')}</ul>`;
const dsMenu = [['Control', [['target', 'Centro de control'], ['agents', 'Agente DevSense']]], ['Proyecto', [['layers', 'Proyectos'], ['code', 'Repositorios']]], ['Entrega', [['doc', 'Backlog'], ['clock', 'Planificación'], ['infinity', 'Pipelines']]], ['Validación', [['shield', 'Sandbox'], ['users', 'Revisión humana']]], ['Análisis', [['automation', 'Uso'], ['globe', 'Ejecución']]]];
const devsense = () => `<div class="st-desktop st-ds"><div class="st-side"><p class="st-proj"><b>DS</b><span>DevSense<small>Fábrica de software con IA</small></span></p>${dsMenu.map(([t, items]) => `<p class="st-lab">${t}</p>${list(items, 'Uso', 'st-boards')}`).join('')}</div>
<div class="st-main">${head('automation', false, 'Uso de pipelines')}${tags(['Todos los repositorios', 'Últimos 21 días', 'Agrupar por día'])}
<div class="st-r2">${card('Ejecuciones en el tiempo', `<div class="st-between"><p class="st-v">284</p>${tags(['Ejecuciones', 'Completadas', 'Bloqueadas'], 'Ejecuciones')}</div>${runs(RUNS, 400, 128)}`)}${card('Resumen', stats([['Convergencia', '43%', 'completó el pipeline'], ['Sin retrabajo', '54%', 'a la primera'], ['Duración media', '45 min', 'sin contar esperas']]))}</div>
${card('Calidad por etapa', `<div class="st-r3">${quality('Desarrollo', 89, 7, 4)}${quality('Entorno', 73, 21, 6)}</div>`)}</div></div>
<div class="st-tablet st-ds">${rail(['target', 'agents', 'layers', 'infinity', 'shield', 'automation'], 'automation')}<div class="st-main">${head('infinity', false, 'Etapas del pipeline')}${tags(['Volumen', 'Calidad', 'Retrabajo'], 'Calidad')}${card('Calidad por etapa', `<div class="st-stack">${quality('Análisis', 94, 4, 2)}${quality('Desarrollo', 89, 7, 4)}${quality('Pruebas', 81, 14, 5)}${quality('Entorno', 73, 21, 6)}</div>`)}${card('Ejecuciones por repositorio', `${pair('servicio-pedidos', '96')}${pct([80, VIOLET])}`)}</div></div>
<div class="st-phone st-ds">${status}<div class="st-main">${head('automation', false, 'Uso')}${card('Ejecuciones', `${metric('284', 'en 21 días')}<div class="st-gap">${runs(RUNS.slice(8), 160, 80)}</div>`)}${card('Resumen', stats([['Convergencia', '43%', 'completó el pipeline'], ['Sin retrabajo', '54%', 'a la primera']]))}</div></div>`;

// ---- Modelos: entrenamiento automático ----
const VARS = [['frecuencia_compra', 100], ['antiguedad_meses', 80], ['ticket_promedio', 74], ['canal_contacto', 64], ['region', 53], ['reclamos_90d', 44], ['plan_actual', 38], ['uso_app', 31]];
const importance = (n) => `<ul class="st-imp">${VARS.slice(0, n).map(([t, v]) => `<li>${pair(t, (v / 100).toFixed(2).replace('.', ','))}${pct([v, '#5AAEDE'])}</li>`).join('')}</ul>`;
/** Dispersión determinista: el error de validación baja con las iteraciones. */
function scatter(w, h, n) {
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let dots = ''; let best = 1; let line = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1); const base = 0.16 + 0.68 * Math.exp(-3.4 * t);
    const v = Math.min(0.97, base + rnd() * rnd() * 0.38); best = Math.min(best, base + 0.02);
    const x = (6 + t * (w - 12)).toFixed(1);
    dots += `<circle cx="${x}" cy="${(h - v * h).toFixed(1)}" r="2.3"/>`;
    line += `${i ? 'L' : 'M'}${x},${(h - best * h).toFixed(1)}`;
  }
  return `<svg class="st-bars" viewBox="0 0 ${w} ${h}"><g stroke="#E3EAF3">${[0.25, 0.5, 0.75].map((g) => `<line x1="0" x2="${w}" y1="${h * g}" y2="${h * g}"/>`).join('')}</g><g fill="#5AAEDE" fill-opacity=".65">${dots}</g><path d="${line}" fill="none" stroke="#1E3660" stroke-width="2"/></svg>`;
}
const dial = (v, label) => { const len = 2 * Math.PI * 42; return `<div><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42" stroke-dasharray="${((len * v) / 10).toFixed(1)} ${len.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="61" text-anchor="middle">${v}</text></svg>${esc(label)}</div>`; };
const models = () => `<div class="st-desktop st-ml">${rail(['layers', 'target', 'spark', 'doc', 'users'], 'spark')}<div class="st-main">${head('spark', false, 'Experimento: fuga de clientes')}
<div class="st-r2">${card('Datos de entrenamiento', `<ul class="st-facts">${[['15 mil', 'Filas'], ['105', 'Columnas'], ['13', 'Descartadas'], ['Sí', 'Validación'], ['fuga', 'Objetivo'], ['2', 'Clases'], ['18%', 'Frecuencia'], ['Sí', 'Prueba']].map(([a, b]) => `<li><small>${b}</small>${a}</li>`).join('')}</ul>`)}${card('Estado: completado', `<ul class="st-acts">${['Interpretar el modelo', 'Evaluar con otros datos', 'Descargar predicciones', 'Ver resumen'].map((t) => `<li>${t}${icon('arrow')}</li>`).join('')}</ul>`)}</div>
<div class="st-r2">${card('Iteraciones · error de validación', `<div class="st-between"><p class="st-v">0,1155</p>${tags(['Error', 'ROC', 'Lift'], 'Error')}</div>${scatter(400, 170, 150)}`)}${card('Importancia de variables', importance(7))}</div></div></div>
<div class="st-tablet">${rail(['layers', 'target', 'spark', 'doc', 'users'], 'target')}<div class="st-main">${head('target', false, 'Configuración')}${card('Ajustes del experimento', `<div class="st-dials">${dial(7, 'Precisión')}${dial(5, 'Tiempo')}</div>${tags(['Clasificación', 'Reproducible'], 'Clasificación')}`)}${card('Recursos', `${pair('CPU', '')}${pct([64])}<div class="st-gap">${pair('Memoria', '')}${pct([42, '#5AAEDE'])}</div>`)}${card('Registro', code(`Preparación de datos    [u]44,5 s[/u]
Ajuste de modelos       [u]12,8 min[/u]
Selección de variables  [u]9,6 min[/u]
Validación              [u]0,1155[/u]`))}</div></div>
<div class="st-phone">${status}<div class="st-main">${head('spark', false, 'Modelo')}${card('Error de validación', `${metric('0,1155', 'mejor modelo')}<div class="st-gap">${scatter(160, 80, 60)}</div>`)}${card('Variables', importance(6))}</div></div>`;

// ---- Servidores: consola web ----
const TERM = `[b][admin@servidor-01 ~]$[/b] ls -l
total 8
-rw-r-----. 1 admin admin 1357 dic 28 10:47 respaldo.cfg
[b][admin@servidor-01 ~]$[/b] systemctl status api-pedidos
[u]●[/u] api-pedidos.service - API de pedidos
   Loaded: loaded (/etc/systemd/system/api-pedidos.service)
   Active: [u]active (running)[/u] desde hace 25 min
 Main PID: 6606 (api-pedidos)
    Tasks: 4 (limit: 8291)
   Memory: 86.9M
   CGroup: /system.slice/api-pedidos.service

dic 28 10:50:23 servidor-01 systemd[1]: Iniciando API de pedidos
dic 28 10:50:23 servidor-01 systemd[1]: [u]API de pedidos iniciada[/u]
dic 28 10:50:30 servidor-01 api[6606]: certificado TLS cargado
dic 28 10:50:31 servidor-01 api[6606]: 12 conexiones activas
dic 28 10:51:02 servidor-01 api[6606]: control de estado correcto
[b][admin@servidor-01 ~]$[/b] `;
const servers = () => `<div class="st-desktop st-srv"><div class="st-bar"><i></i><i></i><i></i><p>${icon('shield')}https://servidor-01.local/sistema/terminal</p></div>
<div class="st-side"><p class="st-proj"><b>01</b><span>servidor-01<small>Producción</small></span></p>${list([['server', 'Sistema'], ['doc', 'Registros'], ['globe', 'Redes'], ['users', 'Cuentas'], ['automation', 'Servicios'], ['layers', 'Aplicaciones'], ['alert', 'Diagnóstico'], ['shield', 'Seguridad'], ['infinity', 'Actualizaciones'], ['code', 'Terminal']], 'Terminal', 'st-boards')}</div>
<div class="st-edit"><p class="st-thead">admin@servidor-01: ~</p>${code(TERM)}</div></div>
<div class="st-tablet">${rail(['server', 'doc', 'globe', 'users', 'automation', 'shield'], 'server')}<div class="st-main">${head('server', false, 'Sistema')}<div class="st-r3">${card('CPU', `${metric('34%', '8 núcleos')}${area([22, 30, 26, 41, 35, 44, 31, 34], 100)}`, 'st-flush')}${card('Memoria', `${metric('11,8 GB', 'de 32 GB')}${area([9, 10, 10, 11, 11, 12, 12, 11.8], 100, '#AEB9F2')}`, 'st-flush')}</div>${card('Registro reciente', code(`10:50:23  [u]API de pedidos iniciada[/u]
10:50:30  certificado TLS cargado
10:51:02  control de estado correcto
10:55:00  respaldo programado [u]listo[/u]`))}${card('Almacenamiento', `${pair('/datos · 412 GB de 1 TB', '')}${pct([41])}`)}</div></div>
<div class="st-phone">${status}<div class="st-main">${head('server', false, 'Servidores')}${card('Activos', metric('24 de 24', 'en línea', '100%'))}${card('Servicios', states([['api-pedidos', 'Activo · 25 min'], ['base-datos', 'Activo · 41 días'], ['respaldos', 'Activo · 41 días'], ['monitoreo', 'Activo · 12 días'], ['actualizaciones', '2 pendientes', 'warn']]))}</div></div>`;

const SCENES = [['Operaciones', operations], ['Desarrollo', development], ['DevSense', devsense], ['Modelos de IA', models], ['Servidores', servers]];

export const heroStage = () => `<figure class="stage" data-stage><div class="st-tabs" role="group" aria-label="Elegir la pantalla ilustrativa">${SCENES.map(([t], i) => `<button type="button" data-scene="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}<button type="button" class="st-pause" aria-label="Pausar la alternancia de pantallas"><i></i></button></div>
<div class="st-box" aria-hidden="true">${SCENES.map(([, scene], i) => `<div class="st-scene${i ? '' : ' on'}">${scene()}</div>`).join('')}</div><figcaption>Interfaz ilustrativa · datos de ejemplo</figcaption></figure>`;
