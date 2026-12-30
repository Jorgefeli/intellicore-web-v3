// Prueba automatizada: recorre el sitio servido en BASE, valida enlaces internos, errores de consola,
// desborde horizontal en 4 anchos y metadatos SEO básicos. Uso: BASE=http://127.0.0.1:8080 node tests/check.mjs
import puppeteer from 'puppeteer-core';
const BASE = process.env.BASE || 'http://127.0.0.1:8080';
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const widths = [375, 768, 1024, 1440];
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const seen = new Set(['/']); const queue = ['/']; const problems = []; const linkStatus = new Map();
const page = await browser.newPage();
const consoleErr = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErr.push(`${page.url()} :: ${m.text()}`); });
page.on('pageerror', (e) => consoleErr.push(`${page.url()} :: ${e.message}`));
while (queue.length) {
  const p = queue.shift();
  const r = await page.goto(BASE + p, { waitUntil: 'networkidle0' });
  if (!r || r.status() !== 200) { problems.push(`${p}: HTTP ${r && r.status()}`); continue; }
  const info = await page.evaluate(() => ({
    title: document.title, desc: document.querySelector('meta[name=description]')?.content || '',
    canon: document.querySelector('link[rel=canonical]')?.href || '', h1: document.querySelectorAll('h1').length,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    imgsNoAlt: [...document.querySelectorAll('img:not([alt])')].length,
    ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
    anchors: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter(Boolean),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { JSON.parse(s.textContent); return true; } catch { return false; } }),
  }));
  if (!info.title || info.title.length > 75) problems.push(`${p}: title length ${info.title.length}`);
  if (info.desc.length < 50 || info.desc.length > 175) problems.push(`${p}: description length ${info.desc.length}`);
  if (info.h1 !== 1) problems.push(`${p}: ${info.h1} h1`);
  if (info.imgsNoAlt) problems.push(`${p}: ${info.imgsNoAlt} img sin alt`);
  if (info.ld.includes(false)) problems.push(`${p}: JSON-LD inválido`);
  const dup = info.ids.filter((x, i) => info.ids.indexOf(x) !== i); if (dup.length) problems.push(`${p}: ids duplicados ${dup}`);
  for (const a of info.anchors) if (!info.ids.includes(a) && a !== 'main') problems.push(`${p}: ancla rota #${a}`);
  for (const href of info.links) {
    if (/^(mailto:|tel:|#)/.test(href)) continue;
    if (/^https?:/.test(href)) { if (!linkStatus.has(href)) linkStatus.set(href, p); continue; }
    const u = new URL(href, BASE + p); const path = u.pathname;
    if (!seen.has(path) && !/\.(xml|php|svg|webp|png|json|txt)$/.test(path)) { seen.add(path); queue.push(path); }
    if (/\.(xml|php)$/.test(path) && !linkStatus.has(path)) linkStatus.set(path, p);
  }
  for (const w of widths) {
    await page.setViewport({ width: w, height: 900 });
    const over = await page.evaluate(() => { const W = document.documentElement.clientWidth; return [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > W + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.table-wrap,.subnav,.code-card,.main-nav,.hp,.skip,.sr-only,.trust-view,.nw-track,.chips-cat,.ds-stage,.post-bg'); }).slice(0, 3).map((e) => e.tagName + '.' + e.className); });
    if (over.length) problems.push(`${p} @${w}: desborde ${over.join(', ')}`);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (wide > 1) problems.push(`${p} @${w}: la página se desplaza ${wide}px en horizontal`);
  }
  await page.setViewport({ width: 1440, height: 900 });
}
for (const [href, from] of linkStatus) {
  if (/^https?:/.test(href) && !href.startsWith(BASE)) continue;
  const r = await fetch(new URL(href, BASE)); if (r.status >= 400) problems.push(`${from}: enlace ${href} → ${r.status}`);
}
console.log(`Páginas recorridas: ${seen.size}`);
console.log(`Enlaces externos (no verificados aquí): ${[...linkStatus.keys()].filter((h) => /^https?:/.test(h)).length}`);
console.log(consoleErr.length ? `Errores de consola:\n${consoleErr.join('\n')}` : 'Errores de consola: 0');
console.log(problems.length ? `Problemas (${problems.length}):\n${problems.join('\n')}` : 'Problemas: 0');
await browser.close();
