// Build del sitio Intellicore v5. Sin dependencias: `node src/build.mjs [--preview] [--show-pending] [--out=dist]`
import { mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { cfg, setCurrent } from './lib/html.mjs';
import { sprite } from './lib/icons.mjs';
import { site, categories } from './data/site.mjs';
import { solutions, products } from './data/solutions.mjs';
import { articles } from './data/articles.mjs';
import { cases } from './data/portfolio.mjs';
import { home, solutionsIndex, solutionPage } from './lib/pages-solutions.mjs';
import { devsense, agents } from './lib/pages-products.mjs';
import { contentIndex, categoryPage, articlePage, coverSvg } from './lib/pages-content.mjs';
import { portfolio, casePage, teamPage, contactPage, thanksPage, privacyPage, notFound } from './lib/pages-other.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
cfg.mode = args.includes('--preview') ? 'preview' : 'prod';
cfg.showPending = args.includes('--show-pending'); // avisos internos de validación: ocultos salvo que se pidan
cfg.noindexAll = args.includes('--noindex'); // demo pública (p. ej. GitHub Pages): ninguna página se indexa
const out = resolve(root, (args.find((a) => a.startsWith('--out=')) || `--out=${cfg.mode === 'preview' ? 'preview' : 'dist'}`).slice(6));

const css = readFileSync(join(root, 'src/assets/css/main.css'), 'utf8');
const js = readFileSync(join(root, 'src/assets/js/main.js'), 'utf8');
cfg.version = createHash('sha1').update(css + js).digest('hex').slice(0, 8);

rmSync(out, { recursive: true, force: true });
// Copia recursiva simple (evita cpSync, que falla en algunas carpetas montadas o sincronizadas).
const copyDir = (from, to) => { mkdirSync(to, { recursive: true }); for (const f of readdirSync(from)) { if (f === '.DS_Store') continue; const a = join(from, f), b = join(to, f); if (statSync(a).isDirectory()) copyDir(a, b); else writeFileSync(b, readFileSync(a)); } };
const write = (p, content) => { const f = join(out, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };

// Minificación conservadora (sin dependencias).
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/:\s+/g, ':').replace(/;}/g, '}').trim();
const minJs = (s) => s.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');

// Recursos estáticos
copyDir(join(root, 'src/assets/img'), join(out, 'assets/img'));
copyDir(join(root, 'src/assets/fonts'), join(out, 'assets/fonts'));
write('assets/css/main.css', minCss(css));
write('assets/js/main.js', minJs(js));
write('assets/icons.svg', sprite());
for (const a of articles) write(`assets/img/contenido/${a.slug}.svg`, coverSvg(a));

// Páginas
const pages = [];
const page = (path, render, { priority = 0.6, index = true } = {}) => {
  const file = path.endsWith('.html') ? path : `${path}index.html`;
  setCurrent(path); // los enlaces relativos (modo preview) se calculan desde esta página
  write(file, render());
  if (index) pages.push({ path, priority });
};
page('/', () => home(), { priority: 1 });
page('/soluciones/', () => solutionsIndex(), { priority: 0.9 });
for (const s of solutions) page(`/soluciones/${s.slug}/`, () => solutionPage(s), { priority: 0.9 });
page('/soluciones/devsense/', () => devsense(), { priority: 0.9 });
page('/soluciones/agents-platform/', () => agents(), { priority: 0.9 });
page('/portafolio/', () => portfolio(), { priority: 0.7 });
for (const c of cases.filter((x) => x.approved)) page(`/portafolio/${c.slug}/`, () => casePage(c), { priority: 0.6, index: !c.demo });
page('/equipo/', () => teamPage(), { priority: 0.6 });
page('/contenido/', () => contentIndex(), { priority: 0.7 });
for (const c of categories) {
  const has = articles.some((a) => a.categories.includes(c.slug));
  page(`/contenido/categoria/${c.slug}/`, () => categoryPage(c), { priority: 0.4, index: has });
}
for (const a of articles) page(`/contenido/${a.slug}/`, () => articlePage(a), { priority: 0.6 });
page('/contacto/', () => contactPage(), { priority: 0.8 });
page('/contacto/gracias/', () => thanksPage(), { index: false });
page('/privacidad/', () => privacyPage(), { priority: 0.3 });
page('/404.html', () => notFound(), { index: false });

// Índice de búsqueda del sitio
const idx = [
  ...solutions.map((s) => ({ t: s.name, d: s.short, u: `/soluciones/${s.slug}/`, k: 'Solución', x: s.services.map((x) => x[0]).join(' ') })),
  ...Object.values(products).map((p) => ({ t: p.name, d: p.short, u: `/soluciones/${p.slug}/`, k: 'Plataforma', x: p.tag })),
  { t: 'Portfolio y alianzas', d: 'Cases, clientes y matriz de fabricantes.', u: '/portafolio/', k: 'Página', x: 'casos de estudio clientes alianzas partners fabricantes' },
  { t: 'Equipo', d: 'Liderazgo, áreas y oficinas.', u: '/equipo/', k: 'Página', x: 'oficinas santiago bogotá lima' },
  { t: 'Contacto', d: 'Solicite una reunión con un especialista.', u: '/contacto/', k: 'Página', x: 'reunión diagnóstico piloto cotización' },
  ...articles.map((a) => ({ t: a.title, d: a.excerpt, u: `/contenido/${a.slug}/`, k: 'Artículo', x: a.categories.join(' ') })),
];
write('assets/search-index.json', JSON.stringify(idx));

// SEO técnico
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${site.baseUrl}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', cfg.noindexAll ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /contacto/gracias/\n\nSitemap: ${site.baseUrl}/sitemap.xml\n`);
const expires = new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 19) + 'Z';
write('.well-known/security.txt', `Contact: mailto:${site.email}\nExpires: ${expires}\nPreferred-Languages: es, en\nCanonical: ${site.baseUrl}/.well-known/security.txt\n`);

// Servidor (Apache/cPanel) y endpoint del formulario
if (cfg.mode === 'prod') {
  writeFileSync(join(out, '.htaccess'), readFileSync(join(root, 'server/.htaccess')));
  copyDir(join(root, 'server/api'), join(out, 'api'));
}

const size = (d) => readdirSync(d).reduce((n, f) => { const p = join(d, f); const s = statSync(p); return n + (s.isDirectory() ? size(p) : s.size); }, 0);
console.log(`Build ${cfg.mode} → ${out}: ${pages.length} URLs indexables, ${(size(out) / 1024).toFixed(0)} KB, pendientes ${cfg.showPending ? 'visibles' : 'ocultos'}.`);
