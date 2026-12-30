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

  // Subnavegación: resaltar la sección visible
  if ('IntersectionObserver' in window) {
    var navLinks = d.querySelectorAll('.subnav a');
    if (navLinks.length) {
      var map = {};
      navLinks.forEach(function (a) { var id = a.getAttribute('href').slice(1); var el = d.getElementById(id); if (el) (map[id] = map[id] || []).push(a); });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { navLinks.forEach(function (a) { a.classList.remove('active'); }); (map[en.target.id] || []).forEach(function (a) { a.classList.add('active'); }); } });
      }, { rootMargin: '-30% 0px -60% 0px' });
      Object.keys(map).forEach(function (id) { io.observe(d.getElementById(id)); });
    }
    var rv = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    d.querySelectorAll('.section .sh, .sol-rows, .prod-panels, .hc-list, .cards-3, .problems, .benefits, .apps, .feat, .flow, .layers').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal'); rv.observe(el); }
    });
  }

  // Pie en teléfonos: cada categoría abre y cierra su lista
  d.querySelectorAll('.ft-title button').forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-expanded', b.closest('.ft-sec').classList.toggle('open'));
    });
  });

  // Volver arriba
  var hdr = d.querySelector('.site-header');
  if (hdr) { var onS = function () { hdr.classList.toggle('scrolled', window.scrollY > 12); }; onS(); window.addEventListener('scroll', onS, { passive: true }); }
  var top = d.querySelector('.to-top');
  if (top) window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 900); }, { passive: true });

  // Compartir el artículo: menú del equipo en teléfonos y tabletas; en el computador copia el enlace
  d.querySelectorAll('[data-share]').forEach(function (b) {
    var link = b.getAttribute('data-share'), label = b.querySelector('span'), text = label.textContent, timer;
    var done = function () { label.textContent = 'Enlace copiado'; clearTimeout(timer); timer = setTimeout(function () { label.textContent = text; }, 2500); };
    var old = function () {
      var t = d.createElement('textarea'); t.value = link; t.setAttribute('readonly', ''); t.className = 'sr-only'; d.body.appendChild(t); t.select();
      var ok = false; try { ok = d.execCommand('copy'); } catch (e) { ok = false; }
      t.remove(); b.focus({ preventScroll: true }); if (ok) done();
    };
    b.addEventListener('click', function () {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) { navigator.share({ title: d.title, url: link }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, old); else old();
    });
  });

  // Categorías en una línea: si no caben, la activa queda a la vista
  var cats = d.querySelector('.chips-cat'), curCat = cats && cats.querySelector('[aria-current]');
  if (curCat && cats.scrollWidth > cats.clientWidth) cats.scrollLeft = curCat.parentNode.offsetLeft - cats.offsetLeft - (cats.clientWidth - curCat.offsetWidth) / 2;

  // Destacados de Contenido: pasan solos cada 6 s; se detienen con el cursor o el foco encima y con movimiento reducido
  var feat = d.querySelector('[data-featured]');
  if (feat) {
    var fTxt = feat.querySelectorAll('.fa-txt'), fPic = feat.querySelectorAll('.fa-pic'), fNum = feat.querySelector('[data-fa-n]'), fCur = 0, fHeld = false, fFocus = false, fTimer, fX = null;
    var fAuto = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fGo = function (dir) {
      var next = (fCur + dir + fTxt.length) % fTxt.length, prev = fCur;
      [fTxt, fPic].forEach(function (set) {
        set.forEach(function (el, i) {
          el.classList.remove('from-l', 'from-r', 'to-l', 'to-r', 'on');
          if (i === next) el.classList.add(dir > 0 ? 'from-r' : 'from-l');
          if (i === prev) el.classList.add('on');
        });
      });
      void feat.offsetWidth; // la nueva parte desde el lado antes de empezar a moverse
      [fTxt, fPic].forEach(function (set) {
        set[prev].classList.remove('on'); set[prev].classList.add(dir > 0 ? 'to-l' : 'to-r');
        set[next].classList.remove('from-l', 'from-r'); set[next].classList.add('on');
      });
      fTxt[prev].inert = true; fTxt[next].inert = false;
      fCur = next; fNum.textContent = '0' + (next + 1);
    };
    var fPlay = function () { clearInterval(fTimer); if (fAuto) fTimer = setInterval(function () { if (!fHeld && !fFocus && !d.hidden && !feat.hidden) fGo(1); }, 6000); };
    feat.querySelectorAll('.fa-nav button').forEach(function (b) { b.addEventListener('click', function () { fGo(+b.getAttribute('data-dir')); fPlay(); }); });
    feat.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') fHeld = true; });
    feat.addEventListener('pointerleave', function () { fHeld = false; });
    feat.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) fFocus = true; });
    feat.addEventListener('focusout', function () { fFocus = false; });
    feat.addEventListener('touchstart', function (e) { fX = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
    feat.addEventListener('touchend', function (e) {
      if (!fX) return;
      var dx = e.changedTouches[0].clientX - fX[0], dy = e.changedTouches[0].clientY - fX[1]; fX = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) { fGo(dx < 0 ? 1 : -1); fPlay(); }
    }, { passive: true });
    fPlay();
  }

  // Filtro y búsqueda de artículos (listado de contenido)
  var list = d.querySelector('[data-article-list]');
  if (list) {
    var input = d.querySelector('[data-article-search]'), empty = d.querySelector('[data-empty]');
    var catNow = curCat ? curCat.getAttribute('data-cat') : '';
    var found = d.querySelector('[data-al]'), foundTitle = d.querySelector('[data-al-title]');
    var side = d.querySelector('.hero-side'); // portada con los artículos en destaque al lado del título
    var refresh = function () {
      var t = norm(input.value.trim()), n = 0, home = !t && !catNow;
      list.querySelectorAll('[data-text]').forEach(function (el) {
        var ok = (!catNow || el.getAttribute('data-cats').split(' ').indexOf(catNow) > -1) && (!t || norm(el.getAttribute('data-text')).indexOf(t) > -1);
        el.hidden = !ok; if (ok) n++;
      });
      found.hidden = !n;
      foundTitle.textContent = catNow ? cats.querySelector('[data-cat="' + catNow + '"]').textContent : home ? 'Todos los artículos' : 'Resultados';
      empty.hidden = n > 0;
      if (feat) feat.hidden = side ? !!catNow : !home; // al buscar, los resultados quedan justo debajo
      return n;
    };
    input.addEventListener('input', refresh);
    if (input.value) refresh();

    // Contenido: cambio de categoría sin recargar la página; el título y los artículos se funden y nada salta de lugar
    var hb = d.querySelector('.hb'), calm = window.matchMedia('(prefers-reduced-motion: reduce)'), catWait, sizeWait;
    var showCat = function (cat, push, top) {
      var link = cats.querySelector('[data-cat="' + cat + '"]');
      if (!link || cat === catNow) return;
      var href = link.href, name = link.textContent;
      catNow = cat;
      cats.querySelectorAll('a').forEach(function (a) { if (a === link) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      if (cats.scrollWidth > cats.clientWidth) cats.scrollTo({ left: link.parentNode.offsetLeft - cats.offsetLeft - (cats.clientWidth - link.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
      if (push) {
        // Las rutas relativas se fijan antes de cambiar la dirección; al abrir el archivo desde el disco la dirección no cambia
        d.querySelectorAll('a[href]').forEach(function (a) { if (a.getAttribute('href').charAt(0) !== '#') a.href = a.href; });
        d.querySelectorAll('img[src]').forEach(function (m) { if (!m.complete) m.src = m.src; });
        try { history.replaceState({ cat: history.state && history.state.cat || '', top: window.pageYOffset }, ''); history.pushState({ cat: cat }, '', href); } catch (err) { /* file:// */ }
      }
      d.title = link.getAttribute('data-title');
      var parts = [hb, found, feat, empty].filter(Boolean);
      parts.forEach(function (el) { el.classList.add('is-out'); });
      clearTimeout(catWait);
      catWait = setTimeout(function () {
        var ol = d.querySelector('.hero-band .crumbs ol'), all = cats.querySelector('[data-cat=""]'), li = d.createElement('li');
        while (ol.children.length > 1) ol.removeChild(ol.lastChild);
        if (cat) { var up = d.createElement('li'), a = d.createElement('a'); a.href = all.href; a.textContent = 'Contenido'; up.appendChild(a); ol.appendChild(up); }
        li.setAttribute('aria-current', 'page'); li.textContent = cat ? name : 'Contenido'; ol.appendChild(li);
        hb.querySelectorAll('.hb-t').forEach(function (el) { el.classList.toggle('on', (el.getAttribute('data-hb') === 'cat') === !!cat); });
        if (cat) hb.querySelector('[data-hb="cat"] .hb-h').textContent = name;
        input.value = '';
        var hOld = side && side.offsetHeight, yOld = cats.getBoundingClientRect().top;
        var n = refresh(), status = d.querySelector('[data-cat-status]');
        if (status) status.textContent = (cat ? name : 'Todo el contenido') + ': ' + n + (n === 1 ? ' artículo' : ' artículos');
        // La portada es más baja en las categorías: si ya se bajó en la página, la línea de categorías no se mueve; si no, la altura cambia de a poco
        if (side && side.offsetHeight !== hOld) {
          var hNew = side.offsetHeight;
          if (top === undefined && window.pageYOffset > 0 && window.pageYOffset >= hOld - hNew) window.scrollBy({ top: cats.getBoundingClientRect().top - yOld, behavior: 'instant' });
          else if (!calm.matches && !(top > 0)) {
            side.style.height = hOld + 'px'; void side.offsetHeight; side.classList.add('is-sizing'); side.style.height = hNew + 'px';
            clearTimeout(sizeWait); sizeWait = setTimeout(function () { side.classList.remove('is-sizing'); side.style.height = ''; }, 560);
          }
        }
        if (top >= 0) window.scrollTo({ top: top, behavior: 'instant' });
        void list.offsetWidth;
        parts.forEach(function (el) { el.classList.remove('is-out'); });
      }, calm.matches ? 0 : 260);
    };
    if (cats && hb) {
      try { history.replaceState({ cat: catNow }, ''); } catch (err) { /* file:// */ }
      cats.addEventListener('click', function (e) {
        var a = e.target.closest('a');
        if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault(); showCat(a.getAttribute('data-cat'), true);
      });
      window.addEventListener('popstate', function (e) { if (e.state && typeof e.state.cat === 'string') showCat(e.state.cat, false, e.state.top); });
    }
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

  // Soluciones de la portada: el cuadro que se pulsa abre su texto y su ilustración
  var sx = d.querySelector('[data-sx]');
  if (sx) {
    var sxBtns = sx.querySelectorAll('.sx-row button'), sxPlay = sxWorker(sx);
    // En pantallas angostas empieza todo cerrado y un segundo toque cierra; en anchas siempre hay un cuadro abierto
    var sxSmall = matchMedia('(max-width:999px)');
    var sxShow = function (b) {
      sxBtns.forEach(function (x) {
        x.setAttribute('aria-expanded', x === b);
        d.getElementById(x.getAttribute('aria-controls')).classList.toggle('on', x === b);
      });
    };
    var sxFit = function () { sxShow(sxSmall.matches ? null : sxBtns[0]); sxPlay(); };
    if (sxSmall.matches) sxFit();
    sxSmall.addEventListener('change', sxFit);
    sxBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var y = b.getBoundingClientRect().top;
        sxShow(sxSmall.matches && b.getAttribute('aria-expanded') === 'true' ? null : b);
        // En pantallas angostas, al cerrarse el texto anterior el cuadro pulsado debe quedar en su lugar
        var dy = b.getBoundingClientRect().top - y;
        if (dy) window.scrollBy({ top: dy, behavior: 'instant' });
        sxPlay();
      });
    });
  }

  // Por qué Intellicore: el cuadro bajo el cursor se abre; en pantallas angostas empiezan cerrados y sólo se abren al tocarlos
  var why = d.querySelector('[data-why]');
  if (why) {
    var whyItems = why.querySelectorAll('.wy'), whyWait;
    var whySmall = matchMedia('(max-width:959px)');
    var whyShow = function (li) {
      whyItems.forEach(function (x) {
        x.classList.toggle('on', x === li);
        x.querySelector('button').setAttribute('aria-expanded', x === li);
      });
    };
    var whyFit = function () { whyShow(whySmall.matches ? null : whyItems[0]); };
    if (whySmall.matches) whyFit();
    whySmall.addEventListener('change', whyFit);
    var whyOpen = function (li) {
      var was = li.classList.contains('on');
      if (was && !whySmall.matches) return;
      var b = li.querySelector('button'), y = b.getBoundingClientRect().top;
      whyShow(was ? null : li);
      if (whySmall.matches) window.scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
    };
    whyItems.forEach(function (li) {
      li.querySelector('button').addEventListener('click', function () { whyOpen(li); });
      li.addEventListener('pointerenter', function (e) {
        clearTimeout(whyWait);
        if (e.pointerType === 'mouse' && !whySmall.matches) whyWait = setTimeout(function () { whyOpen(li); }, 80);
      });
      li.addEventListener('pointerleave', function () { clearTimeout(whyWait); });
    });
  }

  // Clientes y Alianzas: la categoría bajo el cursor (o la que se toca) muestra sus logos
  d.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = box.querySelectorAll('.ct-tab'), wait;
    var open = function (b) {
      tabs.forEach(function (x) {
        x.setAttribute('aria-expanded', x === b);
        d.getElementById(x.getAttribute('aria-controls')).classList.toggle('on', x === b);
      });
    };
    tabs.forEach(function (b) {
      b.addEventListener('click', function () { open(b); });
      b.addEventListener('pointerenter', function (e) {
        clearTimeout(wait);
        if (e.pointerType === 'mouse') wait = setTimeout(function () { open(b); }, 80);
      });
      b.addEventListener('pointerleave', function () { clearTimeout(wait); });
    });
  });

  // Contenido: las flechas avanzan una tarjeta; en pantallas táctiles se desliza con el dedo
  var news = d.querySelector('[data-news]');
  if (news) {
    var track = news.querySelector('.nw-track'), arrows = news.querySelectorAll('.nw-nav button');
    var newsState = function () {
      if (!arrows.length) return;
      arrows[0].disabled = track.scrollLeft < 8;
      arrows[1].disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
    };
    arrows.forEach(function (b) {
      b.addEventListener('click', function () {
        var li = track.children, step = li[1].offsetLeft - li[0].offsetLeft;
        track.scrollBy({ left: step * b.getAttribute('data-dir'), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      });
    });
    track.addEventListener('scroll', newsState, { passive: true });
    window.addEventListener('resize', newsState);
    newsState();
    // Sin flechas: se arrastra con el mouse y, al soltar, se acomoda en la tarjeta más cercana hacia ese lado
    if (!arrows.length) {
      var from = null, start = 0, moved = false, back;
      track.classList.add('drag');
      track.addEventListener('dragstart', function (e) { e.preventDefault(); });
      track.addEventListener('pointerdown', function (e) {
        moved = false;
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        clearTimeout(back); from = e.clientX; start = track.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (from === null) return;
        if (!moved && Math.abs(e.clientX - from) < 6) return;
        moved = true; track.classList.add('dragging'); track.scrollLeft = start - (e.clientX - from);
      });
      var drop = function () {
        if (from === null) return;
        from = null;
        if (!moved) return;
        var li = track.children, step = li[1].offsetLeft - li[0].offsetLeft, pos = track.scrollLeft / step;
        track.scrollTo({ left: step * (track.scrollLeft > start ? Math.ceil(pos - 0.15) : Math.floor(pos + 0.15)), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
        back = setTimeout(function () { track.classList.remove('dragging'); }, 600);
      };
      window.addEventListener('pointerup', drop);
      window.addEventListener('pointercancel', drop);
      track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    }
  }

  // Portada: los logos de clientes se relevan por grupos; se detiene con el cursor encima o fuera de la vista
  var trust = d.querySelector('[data-trust]');
  if (trust && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var logos = [].slice.call(trust.children), few = matchMedia('(max-width:699px)'), group = 0, seen = true;
    var showLogos = function (prev) {
      var n = few.matches ? 3 : 6;
      group = group % Math.ceil(logos.length / n);
      trust.setAttribute('data-n', n);
      logos.forEach(function (li, i) {
        var g = Math.floor(i / n);
        li.className = g === group ? 'on' : g === prev ? 'out' : '';
      });
    };
    showLogos(-1);
    few.addEventListener('change', function () { group = 0; showLogos(-1); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }).observe(trust);
    setInterval(function () {
      if (!seen || d.hidden || trust.matches(':hover')) return;
      showLogos(group++);
    }, 2900);
  }

  // Ilustraciones de Soluciones: un puntero dibujado recorre la interfaz y la usa, como si alguien estuviera trabajando.
  // Solo funciona con la ilustración a la vista y nunca con movimiento reducido. Devuelve la función que la reinicia.
  function sxWorker(box) {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return function () {};
    var timer, seen = false, live = null;
    var all = function (w, s) { return w.querySelectorAll(s); };
    var value = function (w, i, v) { all(w, '.mk-v')[i].firstChild.nodeValue = v; };
    var state = function (el, c) { el.classList.remove('ok', 'warn', 'run', 'idle'); el.classList.add(c); };
    var pill = function (w, i, c) {
      var el = all(w, '.mk-pipe span')[i]; state(el, c);
      if (c === 'ok') el.insertBefore(w.querySelector('.mk-pipe .ic').cloneNode(true), el.firstChild);
    };
    var gauge = function (w, i, v) {
      var g = all(w, '.mk-donut')[i], c = 2 * Math.PI * 38;
      g.querySelectorAll('circle')[1].setAttribute('stroke-dasharray', c * v / 100 + ' ' + c);
      g.querySelector('.mk-dv').textContent = v + '%';
    };
    var bar = function (w, i) {
      all(w, '.mk-tile .mk-chart rect').forEach(function (r, n) { r.setAttribute('fill', n === i ? '#fff' : '#5AAEDE'); });
    };
    // Cada paso: [selector, índice, texto que aparece, lo que cambia al hacer clic, punto dentro del elemento]
    var steps = {
      'sx-automatizacion-inteligente': [
        ['.mk-tile .mk-chart rect', 1, 'Conciliación: 82 ejecuciones', function (w) { bar(w, 1); }],
        ['.mk-rows li', 1, 'Alta de clientes completada', function (w) { state(all(w, '.mk-dot')[1], 'ok'); value(w, 0, '2.185'); }, [0.3, 0.6]],
        ['.mk-rows li', 3, 'Reporte en ejecución', function (w) { state(all(w, '.mk-dot')[3], 'warn'); }, [0.3, 0.6]],
        ['.mk-kpi', 1, '1.320 horas liberadas este mes', function (w) { state(all(w, '.mk-dot')[3], 'ok'); value(w, 0, '2.186'); }],
        ['.mk-tile .mk-chart rect', 5, 'Reportes: 55 ejecuciones', function (w) { bar(w, 5); }]
      ],
      'sx-ciberseguridad': [
        ['.mk-sev .c', 0, 'Incidentes críticos', null],
        ['.mk-map circle', 0, 'Amenaza contenida', function (w) { all(w, '.mk-map circle')[0].classList.remove('crit'); value(w, 1, '6'); }],
        ['.mk-map circle', 6, 'Amenaza contenida', function (w) { all(w, '.mk-map circle')[6].classList.remove('crit'); value(w, 1, '5'); }],
        ['.mk-kpi', 1, 'Quedan 5 incidentes', null],
        ['.mk-sev .h', 0, 'Revisar severidad alta', null]
      ],
      'sx-infraestructura-ti': [
        ['.mk-topo circle', 4, 'Sede con latencia alta', null],
        ['.mk-topo circle', 0, 'Tráfico redirigido', function (w) { all(w, '.mk-topo circle')[4].classList.remove('warn'); value(w, 1, '21 ms'); }],
        ['.mk-kpi', 1, 'Latencia: 21 ms', null],
        ['.mk-donut', 0, 'Respaldo UPS: 74%', function (w) { gauge(w, 0, 74); }]
      ],
      'sx-ingenieria-digital': [
        ['.mk-pipe span', 4, 'Release aprobado', function (w) { pill(w, 4, 'ok'); pill(w, 5, 'run'); }],
        ['.mk-donut', 0, 'Cobertura: 94%', function (w) { gauge(w, 0, 94); }],
        ['.mk-pipe span', 5, 'Desplegado en producción', function (w) { pill(w, 5, 'ok'); }],
        ['.mk-tile .mk-chart', 0, '12 despliegues esta semana', null, [0.93, 0.28]]
      ]
    };

    function stop() {
      clearTimeout(timer);
      if (!live) return;
      live.body.innerHTML = live.html;
      live.body.classList.remove('sx-reset');
      live.mk.removeChild(live.cur); live.mk.removeChild(live.tip);
      live = null;
    }
    function start() {
      stop();
      var panel = box.querySelector('.sx-panel.on'), list = panel && steps[panel.id];
      if (!seen || d.hidden || !list) return;
      var mk = panel.querySelector('.mk'), body = mk.querySelector('.mk-body');
      var cur = d.createElement('span'), tip = d.createElement('span');
      cur.className = 'sx-cur'; tip.className = 'sx-tip';
      cur.setAttribute('aria-hidden', 'true'); tip.setAttribute('aria-hidden', 'true');
      cur.innerHTML = '<span><i></i><svg viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z"/></svg></span>';
      mk.appendChild(cur); mk.appendChild(tip);
      live = { mk: mk, body: body, html: body.innerHTML, cur: cur, tip: tip, x: mk.clientWidth * 0.62, y: mk.clientHeight * 0.8 };
      place(live.x, live.y, 0);
      timer = setTimeout(function () { step(list, 0); }, 900);
    }
    // El eje horizontal y el vertical llevan curvas distintas: el recorrido sale levemente curvo, como el de una mano
    function place(x, y, ms) {
      var s = live.cur.style, t = live.cur.firstChild.style;
      s.transitionDuration = t.transitionDuration = ms + 'ms';
      s.transform = 'translateX(' + x + 'px)'; t.transform = 'translateY(' + y + 'px)';
      live.x = x; live.y = y;
    }
    function step(list, i) {
      if (i === list.length) {
        live.tip.classList.remove('on'); live.body.classList.add('sx-reset');
        timer = setTimeout(function () {
          live.body.innerHTML = live.html; live.body.classList.remove('sx-reset');
          timer = setTimeout(function () { step(list, 0); }, 900);
        }, 450);
        return;
      }
      var s = list[i], el = all(live.body, s[0])[s[1]], at = s[4] || [0.5, 0.5];
      var r = el.getBoundingClientRect(), o = live.mk.getBoundingClientRect();
      var x = r.left - o.left + r.width * at[0], y = r.top - o.top + r.height * at[1];
      var ms = Math.min(1300, 550 + Math.hypot(x - live.x, y - live.y) * 2.2);
      live.tip.classList.remove('on');
      place(x, y, ms);
      timer = setTimeout(function () {
        live.cur.classList.add('click');
        timer = setTimeout(function () {
          live.cur.classList.remove('click');
          if (s[3]) s[3](live.body);
          live.tip.textContent = s[2];
          var w = live.tip.offsetWidth, left = Math.max(8, Math.min(o.width - w - 8, x - w / 2));
          live.tip.style.left = left + 'px'; live.tip.style.top = y - 44 + 'px';
          live.tip.classList.add('on');
          timer = setTimeout(function () { step(list, i + 1); }, 1700);
        }, 220);
      }, ms + 180);
    }
    new IntersectionObserver(function (en) {
      var now = en[en.length - 1].isIntersecting;
      if (now !== seen) { seen = now; start(); }
    }, { threshold: 0.15 }).observe(box);
    d.addEventListener('visibilitychange', start);
    return start;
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
