/* ==========================================================================
   SelecTrucks Zapata · Banner de promociones y eventos
   JavaScript sin dependencias. Arma el banner dentro de:
     <section class="stz-promo" id="promociones" aria-label="Promociones y eventos"></section>

   Para cambiar textos, artes o ligas, edita solo la sección CONFIGURACIÓN.
   ========================================================================== */
(function () {
  'use strict';

  /* ───────────────────────────── CONFIGURACIÓN ───────────────────────────── */

  // Página de Contacto. Los botones le agregan ?sucursal=…&motivo=…&mensaje=…#formulario para que el
  // formulario llegue ya lleno (ver README.md). Aquí apunta al Contacto de la maqueta, para probarlo completo;
  // en el sitio publicado, pongan la dirección de su página de Contacto.
  var CONTACTO_URL = '../Selectrucks%20Zapata%20-%20Contacto.html';

  // Página de Inventario (botón «Ver unidades disponibles» del banner navideño). Igual que arriba: hoy apunta a
  // la maqueta; en el sitio publicado, pongan la dirección de su Inventario.
  var INVENTARIO_URL = '../Selectrucks%20Zapata%20-%20Inventario.html';

  // Se antepone a la ruta de cada imagen y video. Vacío: las rutas son relativas a la página donde va el banner.
  // Si suben los archivos a otro lado, pongan aquí esa carpeta (por ejemplo '/static/banner/').
  var IMAGENES = '';

  // Tiempos del carrusel (milisegundos)
  var TIEMPO_POR_ARTE = 2000;     // cada arte de Promoción especial
  var TIEMPO_POR_ANUNCIO = 6000;  // anuncios de un solo arte, si no traen su propio «tiempo»

  // Promoción especial: un renglón por arte.
  // branch: la sucursal como la dice el arte · form: su nombre en el formulario de Contacto, solo si es distinto.
  // Las de Zapopan van a «Guadalajara Otero», su opción en el Contacto del sitio, para que el prospecto le llegue a
  // un vendedor de Zapopan («Guadalajara» es otra sucursal, la de R. Michel).
  // Quedan 7 unidades, una por arte: 6 de Zapopan y 1 de Querétaro. Las de Tlalnepantla ya no están en el remate.
  var PROMO_ESPECIAL = [
    { name: 'Cascadia 2017',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: 'assets/promo-especial/01-cascadia-2017-zapopan.webp' },
    { name: 'Cascadia 2012',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: 'assets/promo-especial/03-cascadia-2012-zapopan.webp' },
    { name: 'Cascadia 2021',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: 'assets/promo-especial/04-cascadia-2021-zapopan.webp' },
    { name: 'LT Hi Rise Euro 2022',  branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: 'assets/promo-especial/05-lt-hi-rise-euro-2022-zapopan.webp' },
    { name: 'VNL64T 2019',           branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: 'assets/promo-especial/06-vnl64t-2019-zapopan.webp' },
    { name: 'Cascadia 2018',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: 'assets/promo-especial/07-cascadia-2018-zapopan.webp' },
    { name: 'Cascadia 2020',         branch: 'Querétaro',                                      file: 'assets/promo-especial/08-cascadia-2020-queretaro.webp' }
  ];

  // Video navideño: 7 s sin sonido (el tracto de frente y luego de lado jalando a Santa), completo y sin recortar.
  // Se reproduce una vez y termina en la imagen fija.
  // MP4 primero (lo reproducen todos los navegadores, también Safari en iPhone, que no siempre reproduce WebM) y WebM
  // después. Si ninguno se reproduce, se queda la imagen fija (el tracto y Santa juntos).
  // «chico» es para pantallas de 820 px o menos.
  var VIDEO_NAVIDAD = {
    poster: 'assets/navidad/tracto-santa-poster.webp',
    grande: ['assets/navidad/tracto-santa-960.mp4', 'assets/navidad/tracto-santa-960.webm'],
    chico: ['assets/navidad/tracto-santa-640.mp4', 'assets/navidad/tracto-santa-640.webm']
  };

  // Pestañas del banner, en orden.
  // type: 'promo' (panel rojo) · 'evento' (panel lima) · 'anuncio' (panel blanco) · 'navidad' (video y cuenta regresiva)
  // tabShort: nombre de la pestaña en celular · tiempo: milisegundos en pantalla (anuncios de un solo arte)
  // hasta: desde esa fecha (hora del navegador) la pestaña ya no aparece
  var PROMOS = [
    {
      type: 'promo',
      tab: 'Promoción especial',
      tabShort: 'Promo',
      tabSub: 'Precio especial',
      label: 'Promoción especial',
      gallery: PROMO_ESPECIAL,
      // Unidades disponibles (hoy, una por arte). Si un modelo tiene más de una unidad, no coincide con los artes
      count: 7,
      countLabel: 'unidades en precio especial',
      // Panel: titular «¡Últimas 7 unidades!», una línea y el listón de la esquina
      remate: { texto: 'Precio especial · Hasta agotar existencias', liston: '¡Se agotan!' },
      cta: 'Me interesa esta unidad',
      // El botón lleva a Contacto con la sucursal, el motivo y un mensaje de la unidad que se está viendo
      hrefFor: function (a) {
        return contacto({
          sucursal: a.form || a.branch,
          motivo: 'Promoción especial',
          mensaje: 'Hola, quiero conocer más sobre la unidad ' + a.name + ' de Zapata ' + a.branch + ' que está en promoción especial.'
        });
      }
    },
    {
      type: 'navidad',
      tab: 'Navidad',
      tabSub: function () {
        var c = cuentaNavidad(new Date());
        return c.hoy ? '¡Hoy es Navidad!' : (c.dias === 1 ? 'Falta 1 día' : 'Faltan ' + c.dias + ' días');
      },
      label: 'Felices fiestas',
      // Título fijo: «SelecTrucks Zapata te desea una feliz Navidad»
      text: 'Gracias por recorrer el camino con nosotros este año. Te deseamos unas fiestas llenas de paz y buenos caminos.',
      cta: 'Ver unidades disponibles',
      href: function () { return INVENTARIO_URL; },
      tiempo: 10000,
      hasta: new Date(2026, 11, 26) // 26 de diciembre de 2026, 0:00
    }
  ];

  /* ─────────────────────────── FIN DE LA CONFIGURACIÓN ─────────────────────────── */

  PROMOS = PROMOS.filter(function (p) { return !p.hasta || new Date() < p.hasta; });

  function contacto(params) {
    var q = Object.keys(params).map(function (k) {
      return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
    }).join('&');
    return CONTACTO_URL + (CONTACTO_URL.indexOf('?') >= 0 ? '&' : '?') + q + '#formulario';
  }

  // Cuenta hasta el 25 de diciembre a las 0:00 (hora del navegador). El 25 dice «¡Feliz Navidad!».
  // dias: días de calendario que faltan, para los textos («Falta 1 día» todo el 24).
  // d, h, m, s: el reloj exacto de los recuadros (el 24 a las 10:00 marca 00 días 14 horas).
  function cuentaNavidad(now) {
    if (now.getMonth() === 11 && now.getDate() === 25) return { hoy: true, dias: 0, d: 0, h: 0, m: 0, s: 0 };
    var meta = new Date(now.getFullYear(), 11, 25);
    if (now >= meta) meta = new Date(now.getFullYear() + 1, 11, 25);
    var dias = Math.round((Date.UTC(meta.getFullYear(), 11, 25) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    var t = Math.max(0, Math.floor((meta - now) / 1000));
    var d = Math.floor(t / 86400); t -= d * 86400;
    var h = Math.floor(t / 3600); t -= h * 3600;
    var m = Math.floor(t / 60);
    return { hoy: false, dias: dias, d: d, h: h, m: m, s: t - m * 60 };
  }

  var ICON = {
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    copo: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5"/></svg>'
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function src(a) { return IMAGENES + a.file; }
  function altOf(a) { return a.alt || (a.name + ', Zapata ' + a.branch + '. Precio especial.'); }
  function countOf(p) { return p.count || p.gallery.length; }
  function linkOf(p, a) { return p.hrefFor ? p.hrefFor(a) : p.href(); }
  function subOf(p) { return typeof p.tabSub === 'function' ? p.tabSub() : p.tabSub; }
  function tiempoOf(p) { return p.gallery && p.gallery.length > 1 ? TIEMPO_POR_ARTE : (p.tiempo || TIEMPO_POR_ANUNCIO); }

  /* ───────────────────────────── Marcado ───────────────────────────── */

  function slideHTML(p, i) {
    if (p.type === 'navidad') return navidadHTML(p, i);
    var g = p.gallery;
    var gallery =
      '<div class="promo-gallery' + (g.length === 1 ? ' promo-gallery--single' : '') + '">' +
        '<img class="promo-gallery__bg" src="' + esc(src(g[0])) + '" alt="" aria-hidden="true">' +
        '<div class="promo-gallery__track" style="--i:0">' +
          g.map(function (a, k) {
            return '<img class="promo-gallery__item" data-art="' + k + '" src="' + esc(src(a)) + '" alt="" loading="lazy" width="800" height="800">';
          }).join('') +
        '</div>' +
        '<button type="button" class="promo-gallery__zoom" aria-label="Ver arte en grande">' + ICON.search + ' <span>Ampliar</span></button>' +
        (g.length > 1
          ? '<div class="promo-gallery__thumbs">' + g.map(function (a, k) {
              return '<button type="button" class="promo-gallery__thumb" data-art="' + k + '" aria-label="' + esc(a.name + ', Zapata ' + a.branch) + '">' +
                     '<img src="' + esc(src(a)) + '" alt="" loading="lazy" width="800" height="800"></button>';
            }).join('') + '</div>'
          : '') +
      '</div>';

    var body;
    if (p.countLabel && p.remate) {
      body = '<div class="remate">' +
               '<h3 class="remate__titulo"><span>¡Últimas</span><span class="remate__l2"><b>' + countOf(p) + '</b> unidades!</span></h3>' +
               '<p class="remate__sub">' + esc(p.remate.texto) + '</p>' +
             '</div>';
    } else if (p.countLabel) {
      body = '<h3 class="promo-slide__headline"><strong>' + countOf(p) + '</strong> ' + esc(p.countLabel) + '</h3>' +
             (p.desc ? '<p class="promo-slide__desc">' + esc(p.desc) + '</p>' : '') +
             (p.text ? '<p class="promo-slide__stock"><span class="promo-slide__pulse" aria-hidden="true"></span>' + esc(p.text) + '</p>' : '');
    } else {
      body = '<h3 class="promo-slide__headline">' + esc(p.title) + '</h3>' +
             '<p class="promo-slide__desc">' + esc(p.text) + '</p>' +
             (p.perks ? '<ul class="promo-slide__perks">' + p.perks.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' : '') +
             (p.legal ? '<p class="promo-slide__legal">' + esc(p.legal) + '</p>' : '');
    }

    var foot = p.countLabel
      ? '<div class="promo-slide__unit">' +
          (p.remate ? '' : '<span class="promo-slide__unit-label"></span>') +
          '<strong class="promo-slide__unit-name"></strong>' +
          '<span class="promo-slide__unit-branch">' + ICON.pin + ' <span class="promo-slide__unit-where"></span></span>' +
        '</div>'
      : '<span class="promo-slide__place">' + ICON.pin + ' ' + esc(p.meta) + '</span>';

    return '<article id="promo-slide-' + i + '" role="tabpanel" aria-labelledby="promo-tab-' + i + '" ' +
             'class="promo-slide promo-slide--' + p.type + ' promo-slide--gallery' + (p.remate ? ' promo-slide--remate' : '') + '">' +
             '<div class="promo-slide__media">' + gallery + '</div>' +
             '<div class="promo-slide__panel">' +
               (p.remate ? '<span class="promo-slide__liston" aria-hidden="true">' + esc(p.remate.liston) + '</span>' : '') +
               '<div class="promo-slide__body"><span class="promo-slide__tag' + (p.remate ? ' promo-slide__tag--remate' : '') + '">' + esc(p.label) + '</span>' + body + '</div>' +
               '<div class="promo-slide__foot">' + foot +
                 '<a class="stz-btn promo-slide__cta" href="#">' + esc(p.cta) + ' ' + ICON.arrow + '</a>' +
               '</div>' +
             '</div>' +
           '</article>';
  }

  function textoCuenta(c) { return (c.dias === 1 ? 'Falta 1 día' : 'Faltan ' + c.dias + ' días') + ' para Navidad'; }

  function cuentaHTML() {
    var c = cuentaNavidad(new Date());
    if (c.hoy) return '<p class="navidad__hoy">¡Feliz Navidad!</p>';
    var cajas = [['d', c.d, c.d === 1 ? 'día' : 'días'], ['h', c.h, 'horas'], ['m', c.m, 'min'], ['s', c.s, 'seg']];
    return '<div class="navidad__cuenta" role="timer" aria-label="' + esc(textoCuenta(c)) + '">' +
             '<p class="navidad__cuenta-title">Faltan para Navidad</p>' +
             '<div class="navidad__regalos" aria-hidden="true">' +
               cajas.map(function (x, k) {
                 return '<div class="navidad__regalo navidad__regalo--' + k + '"><strong data-c="' + x[0] + '">' + pad2(x[1]) + '</strong><span' + (k === 0 ? ' data-l="d"' : '') + '>' + x[2] + '</span></div>';
               }).join('') +
             '</div>' +
           '</div>';
  }

  function navidadHTML(p, i) {
    return '<article id="promo-slide-' + i + '" role="tabpanel" aria-labelledby="promo-tab-' + i + '" class="promo-slide promo-slide--navidad">' +
             '<div class="navidad"><div class="navidad__marco">' +
               '<div class="navidad__escena" aria-hidden="true">' +
                 '<img class="navidad__fondo" src="' + esc(IMAGENES + VIDEO_NAVIDAD.poster) + '" alt="">' +
                 '<img class="navidad__video" src="' + esc(IMAGENES + VIDEO_NAVIDAD.poster) + '" alt="">' +
                 '<div class="navidad__velo"></div>' +
               '</div>' +
               '<div class="navidad__contenido">' +
                 '<div class="navidad__texto">' +
                   '<span class="navidad__tag">' + ICON.copo + ' ' + esc(p.label) + '</span>' +
                   '<h3 class="navidad__titulo"><span class="navidad__marca">Selec<span>Trucks</span> Zapata</span> te desea una <em>feliz Navidad</em></h3>' +
                   '<p class="navidad__sub">' + esc(p.text) + '</p>' +
                   '<a class="stz-btn stz-btn--red navidad__cta" href="' + esc(p.href()) + '">' + esc(p.cta) + ' ' + ICON.arrow + '</a>' +
                 '</div>' +
                 cuentaHTML() +
               '</div>' +
             '</div></div>' +
           '</article>';
  }

  function tabHTML(p, i) {
    var label = p.tabShort
      ? '<span class="promo-tab__largo">' + esc(p.tab) + '</span><span class="promo-tab__corto">' + esc(p.tabShort) + '</span>'
      : esc(p.tab);
    return '<button type="button" role="tab" id="promo-tab-' + i + '" aria-controls="promo-slide-' + i + '" ' +
             'class="promo-tab promo-tab--' + p.type + '" data-tab="' + i + '">' +
             '<span class="promo-tab__mark" aria-hidden="true"></span>' +
             '<span class="promo-tab__text"><span class="promo-tab__label">' + label + '</span>' +
             '<span class="promo-tab__sub">' + esc(subOf(p)) + '</span></span>' +
             (p.countLabel ? '<span class="promo-tab__badge" aria-label="' + countOf(p) + ' unidades">' + countOf(p) + '</span>' : '') +
             '<span class="promo-tab__go" aria-hidden="true">' + (p.type === 'navidad' ? ICON.copo : ICON.arrow) + '</span>' +
             '<span class="promo-tab__bar" aria-hidden="true"></span>' +
           '</button>';
  }

  /* ───────────────────────────── Comportamiento ───────────────────────────── */

  function init(root) {
    if (!PROMOS.length) { root.hidden = true; return; }
    root.classList.add('stz-promo');
    if (!root.hasAttribute('aria-label')) root.setAttribute('aria-label', 'Promociones y eventos');
    root.innerHTML =
      '<div class="stz-wrap promo__box">' +
        '<div class="promo-stage">' +
          '<div class="promo-car" aria-roledescription="carrusel">' +
            '<div class="promo-car__track">' + PROMOS.map(slideHTML).join('') + '</div>' +
            '<div class="promo-car__nav">' +
              '<button type="button" class="promo-car__arrow" data-step="-1" aria-label="Anterior"><span class="promo-car__arrow-icon promo-car__arrow-icon--prev">' + ICON.arrow + '</span></button>' +
              '<button type="button" class="promo-car__arrow" data-step="1" aria-label="Siguiente">' + ICON.arrow + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="promo-tabs" role="tablist" aria-label="Secciones de promociones">' + PROMOS.map(tabHTML).join('') + '</div>' +
        '</div>' +
      '</div>';

    var box = root.querySelector('.promo__box');
    var stage = root.querySelector('.promo-stage');
    var car = root.querySelector('.promo-car');
    var slides = root.querySelectorAll('.promo-slide');
    var tabs = root.querySelectorAll('.promo-tab');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var state = { index: 0, art: 0, paused: false, zoom: false };
    var timer = null;
    var lightbox = null;
    var prevOverflow = '';
    var touchX = null;
    var total = PROMOS.length;

    function arts() { var g = PROMOS[state.index].gallery; return g ? g.length : 0; }

    // Salta las pestañas ocultas (las que ya pasaron su fecha «hasta»), en la dirección en que se va
    function goSlide(i, fromEnd, dir) {
      var n = (i + total) % total;
      for (var k = 0; k < total && tabs[n].hidden; k++) n = (n + (dir || 1) + total) % total;
      var g = PROMOS[n].gallery;
      state.index = n;
      state.art = fromEnd && g ? g.length - 1 : 0;
      update();
    }
    function pickArt(i) { state.art = i; update(); }
    // Dentro de una galería las flechas avanzan arte por arte; al terminar pasan a la siguiente pestaña
    function step(dir) {
      var n = arts();
      if (n > 1 && state.art + dir >= 0 && state.art + dir < n) { pickArt(state.art + dir); return; }
      goSlide(state.index + dir, dir < 0, dir);
    }

    function schedule() {
      clearTimeout(timer);
      if (state.paused || reduced || state.zoom) return;
      timer = setTimeout(function () { step(1); }, tiempoOf(PROMOS[state.index]));
    }

    /* Video navideño: se descarga la primera vez que se abre su pestaña. Con «menos movimiento» se queda la imagen fija. */
    function videoNavidad(s, on) {
      var escena = s.querySelector('.navidad__escena');
      var v = escena.querySelector('video');
      if (!v) {
        if (!on || reduced) return;
        var chico = window.matchMedia && window.matchMedia('(max-width: 820px)').matches;
        v = document.createElement('video');
        v.className = 'navidad__video';
        v.muted = true;
        v.defaultMuted = true;
        v.playsInline = true;
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        v.setAttribute('aria-hidden', 'true');
        v.preload = 'auto';
        v.poster = IMAGENES + VIDEO_NAVIDAD.poster;
        (chico ? VIDEO_NAVIDAD.chico : VIDEO_NAVIDAD.grande).forEach(function (f) {
          var so = document.createElement('source');
          so.src = IMAGENES + f;
          so.type = /\.webm$/.test(f) ? 'video/webm' : 'video/mp4';
          v.appendChild(so);
        });
        // Al terminar se funde en la imagen fija (el tracto y Santa juntos); no vuelve a empezar
        var fin = escena.querySelector('img.navidad__video');
        fin.classList.add('navidad__fin');
        v.addEventListener('ended', function () { fin.classList.add('is-on'); });
        escena.insertBefore(v, fin);
      }
      var finImg = escena.querySelector('.navidad__fin');
      if (on) {
        if (finImg) finImg.classList.remove('is-on');
        try { v.currentTime = 0; } catch (e) { /* aún sin datos */ }
        var intento = v.play();
        if (intento && intento.catch) intento.catch(function () { if (finImg) finImg.classList.add('is-on'); });
      } else {
        v.pause();
      }
    }

    function update() {
      var cur = PROMOS[state.index];
      stage.className = 'promo-stage promo-stage--' + cur.type;
      box.classList.toggle('is-paused', state.paused || reduced);

      PROMOS.forEach(function (p, i) {
        var on = i === state.index;
        var s = slides[i];
        var wasOn = s.classList.contains('is-active');
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');

        if (!p.gallery) {
          s.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
          if (p.type === 'navidad' && on !== wasOn) videoNavidad(s, on);
          return;
        }

        var pos = on ? state.art : 0;
        var a = p.gallery[pos];
        s.querySelector('.promo-gallery__bg').src = src(a);
        s.querySelector('.promo-gallery__track').style.setProperty('--i', pos);
        s.querySelectorAll('.promo-gallery__item').forEach(function (img, k) {
          var c = k === pos;
          img.classList.toggle('is-current', c);
          img.alt = c ? altOf(p.gallery[k]) : '';
          img.setAttribute('aria-hidden', c ? 'false' : 'true');
          if (on && Math.abs(k - pos) <= 1) img.loading = 'eager';
        });
        var thumbs = s.querySelector('.promo-gallery__thumbs');
        if (thumbs) {
          thumbs.querySelectorAll('.promo-gallery__thumb').forEach(function (t, k) {
            t.classList.toggle('is-current', k === pos);
            t.setAttribute('aria-current', k === pos ? 'true' : 'false');
            t.tabIndex = on ? 0 : -1;
          });
          var el = thumbs.children[pos];
          if (on && el && thumbs.scrollWidth > thumbs.clientWidth) {
            thumbs.scrollTo({ left: el.offsetLeft - thumbs.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
          }
        }
        s.querySelector('.promo-gallery__zoom').tabIndex = on ? 0 : -1;

        if (p.countLabel) {
          var unit = s.querySelector('.promo-slide__unit');
          unit.setAttribute('aria-live', on ? 'polite' : 'off');
          var label = s.querySelector('.promo-slide__unit-label');
          if (label) label.textContent = 'Modelo ' + pad2(pos + 1) + ' de ' + pad2(p.gallery.length);
          s.querySelector('.promo-slide__unit-name').textContent = a.name;
          s.querySelector('.promo-slide__unit-where').textContent = 'Zapata ' + a.branch;
        }
        var cta = s.querySelector('.promo-slide__cta');
        cta.href = linkOf(p, a);
        cta.tabIndex = on ? 0 : -1;
      });

      tabs.forEach(function (t, i) {
        var on = i === state.index;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var bar = t.querySelector('.promo-tab__bar');
        bar.innerHTML = '';
        if (on) {
          // Barra de avance: se vuelve a crear para reiniciar la animación
          var g = PROMOS[i].gallery;
          var n = g ? g.length : 1;
          var span = document.createElement('span');
          span.style.setProperty('--from', state.art / n);
          span.style.setProperty('--to', (state.art + 1) / n);
          span.style.animationDuration = tiempoOf(PROMOS[i]) + 'ms';
          bar.appendChild(span);
        }
      });

      if (lightbox) renderLightbox();
      schedule();
    }

    /* Cada segundo: oculta las pestañas que ya pasaron su fecha «hasta» (por si la página se quedó abierta) y
       actualiza la cuenta regresiva (recuadros y texto de la pestaña) */
    function tick() {
      var ahora = new Date();
      PROMOS.forEach(function (p, i) {
        if (!p.hasta || tabs[i].hidden || ahora < p.hasta) return;
        tabs[i].hidden = true;
        if (PROMOS.every(function (q, k) { return tabs[k].hidden; })) {
          clearTimeout(timer);
          var v = slides[i].querySelector('video');
          if (v) v.pause();
          root.hidden = true;
        } else if (state.index === i) {
          goSlide(i + 1, false, 1);
        }
      });
      PROMOS.forEach(function (p, i) {
        if (p.type !== 'navidad' || tabs[i].hidden) return;
        tabs[i].querySelector('.promo-tab__sub').textContent = subOf(p);
        var cuenta = slides[i].querySelector('.navidad__cuenta');
        if (!cuenta) return;
        var c = cuentaNavidad(new Date());
        if (c.hoy) { cuenta.outerHTML = cuentaHTML(); return; }
        cuenta.setAttribute('aria-label', textoCuenta(c));
        ['d', 'h', 'm', 's'].forEach(function (k) { cuenta.querySelector('[data-c="' + k + '"]').textContent = pad2(c[k]); });
        cuenta.querySelector('[data-l="d"]').textContent = c.d === 1 ? 'día' : 'días';
      });
    }
    if (PROMOS.some(function (p) { return p.type === 'navidad' || p.hasta; })) setInterval(tick, 1000);

    /* Vista en grande */
    function openZoom() {
      state.zoom = true;
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      lightbox = document.createElement('div');
      lightbox.className = 'promo-lightbox';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', 'Arte en grande');
      lightbox.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (b && b.dataset.lb === 'close') { closeZoom(); return; }
        if (b && b.dataset.lb) { lbStep(+b.dataset.lb); return; }
        if (!e.target.closest('.promo-lightbox__inner')) closeZoom();
      });
      box.appendChild(lightbox);
      renderLightbox();
      lightbox.querySelector('.promo-lightbox__close').focus();
      document.addEventListener('keydown', onLbKey);
      schedule();
    }
    function renderLightbox() {
      var g = PROMOS[state.index].gallery;
      var a = g[state.art];
      lightbox.innerHTML =
        '<figure class="promo-lightbox__inner">' +
          '<img src="' + esc(src(a)) + '" alt="' + esc(altOf(a)) + '">' +
          '<figcaption class="promo-lightbox__bar stz-mono"><span><strong>' + esc(a.name) + '</strong> · Zapata ' + esc(a.branch) + '</span>' +
          (g.length > 1 ? '<span>' + pad2(state.art + 1) + ' / ' + pad2(g.length) + '</span>' : '') + '</figcaption>' +
        '</figure>' +
        '<button type="button" class="promo-lightbox__close" data-lb="close" aria-label="Cerrar">' + ICON.close + '</button>' +
        (g.length > 1
          ? '<button type="button" class="promo-lightbox__arrow promo-lightbox__arrow--prev" data-lb="-1" aria-label="Arte anterior"><span class="promo-car__arrow-icon--prev">' + ICON.arrow + '</span></button>' +
            '<button type="button" class="promo-lightbox__arrow promo-lightbox__arrow--next" data-lb="1" aria-label="Arte siguiente">' + ICON.arrow + '</button>'
          : '');
    }
    function lbStep(dir) {
      var n = arts();
      var focused = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.lb : null;
      pickArt((state.art + dir + n) % n);
      if (focused) { var b = lightbox.querySelector('[data-lb="' + focused + '"]'); if (b) b.focus(); }
    }
    function closeZoom() {
      document.removeEventListener('keydown', onLbKey);
      if (lightbox) lightbox.remove();
      lightbox = null;
      state.zoom = false;
      document.body.style.overflow = prevOverflow;
      var z = slides[state.index].querySelector('.promo-gallery__zoom');
      if (z) z.focus();
      update();
    }
    function onLbKey(e) {
      if (e.key === 'Escape') closeZoom();
      else if (e.key === 'ArrowRight') lbStep(1);
      else if (e.key === 'ArrowLeft') lbStep(-1);
    }

    /* Eventos */
    root.addEventListener('click', function (e) {
      if (lightbox && lightbox.contains(e.target)) return;
      var t;
      if ((t = e.target.closest('.promo-car__arrow'))) { step(+t.dataset.step); return; }
      if ((t = e.target.closest('.promo-tab'))) { goSlide(+t.dataset.tab); return; }
      if ((t = e.target.closest('.promo-gallery__thumb'))) { pickArt(+t.dataset.art); return; }
      if (e.target.closest('.promo-gallery__zoom')) { openZoom(); return; }
      if ((t = e.target.closest('.promo-gallery__item'))) {
        if (t.classList.contains('is-current')) openZoom(); else pickArt(+t.dataset.art);
      }
    });

    // Al pausar, la barra de avance se congela donde va (no se reinicia)
    function pause() { state.paused = true; box.classList.add('is-paused'); clearTimeout(timer); }
    function resume() { state.paused = false; update(); }
    box.addEventListener('mouseenter', pause);
    box.addEventListener('mouseleave', resume);
    box.addEventListener('focusin', pause);
    box.addEventListener('focusout', function (e) {
      if (!box.contains(e.relatedTarget)) resume();
    });

    car.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (touchX == null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      touchX = null;
    });

    box.addEventListener('keydown', function (e) {
      if (state.zoom) return;
      if (e.target.getAttribute('role') === 'tab') {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var d = e.key === 'ArrowRight' ? 1 : -1;
          goSlide(state.index + d, false, d);
          tabs[state.index].focus();
        }
        return;
      }
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });

    update();
  }

  function start() {
    var roots = document.querySelectorAll('[data-stz-promo], .stz-promo');
    for (var i = 0; i < roots.length; i++) {
      if (!roots[i].dataset.stzReady) { roots[i].dataset.stzReady = '1'; init(roots[i]); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
