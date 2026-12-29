// Pantalla del Copilot de Intellicore Agents Platform, recreada en HTML con datos de ejemplo (portada).
// Decorativa: va con aria-hidden. Todo se mide en em, y el tamaño base depende del ancho del panel (CSS .cp).
import { esc, icon } from './html.mjs';

const nav = [['home', 'Inicio'], ['agents', 'Agentes'], ['bot', 'Copilot'], ['pulse', 'Ejecuciones'], ['flask', 'Pruebas'], ['sliders', 'Administración']];
const chats = [['Resumen de hoy', 'Hoy, 09:05'], ['Crear agente de tareas', 'Hoy, 08:40'], ['Alertas abiertas', 'Ayer, 17:20'], ['Agentes activos', 'Ayer, 11:02'], ['Informe semanal', 'Lunes, 10:15']];
const fields = [['Rol', 'solo_lectura'], ['Nombre', 'Agente de tareas'], ['Herramientas', 'buscar_tareas, ver_detalle, ver_alertas']];

export const copilotScreen = () => `<div class="cp" aria-hidden="true">
<div class="cp-side"><p class="cp-brand"><i>${icon('agents')}</i><span><b>Intellicore</b>Agents Platform</span></p><p class="cp-k">Plataforma</p>
<ul>${nav.map(([ic, t]) => `<li${t === 'Copilot' ? ' class="on"' : ''}>${icon(ic)}${esc(t)}</li>`).join('')}</ul>
<p class="cp-user">Operación<em>Admin</em></p></div>
<div class="cp-main"><p class="cp-bar"><b>Copilot</b><span>Espacio: Operación${icon('chevron')}</span></p>
<div class="cp-cols"><div class="cp-list"><p class="cp-new">${icon('plus')}Nueva conversación</p><p class="cp-k">Conversaciones</p><p class="cp-find">${icon('search')}Buscar</p>
<ul>${chats.map(([t, h], i) => `<li${i === 1 ? ' class="on"' : ''}>${esc(t)}<small>${esc(h)}</small></li>`).join('')}</ul></div>
<div class="cp-chat"><p class="cp-msg">Crea un agente de solo lectura que responda por chat sobre el estado de las tareas y propón el borrador inactivo.</p>
<p class="cp-op">${icon('check')}Herramientas de lectura elegidas</p><p class="cp-op">${icon('check')}Borrador redactado</p>
<div class="cp-ask"><p><b>Aprobación pendiente</b><span>Crear agente</span></p><dl>${fields.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
<p class="cp-in">${icon('clip')}<span>Escribe un mensaje al copiloto…</span><i>${icon('send')}</i></p></div></div></div></div>`;
