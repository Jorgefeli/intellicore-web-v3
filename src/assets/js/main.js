// Intellicore v5 · JavaScript mínimo, sin dependencias. El sitio funciona sin JS (formulario incluido).
(function () {
  'use strict';
  var d = document, root = d.body.getAttribute('data-root') || '/', preview = d.body.getAttribute('data-mode') === 'preview';
  d.documentElement.classList.add('js');
  var link = function (p) { return preview ? root + p.replace(/^\//, '') + (/\.[a-z]+$/.test(p) ? '' : 'index.html') : p; };

  // Rutas antiguas del sitio Angular (#/desarrollo, etc.) → nuevas URLs
  var old = { desarrollo: 'soluciones/ingenieria-digital/', ingenieria: 'soluciones/ingenieria-digital/', automation: 'soluciones/automatizacion-inteligente/', cibersecurity: 'soluciones/ciberseguridad/', telecom: 'soluciones/infraestructura-ti/', hardware: 'soluciones/infraestructura-ti/', infraestructura: 'soluciones/infraestructura-ti/', iaas: 'soluciones/infraestructura-ti/', smartcity: 'soluciones/', contacto: 'contacto/' };
  var h = location.hash.match(/^#\/([a-z-]+)/);
  if (h && old[h[1]]) { location.replace(link('/' + old[h[1]])); return; }

  // Menú móvil y mega menú
  var menuBtn = d.querySelector('.menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', function () {
    var open = d.body.classList.toggle('nav-open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  d.querySelectorAll('.mega-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.closest('.has-mega'), open = li.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    d.querySelectorAll('.has-mega.open').forEach(function (li) { li.classList.remove('open'); li.querySelector('.mega-toggle').setAttribute('aria-expanded', 'false'); });
    if (d.body.classList.contains('nav-open')) { menuBtn.click(); menuBtn.focus(); }
  });
  d.addEventListener('click', function (e) {
    d.querySelectorAll('.has-mega.open').forEach(function (li) { if (!li.contains(e.target)) { li.classList.remove('open'); li.querySelector('.mega-toggle').setAttribute('aria-expanded', 'false'); } });
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', function (m) { if (m.matches && d.body.classList.contains('nav-open')) menuBtn.click(); });

  // Búsqueda del sitio
  var dlg = d.getElementById('search'), q = d.getElementById('q'), res = d.getElementById('search-results'), index = null;
  var norm = function (s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var term = norm(q.value.trim());
    if (term.length < 2 || !index) { res.innerHTML = ''; return; }
    var words = term.split(/\s+/);
    var hits = index.filter(function (it) { var t = norm(it.t + ' ' + it.d + ' ' + it.x); return words.every(function (w) { return t.indexOf(w) > -1; }); }).slice(0, 8);
    res.innerHTML = hits.length ? hits.map(function (it) { return '<li><a href="' + link(it.u) + '"><span class="k">' + esc(it.k) + '</span><br>' + esc(it.t) + '<small>' + esc(it.d) + '</small></a></li>'; }).join('') : '<li class="search-hint">Sin resultados para «' + esc(q.value) + '».</li>';
  }
  d.querySelectorAll('[data-search-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!dlg.showModal) { location.href = link('/contenido/'); return; }
      dlg.showModal(); q.focus();
      if (!index) fetch(root + 'assets/search-index.json').then(function (r) { return r.json(); }).then(function (j) { index = j; render(); }).catch(function () { res.innerHTML = '<li class="search-hint">No se pudo cargar el índice de búsqueda.</li>'; });
    });
  });
  if (q) q.addEventListener('input', render);
  if (dlg) dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  d.addEventListener('keydown', function (e) { var o = d.querySelector('[data-search-open]'); if ((e.metaKey || e.ctrlKey) && e.key === 'k' && dlg && o) { e.preventDefault(); o.click(); } });

  // Subnavegación e índice del artículo: resaltar la sección visible
  if ('IntersectionObserver' in window) {
    var navLinks = d.querySelectorAll('.subnav a, .toc a');
    if (navLinks.length) {
      var map = {};
      navLinks.forEach(function (a) { var id = a.getAttribute('href').slice(1); var el = d.getElementById(id); if (el) (map[id] = map[id] || []).push(a); });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { navLinks.forEach(function (a) { a.classList.remove('active'); }); (map[en.target.id] || []).forEach(function (a) { a.classList.add('active'); }); } });
      }, { rootMargin: '-30% 0px -60% 0px' });
      Object.keys(map).forEach(function (id) { io.observe(d.getElementById(id)); });
    }
    var rv = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    d.querySelectorAll('.section .sh, .sol-rows, .prod-panels, .why-list, .cards-3, .problems, .benefits, .apps, .feat, .flow, .layers').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal'); rv.observe(el); }
    });
  }

  // Volver arriba
  var hdr = d.querySelector('.site-header');
  if (hdr) { var onS = function () { hdr.classList.toggle('scrolled', window.scrollY > 12); }; onS(); window.addEventListener('scroll', onS, { passive: true }); }
  var top = d.querySelector('.to-top');
  if (top) window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 900); }, { passive: true });

  // Copiar enlace del artículo
  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () { b.setAttribute('aria-label', 'Enlace copiado'); b.style.color = '#1C7C4A'; });
    });
  });

  // Filtro y búsqueda de artículos (listado de contenido)
  var list = d.querySelector('[data-article-list]');
  if (list) {
    var input = d.querySelector('[data-article-search]'), empty = d.querySelector('[data-empty]');
    input.addEventListener('input', function () {
      var t = norm(input.value.trim()), n = 0;
      list.querySelectorAll('[data-text]').forEach(function (el) { var ok = !t || norm(el.getAttribute('data-text')).indexOf(t) > -1; el.hidden = !ok; if (ok) n++; });
      empty.hidden = n > 0;
    });
  }

  // Filtro de casos por sector
  var cf = d.querySelector('[data-case-filter]');
  if (cf) cf.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    cf.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var s = b.getAttribute('data-sector');
    d.querySelectorAll('.cases-grid [data-sector]').forEach(function (el) { el.hidden = s && el.getAttribute('data-sector') !== s; });
  });

  // Portada: escenas ilustrativas que se alternan solas; se detienen con el cursor encima y con movimiento reducido
  var stage = d.querySelector('[data-stage]');
  if (stage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var frames = Array.prototype.map.call(stage.querySelectorAll('.st-scene > div'), function (f) { return f.children; }), cur = 0, held = false;
    stage.addEventListener('mouseenter', function () { held = true; });
    stage.addEventListener('mouseleave', function () { held = false; });
    setInterval(function () {
      if (held || d.hidden) return;
      stage.classList.add('st-live');
      var next = (cur + 1) % frames[0].length;
      frames.forEach(function (panes) { panes[cur].classList.remove('on'); panes[next].classList.add('on'); });
      cur = next;
    }, 9000);
  }

  // Soluciones de la portada: el cuadro bajo el cursor (o el que se toca) abre su texto y su ilustración
  var sx = d.querySelector('[data-sx]');
  if (sx) {
    var sxBtns = sx.querySelectorAll('.sx-row button'), sxWait;
    var sxOpen = function (b) {
      var y = b.getBoundingClientRect().top;
      sxBtns.forEach(function (x) {
        x.setAttribute('aria-expanded', x === b);
        d.getElementById(x.getAttribute('aria-controls')).classList.toggle('on', x === b);
      });
      // En pantallas angostas, al cerrarse el texto anterior el cuadro tocado debe quedar en su lugar
      var dy = b.getBoundingClientRect().top - y;
      if (dy) window.scrollBy({ top: dy, behavior: 'instant' });
    };
    sxBtns.forEach(function (b) {
      b.addEventListener('click', function () { sxOpen(b); });
      b.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse' && window.innerWidth >= 1000) sxWait = setTimeout(function () { sxOpen(b); }, 90);
      });
      b.addEventListener('pointerleave', function () { clearTimeout(sxWait); });
    });
  }

  // Formulario de contacto: validación, envío real y estados. Nunca muestra éxito sin confirmación del servidor.
  var form = d.getElementById('contact-form');
  if (!form) return;
  var endpoint = form.getAttribute('data-endpoint'), status = form.querySelector('.form-status');
  var params = new URLSearchParams(location.search), area = params.get('area');
  if (area && form.area.querySelector('option[value="' + area.replace(/[^a-z-]/g, '') + '"]')) form.area.value = area;
  form.origen.value = (document.referrer || '').slice(0, 200);
  if (params.get('error')) setTimeout(function () { show('bad', 'Su solicitud anterior no pudo enviarse. Revise los datos e intente nuevamente, o escríbanos a <a href="mailto:contacto@intellicore.cl">contacto@intellicore.cl</a>.'); }, 0);
  fetch(endpoint + '?token=1', { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (!j) return; if (j.token) form.token.value = j.token; if (j.turnstile) loadTurnstile(j.turnstile); })
    .catch(function () { /* sin endpoint disponible: el envío informará el error */ });

  function loadTurnstile(key) {
    var box = form.querySelector('[data-turnstile]'); box.hidden = false; box.setAttribute('data-sitekey', key);
    var s = d.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'; s.async = true; d.head.appendChild(s);
  }
  var rules = {
    nombre: function (v) { return v.length >= 2 || 'Ingrese su nombre y apellido.'; },
    empresa: function (v) { return v.length >= 2 || 'Ingrese el nombre de su empresa u organización.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Ingrese un correo válido, por ejemplo nombre@empresa.cl.'; },
    cargo: function (v) { return v.length >= 2 || 'Indique su cargo.'; },
    area: function (v) { return !!v || 'Seleccione un área de interés.'; },
    telefono: function (v) { return !v || /^[+\d][\d\s().-]{6,}$/.test(v) || 'Ingrese un teléfono válido o deje el campo vacío.'; },
    mensaje: function (v) { return v.length >= 10 || 'Cuéntenos brevemente qué necesita (mínimo 10 caracteres).'; },
    consentimiento: function (v, el) { return el.checked || 'Debe aceptar la política de privacidad para enviar la solicitud.'; },
  };
  function check(name) {
    var el = form.elements[name], v = (el.value || '').trim(), r = rules[name](v, el), e = d.getElementById('e-' + name);
    var ok = r === true; el.setAttribute('aria-invalid', !ok); if (e) e.textContent = ok ? '' : r;
    if (!ok) el.setAttribute('aria-describedby', 'e-' + name + (name === 'email' ? ' h-email' : '')); return ok;
  }
  Object.keys(rules).forEach(function (n) {
    var el = form.elements[n];
    el.addEventListener('blur', function () { if (el.value && el.type !== 'checkbox') check(n); });
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function () { if (el.getAttribute('aria-invalid') === 'true') check(n); });
  });
  function show(kind, html) { status.className = 'form-status ' + kind; status.innerHTML = html; status.focus(); }
  var mail = 'contacto@intellicore.cl';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { form.elements[bad[0]].focus(); show('bad', 'Revise los campos marcados para continuar.'); return; }
    form.classList.add('is-sending'); status.className = 'form-status'; status.textContent = '';
    var fallback = ' Si el problema persiste, escríbanos a <a href="mailto:' + mail + '">' + mail + '</a>.';
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json', 'X-Requested-With': 'fetch' }, credentials: 'same-origin' })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (x) {
        form.classList.remove('is-sending');
        if (x.ok && x.j && x.j.ok === true) { form.reset(); location.href = link('/contacto/gracias/'); return; }
        if (x.j && x.j.errors) Object.keys(x.j.errors).forEach(function (n) { var e2 = d.getElementById('e-' + n); if (e2) { e2.textContent = x.j.errors[n]; form.elements[n].setAttribute('aria-invalid', 'true'); } });
        show('bad', esc((x.j && x.j.message) || 'No pudimos enviar su solicitud (error ' + x.status + ').') + fallback);
      })
      .catch(function () { form.classList.remove('is-sending'); show('bad', 'No pudimos conectar con el servidor y su solicitud no fue enviada.' + fallback); });
  });
})();
