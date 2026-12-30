# Intellicore · sitio web v5

> La v5 parte de una copia exacta de la v4 (28/12/2026). La v4 queda intacta en `intellicore-web-v4/` y en el commit `93fcb2f` de este repositorio.

Sitio corporativo de Intellicore (intellicore.cl): **sitio estático multipágina** generado por un script Node sin
dependencias, con un **endpoint PHP** para el formulario de contacto. Pensado para el hosting actual
(GoDaddy cPanel detrás de Sucuri), sin servicios nuevos que contratar.

## Por qué cambió la tecnología

| v2 (prototipo) | v3 | Motivo |
|---|---|---|
| Un único HTML de 1,5 MB (SPA con esbuild) | 32 páginas HTML reales | El sitio actual y la v2 usan rutas con `#`: Google sólo indexa la portada (auditoría F1). |
| Rutas `#soluciones--ia` | URLs reales `/soluciones/ciberseguridad/` | SEO, enlaces compartibles, canonical y sitemap. |
| Formulario que sólo valida | `/api/contacto.php` envía el correo | Falla crítica E1 de la auditoría. |
| Fuentes e imágenes en base64 | Archivos separados con caché larga | LCP móvil (auditoría B1–B4). |
| Requiere JavaScript para ver contenido | Todo el contenido en HTML; JS mínimo (≈11 KB) | Indexabilidad, accesibilidad y rendimiento. |

Se conservan de la v2 los tokens de marca (colores, Montserrat), los logos, las capturas y el contenido
verificado. El código de la v2 queda en `_base-v2/` para referencia.

## Comandos

```bash
node src/build.mjs                # producción, sin avisos internos → dist/
node src/build.mjs --show-pending # igual, con los avisos amarillos de datos por validar (revisión interna)
node src/build.mjs --preview      # versión navegable con doble clic, enlaces relativos → preview/
cd dist && php -S 127.0.0.1:8080  # servidor local con PHP para probar el formulario
npm install && npm test           # recorrido automático (requiere Chrome: CHROME=/ruta/a/chrome)
```

No hace falta `npm install` para construir: el build sólo usa Node 18+.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Cifras, oficinas, teléfonos, correo, LinkedIn, WhatsApp | `src/data/site.mjs` (`site`) |
| Menú principal | `src/data/site.mjs` (`nav`) |
| Clientes por sector y matriz de alianzas | `src/data/site.mjs` (`clientSectors`, `alliances`) |
| Equipo | `src/data/site.mjs` (`team`) |
| Categorías de contenido y áreas del formulario | `src/data/site.mjs` (`categories`, `interestAreas`) |
| Las 4 áreas de solución (textos, servicios, FAQ, SEO) | `src/data/solutions.mjs` |
| DevSense y Agents Platform | `src/lib/pages-products.mjs` y `products` en `src/data/solutions.mjs` |
| Artículos | `src/data/articles.mjs` |
| Casos de estudio | `src/data/portfolio.mjs` (genera `/portafolio/<slug>/`) |
| Estilos | `src/assets/css/main.css` |
| Comportamiento (menú, búsqueda, formulario) | `src/assets/js/main.js` |
| Plantillas | `src/lib/*.mjs` |

### Publicar un artículo

Agregue un objeto a `src/data/articles.mjs` con `slug`, `title`, `excerpt` (meta descripción, 120–160
caracteres), `date` (AAAA-MM-DD), `author`, `categories` (slugs de `categories`), `solution` (slug de la solución
relacionada, para el CTA) y `body` (lista de bloques `["h2", …]`, `["p", …]`, `["ul", [...]]`, `["ol", [...]]`,
`["quote", …]`, `["callout", …]`). El build genera la URL, el índice, la portada SVG, los datos estructurados
`Article`, los relacionados y la entrada del sitemap. Cuando los artículos estén revisados, cambie
`articlesDraft` a `false`.

En el teléfono y la tableta (menos de 1000 px), el índice («En este artículo») y los datos («Informaciones») de cada
artículo se abren con un toque, y «Compartir» queda siempre a la vista antes del texto.

### Publicar un caso de estudio

Agregue el caso en `src/data/portfolio.mjs` con `approved: true` **sólo con autorización escrita del cliente**. Los 3 casos actuales son ficticios (`demo: true`): se publican rotulados, con `noindex` y fuera del sitemap; elimínelos o reemplácelos antes de la publicación oficial.

Los mockups de interfaz (consolas, dashboards, gráficos) se generan en `src/lib/mockups.mjs` como HTML + SVG, sin imágenes, y se rotulan «Interfaz ilustrativa · datos de ejemplo». Las fotografías de equipo y oficinas están en `src/assets/img/equipo/` y `src/assets/img/oficinas/`; para usar fotografías propias, reemplace esos archivos.

## Puesta en producción (cPanel)

1. `node src/build.mjs` y suba el **contenido** de `dist/` a `public_html/` (incluye `.htaccess`, `api/` y
   `.well-known/`).
2. Copie `server/intellicore-config.example.php` como `/home/USUARIO/intellicore-config.php` (**fuera** de
   `public_html`) y complete destinatario, `secret` (64 caracteres aleatorios) y SMTP. Con PHP `mail()` los
   correos de hosting compartido suelen caer en spam: se recomienda SMTP autenticado de una casilla del dominio.
3. Pruebe el formulario en producción y confirme que el correo llega. Si el servidor no está configurado, el sitio
   **muestra un error y ofrece el correo directo**: nunca simula un envío exitoso.
4. En Sucuri: desactive el modo de emergencia DDoS para bots verificados (Googlebot, Bingbot), o agréguelos a la
   lista permitida (auditoría F2). Revise que Sucuri no reemplace los encabezados de `.htaccess`.
5. Envíe `https://intellicore.cl/sitemap.xml` en Google Search Console.
6. Revise el dominio canónico en `.htaccess` y en `site.baseUrl` (hoy: `https://intellicore.cl`, sin www).
7. Las rutas antiguas `#/desarrollo`, `#/cibersecurity`, etc. se redirigen a las nuevas páginas desde el navegador.

## Seguridad

- Encabezados en `.htaccess`: HSTS, CSP sin scripts en línea, `X-Frame-Options`, `nosniff`, `Referrer-Policy`,
  `Permissions-Policy`, COOP. Se bloquean archivos ocultos y de configuración.
- Formulario: validación en navegador y servidor, honeypot, token de tiempo firmado (HMAC, 3 s a 2 h), límite de
  5 envíos por hora por IP, control de origen, filtrado de encabezados de correo, Turnstile opcional.
- Ninguna clave en el frontend: secretos y SMTP sólo en `intellicore-config.php`, fuera de la carpeta pública.
- El registro opcional del formulario no guarda datos personales (área y hash del correo).
- `/.well-known/security.txt` publicado.

## Pruebas realizadas (17/12/2026)

- 32 páginas recorridas en 375, 768, 1024 y 1440 px: 0 enlaces rotos, 0 errores de consola, 0 desbordes
  horizontales, un `h1` por página, títulos ≤ 70 y descripciones de 50–175 caracteres, JSON-LD válido.
- Formulario: envío real hasta un servidor SMTP de prueba, redirección a `/contacto/gracias/`, y rechazo correcto
  de honeypot, token falso o ausente, validación, origen ajeno, límite por IP, servidor sin configurar (503) y
  SMTP caído (502), con mensaje de error visible en el navegador.
- Lighthouse móvil (servidor local sin compresión): rendimiento 99–100, accesibilidad 100, buenas prácticas 100,
  SEO 100 en portada, Agents Platform, contacto y un artículo.

## Marcadores «Pendiente de validación»

Los datos que Intellicore aún no confirmó están listados en `PENDIENTES.md`. El sitio ya no los marca; para ver
las notas amarillas en una revisión interna, construya con `--show-pending`. Resuélvalos antes de publicar en el dominio.


## Créditos de imágenes de ejemplo

La franja de clientes de la portada usa versiones en un solo gris (`src/assets/img/logos/clientes-gris/`, color `#707986` con transparencia). Al agregar un cliente, cree también la suya con el mismo nombre; si falta, se muestra el logo original desaturado.

Las fotografías de los perfiles de ejemplo del equipo (`src/assets/img/equipo/ejemplo-1..6.webp`) provienen de Pexels (licencia Pexels: uso gratuito, sin atribución obligatoria) y **no corresponden a colaboradores de Intellicore**. Deben reemplazarse por fotografías reales antes de publicar.

- ejemplo-1 (Camila Rojas): https://www.pexels.com/photo/1181686/
- ejemplo-2 (Andrés Molina): https://www.pexels.com/photo/3778603/
- ejemplo-3 (Valentina Paredes): https://www.pexels.com/photo/1181690/
- ejemplo-4 (Diego Fuentes): https://www.pexels.com/photo/3785079/
- ejemplo-5 (Mariana Gómez): https://www.pexels.com/photo/733872/
- ejemplo-6 (Javier Quispe): https://www.pexels.com/photo/220453/

Fotografías de las oficinas (`src/assets/img/oficinas/`), también de Pexels:

- santiago: https://www.pexels.com/photo/gran-torre-in-santiago-de-chile-19821189/
- bogota: https://www.pexels.com/photo/skyscrapers-in-bogota-downtown-19676357/
- lima: https://www.pexels.com/photo/scenic-view-of-the-coastline-of-lima-peru-22484275/

Fotografías de los casos de demostración (`src/assets/img/casos/`), de Pexels:

- sd-wan-operador-telecomunicaciones: https://www.pexels.com/photo/cables-connected-on-server-2881229/
- cybersoc-xdr-banca: https://www.pexels.com/photo/a-man-looking-at-a-computer-screen-with-data-6963944/
- automatizacion-ia-mineria: https://www.pexels.com/photo/massive-mining-truck-in-open-pit-quarry-33774180/

Las fotografías de las tarjetas de «Contenido» de la portada y de «Siga leyendo» en los artículos (`src/assets/img/articulos/`, 720 × 936, una por artículo) también son de Pexels (misma licencia) y son ilustrativas:

- agentes-ia-en-su-infraestructura: https://www.pexels.com/photo/8386440/
- devsense-desarrollo-autonomo: https://www.pexels.com/photo/546819/
- automl-que-es: https://www.pexels.com/photo/5380642/
- ciclo-de-vida-proyecto-ti: https://www.pexels.com/photo/3183197/
- ams-dtm-llave-en-mano: https://www.pexels.com/photo/3861958/
- edge-ai-borde-de-la-red: https://www.pexels.com/photo/257736/
- rpa-ipa-bpa-diferencias: https://www.pexels.com/photo/8439093/
- xdr-cybersoc-ia: https://www.pexels.com/photo/5380664/
- sase-sd-wan: https://www.pexels.com/photo/2881232/
- modelos-ia-open-weight: https://www.pexels.com/photo/3520692/
- hardware-pre-owned: https://www.pexels.com/photo/1148820/

Las mismas fotografías, en formato horizontal, están en `src/assets/img/destacados/` para los tres artículos destacados de la página Contenido y, en formato cuadrado, en `src/assets/img/articulos-lista/` para la lista de artículos y, en 2000 × 800, en `src/assets/img/articulos-portada/` para la portada de cada artículo. Para cambiar esos artículos, edite la lista `featured` de `src/lib/featured.mjs`.
