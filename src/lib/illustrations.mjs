// Ilustraciones SVG generadas: retratos de ejemplo (equipo) y ciudades (oficinas).
// Son marcadores visuales: se reemplazan por fotografías reales en src/assets/img/equipo y /oficinas.

export function avatarSvg(i) {
  const skins = ['#F1C7A5', '#D9A47E', '#B97B56', '#8D5A3B', '#E8B896', '#C98E6A'];
  const hairs = ['#2B1D16', '#4A2F22', '#1C1C24', '#6B4A2F', '#2E2A28', '#7A5A3A'];
  const bgs = [['#1E3660', '#2F6BB3'], ['#12264A', '#5AAEDE'], ['#1C2E66', '#7F8FE0'], ['#173462', '#4878BA'], ['#0F2346', '#5886C5'], ['#1E3660', '#8FC3EA']];
  const shirts = ['#DCEEFA', '#FFFFFF', '#C9D6EA', '#8FC3EA', '#E8EFF7', '#AEB9F2'];
  const s = skins[i % 6], h = hairs[(i * 5) % 6], [b1, b2] = bgs[i % 6], sh = shirts[(i * 2) % 6];
  const long = i % 2 === 0;
  const hair = long
    ? `<path d="M118 92c0-34 22-56 62-56s62 22 62 56v64c0 10-6 18-14 20V112c-18 0-44-6-60-24-8 14-24 22-36 24v64c-8-2-14-10-14-20V92z" fill="${h}"/>`
    : `<path d="M122 104c-4-38 18-66 58-66 42 0 64 26 60 66-6-16-20-26-40-28-14 10-40 12-62 6-8 6-14 14-16 22z" fill="${h}"/>`;
  const glasses = i % 3 === 2 ? `<g fill="none" stroke="#12264A" stroke-width="3"><rect x="146" y="112" width="28" height="20" rx="6"/><rect x="186" y="112" width="28" height="20" rx="6"/><path d="M174 120h12"/></g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient></defs><rect width="360" height="360" fill="url(#b)"/><g stroke="#fff" stroke-opacity=".14" stroke-width="1.2" fill="none"><path d="M0 280L120 200 240 240 360 150"/><path d="M0 320L140 250 260 290 360 220"/></g><g fill="#fff" fill-opacity=".25"><circle cx="120" cy="200" r="3"/><circle cx="240" cy="240" r="3"/><circle cx="300" cy="186" r="3"/></g>
<path d="M70 360c6-70 50-104 110-104s104 34 110 104z" fill="${sh}"/><path d="M156 230h48v34c0 14-10 24-24 24s-24-10-24-24z" fill="${s}"/><path d="M150 262c8 14 18 22 30 22s22-8 30-22l18 8c-10 22-28 36-48 36s-38-14-48-36z" fill="${b1}" fill-opacity=".35"/>
<ellipse cx="127" cy="132" rx="9" ry="14" fill="${s}"/><ellipse cx="233" cy="132" rx="9" ry="14" fill="${s}"/><ellipse cx="180" cy="128" rx="54" ry="64" fill="${s}"/><g fill="#12264A" fill-opacity=".8"><circle cx="160" cy="124" r="3.6"/><circle cx="200" cy="124" r="3.6"/></g>${hair}${glasses}<path d="M164 160c8 6 24 6 32 0" stroke="#7A4A34" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}

const tech = (c) => `<g stroke="${c}" stroke-opacity=".35" stroke-width="1.2" fill="none"><path d="M40 90L180 60 320 110 460 70 600 120 760 80"/><path d="M80 140L230 120 390 160 540 130 720 170"/></g><g fill="${c}">${[[180, 60], [320, 110], [460, 70], [600, 120], [230, 120], [390, 160], [540, 130]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 3 : 5}"/>`).join('')}</g>`;

export function citySvg(city) {
  const sky = '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1E3B"/><stop offset=".7" stop-color="#1E3660"/><stop offset="1" stop-color="#2F6BB3"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5AAEDE" stop-opacity=".9"/><stop offset="1" stop-color="#5AAEDE" stop-opacity=".2"/></linearGradient></defs><rect width="800" height="450" fill="url(#s)"/>';
  const windows = (x, y, w, h) => { let o = ''; for (let yy = y + 10; yy < y + h - 8; yy += 16) for (let xx = x + 8; xx < x + w - 8; xx += 14) if ((xx * 7 + yy * 3) % 5 > 1) o += `<rect x="${xx}" y="${yy}" width="5" height="7" fill="#8FC3EA" fill-opacity="${((xx + yy) % 3) * 0.2 + 0.3}"/>`; return o; };
  const b = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${450 - y}" fill="#12264A"/>${windows(x, y, w, h)}${extra}`;
  if (city === 'santiago') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">${sky}${tech('#8FC3EA')}
<path d="M0 300L90 210 150 240 240 150 300 190 380 120 450 170 520 110 600 180 680 140 800 220V450H0z" fill="#2A4877"/><path d="M220 168l20-18 16 14 18-8 10 12zM360 134l20-14 16 10 18-6zM500 124l20-14 14 10 16-4z" fill="#E8EFF7" fill-opacity=".85"/>
${b(60, 320, 70, 130)}${b(140, 290, 60, 160)}${b(420, 300, 80, 150)}${b(520, 330, 60, 120)}${b(600, 300, 70, 150)}${b(690, 340, 80, 110)}
<path d="M300 450V170l22-22h26l22 22v280z" fill="#173462"/>${windows(306, 176, 60, 270)}<path d="M318 148l17-30 17 30z" fill="#5AAEDE"/></svg>`;
  }
  if (city === 'bogota') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">${sky}${tech('#AEB9F2')}
<path d="M0 260C120 180 220 150 330 200 420 120 520 110 620 170 700 150 760 180 800 200V450H0z" fill="#2A4877"/><path d="M540 118l8-20 8 20z M548 98v-10" stroke="#E8EFF7" fill="#E8EFF7" stroke-width="2"/>
${b(40, 330, 80, 120)}${b(130, 300, 60, 150)}${b(200, 320, 70, 130)}${b(470, 310, 70, 140)}${b(550, 330, 60, 120)}${b(620, 290, 80, 160)}${b(710, 340, 70, 110)}
<path d="M300 450V150h70v300z" fill="#173462"/>${windows(300, 150, 70, 300)}<rect x="296" y="140" width="78" height="12" fill="#5AAEDE"/><path d="M380 450V230h60v220z" fill="#1E3660"/>${windows(380, 230, 60, 220)}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">${sky}${tech('#5AAEDE')}
<rect y="360" width="800" height="90" fill="url(#w)"/><g stroke="#DCEEFA" stroke-opacity=".35"><path d="M0 382h800M0 402h800M0 424h800"/></g>
<path d="M0 360V270C80 260 140 250 200 262 260 250 330 244 400 256V360z" fill="#2A4877"/>
${b(420, 230, 70, 130).replace(/height="\d+"/, 'height="130"')}${b(500, 200, 60, 160).replace(/height="\d+"/, 'height="160"')}${b(570, 250, 80, 110).replace(/height="\d+"/, 'height="110"')}${b(660, 220, 60, 140).replace(/height="\d+"/, 'height="140"')}${b(730, 260, 60, 100).replace(/height="\d+"/, 'height="100"')}
<path d="M60 262V200h10l4-30 4 30h10v62z" fill="#E8EFF7" fill-opacity=".8"/></svg>`;
}
