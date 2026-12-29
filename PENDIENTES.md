# Datos pendientes de confirmación por Intellicore

El sitio no muestra estos avisos; con `--show-pending` cada punto aparece con una nota amarilla «Pendiente de validación». Archivo a editar entre paréntesis.

## Contacto e institucional
1. Teléfono vigente de Santiago: +56 2 2400 9183 (página de contacto actual) o +56 2 2470 0000 (pie actual). (`site.mjs` → `offices`)
2. Dirección de Santiago: el sitio actual muestra Encomenderos 260, Cerro El Plomo 5855 y Cerro Colorado 5030. Se usa Cerro Colorado 5030, Of. 503. (`site.mjs`)
3. Lima: teléfono correcto (el publicado, +511 224 98481, tiene un dígito de más) y correo local. `intellicorelatam.com` no está registrado: mientras tanto se usa contacto@intellicore.cl. (`site.mjs`)
4. ~~URL de LinkedIn~~ Resuelto: https://www.linkedin.com/company/intellicore-cl (confirmada el 17/12/2026).
5. Número oficial de WhatsApp, si se quiere ese canal. Sin número, el botón no aparece. (`site.mjs` → `whatsapp`)
6. Qué describe la cifra «1.000+ nodos» del sitio actual. (`site.mjs` → `stats`)
7. RUT, razón social responsable y domicilio legal para la política de privacidad.

## Comercial
8. Autorización de uso de los 18 logos de clientes y de los 4 logos de clientes de DevSense (y si se agregan Carabineros, Entel y WOM, que la presentación menciona como clientes de DevSense).
9. Nivel de partnership vigente con cada fabricante (hoy se muestran sólo nombre y área, sin nivel).
10. Certificaciones corporativas: ISO 9001, CMMI y SecurityScorecard se retiraron por no tener respaldo (auditoría H2). Si existen certificados vigentes, entregar número y alcance.
11. Alcance del CyberSOC: horario de cobertura y SLA de respuesta.
12. Proveedores cloud y alcance del servicio IaaS que hoy aparece en el sitio.
13. Plazo de respuesta comprometido para las solicitudes del formulario (para la página de agradecimiento).
14. Nombre comercial definitivo y fecha pública de «Intellicore Agents Platform».

## Contenido
15. Casos de estudio: hoy hay **3 casos ficticios de demostración** (`demo: true`, rotulados «Caso de demostración», con `noindex` y fuera del sitemap). Reemplazarlos por casos reales con aprobación escrita del cliente y resultados verificables, y poner `demo: false`. (`portfolio.mjs`)
16. Equipo: hoy hay **6 perfiles ficticios de ejemplo** (`demo: true`, rotulados «Perfil de ejemplo», con fotografías de banco de imágenes de Pexels, que no corresponden a colaboradores). Reemplazarlos por personas reales con fotografía, especialidad, reseña, LinkedIn y autorización de cada una; también la foto del Gerente General. (`site.mjs` → `team`, fotos en `src/assets/img/equipo/`)
16b. Oficinas: las imágenes de Santiago, Bogotá y Lima son fotografías de Pexels de cada ciudad (`src/assets/img/oficinas/`). Pueden reemplazarse por fotografías propias de cada oficina.
16c. Marca: el logo y el favicon nuevos se construyeron desde el SVG entregado (`src/assets/img/brand/`). El favicon original usaba la fuente «Codec Cold Trial», no disponible, por lo que se redibujó con los trazos del logo: validar con el área de marca.
17. Revisión, autoría y fechas reales de los 11 artículos heredados del prototipo. (`articles.mjs`, luego `articlesDraft = false`)
18. Revisión legal del texto de la política de privacidad (Ley 19.628 y Ley 21.719).

## Configuración técnica (equipo de TI / hosting)
19. Casilla de destino del formulario y credenciales SMTP. (`intellicore-config.php`, fuera de `public_html`)
20. Desactivar el bloqueo de bots verificados en Sucuri (auditoría F2).
21. Registrar DMARC en intellicore.com.co (auditoría).
22. ID de Google Analytics 4 y banner de consentimiento, si se activará medición.
