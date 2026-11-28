/* ===================================================================
   MOCKUP INTERACTIVO DEL FLUJO DE PROCESOS (DOQMIND, Project Management)
   Medidas tomadas de la pantalla de Figma (1549 x 944). El diagrama es un
   dibujo SVG: se puede arrastrar, acercar y ubicar con el minimapa.
   =================================================================== */
(function () {
  if (!window.DEMOS_DOQMIND) return;
  var RUTA = 'assets/projects/doqmind-platform/';
  var LIENZO = { w: 1257, h: 742 };            // zona del diagrama
  // posición de partida según el árbol esté cerrado o abierto
  var VISTA = { cerrado: { x: -292, y: -202, s: 1 }, abierto: { x: 374, y: -298, s: 1 } };
  var TODO = { x: -320, y: 370, w: 1900, h: 390 };  // lo que ocupa el diagrama

  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var I = {
    atras: '<path d="M19 12H5M11 6l-6 6 6 6"/>', puntos: '<path stroke-width="3" d="M12 6h.01M12 12h.01M12 18h.01"/>',
    panel: '<path d="M4 4h16v16H4zM12 4v16"/>', imagen: '<path d="M4 4h16v16H4zM4 17l5-5 4 4 3-3 4 4"/>',
    proceso: '<path d="M4 4h16v16H4zM8 9h7M10 12h7M8 15h5"/>', datos: '<path d="M4 7h10M4 12h6M4 17h6"/><circle cx="15" cy="14" r="3.500"/><path d="m18 17 2.500 2.500"/>',
    mas: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>',
    ancho: '<path d="M4 5v14M20 5v14M8 12h8M10 10l-2 2 2 2M14 10l2 2-2 2"/>', alto: '<path d="M5 4h14M5 20h14M12 8v8M10 10l2-2 2 2M10 14l2 2 2-2"/>',
    centro: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.500" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    mano: '<path d="M8 12V6a1.500 1.500 0 0 1 3 0v4V4.500a1.500 1.500 0 0 1 3 0V10V6a1.500 1.500 0 0 1 3 0v8c0 4-2 7-6 7-3 0-4-2-7-7a1.500 1.500 0 0 1 2.500-1.500z"/>',
    orden: '<circle cx="8" cy="12" r="5"/><path d="M8 9v3l2 1M18 6v12M15 15l3 3 3-3"/>', ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    abajo: '<path d="m6 9 6 6 6-6"/>', ruta: '<path d="M4 4h6v5H4zM14 15h6v5h-6zM14 4h6v5h-6zM10 6.500h4M7 9v8.500h7"/>',
    rombo: '<path d="M12 3l9 9-9 9-9-9z"/><circle cx="12" cy="12" r="3"/>', pantalla: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'
  };

  function a(x, y, w, h, clase, dentro) {
    return '<div class="dmx-a ' + (clase || '') + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '">' + (dentro || '') + '</div>';
  }
  function bt(x, y, w, h, clase, dentro, extra) {
    return '<button type="button" class="dmx-a ' + clase + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '" ' + extra + '>' + dentro + '</button>';
  }

  /* ---- Diagrama ---- */
  function diagrama() {
    var s = '';
    function linea(d, clase) { s += '<path class="dmx-l ' + (clase || '') + '" d="' + d + '"/>'; }
    function caja(x, y, tipo, lineas) {
      s += '<g class="dmx-n dmx-n-' + tipo + '"><rect x="' + x + '" y="' + y + '" width="130" height="52" rx="7"/>' +
        lineas.map(function (t, k) { return '<text x="' + (x + 65) + '" y="' + (y + 26 + (k - (lineas.length - 1) / 2) * 16 + 4) + '">' + t + '</text>'; }).join('') + '</g>';
    }
    function rombo(x, tipo, signo) {
      s += '<g class="dmx-r dmx-r-' + tipo + '"><path d="M' + (x - 21) + ' 538l21-21 21 21-21 21z"/>' +
        (signo === '+' ? '<path class="dmx-signo" d="M' + (x - 10) + ' 538h20M' + x + ' 528v20"/>' :
         signo === 'x' ? '<path class="dmx-signo" d="M' + (x - 8) + ' 530l16 16M' + (x + 8) + ' 530l-16 16"/>' :
         '<circle class="dmx-signo" cx="' + x + '" cy="538" r="9"/>') + '</g>';
    }
    [251, 472, 601, 856].forEach(function (y) { s += '<path class="dmx-carril" d="M-1200 ' + y + 'H2800"/>'; });
    // camino de regreso
    linea('M1121 559V745H175V564', 'dmx-vuelta');
    s += '<text class="dmx-rotulo" x="648" y="739">Reupload artwork</text>';
    // recorrido hecho (verde) y pendiente (gris)
    linea('M-284 538H-249M-119 538H-69M61 538H111M241 538H273M314 538H361M403 538H496M626 538H676M382 559V665H496', 'dmx-hecho');
    linea('M382 517V405H496M626 405H921V517M806 538H900M626 665H921V559M942 538H1000M1042 538H1100M1142 538H1221M1351 538H1401M1531 538H1580');
    s += '<circle class="dmx-inicio" cx="-297" cy="538" r="13"/>';
    caja(-249, 512, 'hecho', ['Briefing']);
    caja(-69, 512, 'hecho', ['Create folder', 'structure']);
    caja(111, 512, 'hecho', ['Upload artwork']);
    rombo(294, 'gris', 'o');
    rombo(382, 'activo', '+');
    caja(496, 379, 'pendiente', ['Stakeholder', 'approval']);
    caja(496, 512, 'hecho', ['Team approval 1']);
    caja(676, 512, 'curso', ['Team approval 2']);
    caja(496, 639, 'alerta', ['Legal approval']);
    rombo(921, 'oscuro', 'x');
    rombo(1021, 'gris', 'o');
    rombo(1121, 'gris', 'x');
    caja(1221, 512, 'pendiente', ['Select printers']);
    caja(1401, 512, 'pendiente', ['Select printers 2']);
    return s;
  }

  /* ---- Árbol de ejecución ---- */
  function tarea(nombre, detalle, quien, color, alerta) {
    return '<div class="dmx-tarea' + (alerta ? ' is-alerta' : '') + '">' + ico(I.ok) +
      '<span><b>' + nombre + '</b><small>' + detalle + '</small></span><i class="dmx-av dmx-av-' + color + '">' + quien + '</i></div>';
  }
  function arbol() {
    var d = '&#10003; May 28, 2026 at 11:00 AM - &#8635; 2';
    var d2 = '&#10003; May 29, 2026 at 08:05 AM - &#8635; 2';
    return '<div class="dmx-arbol">' +
      '<div class="dmx-arbol-cabeza"><b>Execution tree</b><button type="button" data-dmx="arbol" aria-label="Close execution tree">' + ico(I.panel) + '</button></div>' +
      '<div class="dmx-arbol-barra">' + ico(I.orden) + '<button type="button" data-dmx="plegar">Collapse all</button></div>' +
      '<div class="dmx-arbol-lista">' +
        tarea('Create folder structure', d, 'SD', 'lila') + tarea('Briefing', d, 'SD', 'lila') +
        tarea('Create folder structure', d, 'HV', 'miel') + tarea('Upload artwork', d, 'CV', 'azul') +
        '<button type="button" class="dmx-tarea dmx-grupo" data-dmx="rutas" aria-expanded="true">' + ico(I.abajo) + ico(I.rombo) +
          '<span><b>Parallel approval <em>!</em></b><small>2 Routes</small></span></button>' +
        '<div class="dmx-rutas">' +
          '<div class="dmx-rama"><p>' + ico(I.ruta) + 'Content</p>' + tarea('Team approval 1', d2, 'HV', 'miel') + tarea('Team approval 2', d2, 'SD', 'lila') + '</div>' +
          '<div class="dmx-rama"><p>' + ico(I.ruta) + 'Legal</p>' + tarea('Legal approval 1', 'Due: Jun 06, 2026 at 06:00 PM - &#8635; 2', 'HV', 'miel', true) + '</div>' +
        '</div>' +
      '</div></div>';
  }

  function pantalla() {
    var h = '';
    h += a(0, 0, 1549, 54, 'dmx-barra') + a(16, 8, 49, 38, '', '<img src="' + RUTA + '04-layout-logo.png" alt="DOQMIND">');
    [[121, 'Tasks'], [209, 'Projects'], [309, 'Assets'], [402, 'Baskets'], [498, 'Compare +']].forEach(function (t) { h += a(t[0], 18, 90, 18, 'dmx-blanco dmx-12', t[1]); });
    [1418, 1450, 1482, 1514].forEach(function (x, k) { h += a(x, 18, 18, 18, 'dmx-blanco', ico(['<path d="M4 4h16v16H4zM4 12h16M12 4v16"/>', '<path d="M12 3 5 6v6c0 4.500 3 8 7 9 4-1 7-4.500 7-9V6z"/>', '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.500" stroke-dasharray="3.500 2.400"/>', '<circle cx="12" cy="8" r="3.500"/><path d="M5 20c0-4 3.500-5 7-5s7 1 7 5"/>'][k])); });
    // encabezado del caso
    h += a(0, 54, 1549, 96, 'dmx-cabeza');
    h += a(13, 86, 36, 32, 'dmx-boton', ico(I.atras));
    h += a(61, 73, 215, 22, 'dmx-18 dmx-b', 'New labels 2026_project 1') + a(276, 74, 18, 18, 'dmx-gris', ico(I.puntos));
    h += a(61, 100, 300, 15, 'dmx-gris dmx-11', 'Case # 5521 - Process: Market Entry Template');
    h += a(61, 123, 585, 10, 'dmx-progreso', '<i></i>');
    h += a(674, 70, 1, 64, 'dmx-linea') + a(1362, 70, 1, 64, 'dmx-linea');
    h += a(702, 81, 250, 16, 'dmx-11', '<b>Started:</b> 02/05/2026 by Cristian V&eacute;lez') + a(702, 106, 200, 18, 'dmx-11', '<b>Status:</b> <i class="dmx-punto"></i> Active');
    h += a(1391, 75, 130, 15, 'dmx-11 dmx-b', 'Participants (7):');
    [['CV', 'celeste'], ['HV', 'azul'], ['SD', 'miel'], ['JR', 'lila'], ['BV', 'verde'], ['2+', 'gris']].forEach(function (p, k) { h += a(1391 + k * 23, 101, 28, 28, 'dmx-av dmx-av-' + p[1], p[0]); });
    // menú lateral
    h += a(0, 150, 292, 794, 'dmx-lateral') + a(12, 160, 120, 22, 'dmx-18 dmx-b', 'Sections') + a(261, 163, 16, 16, '', ico(I.panel)) + a(12, 189, 267, 2, 'dmx-linea');
    h += a(12, 234, 267, 40, 'dmx-activo');
    [[216, 'Assets', I.imagen], [254, 'Process', I.proceso, 1], [294, 'Pm. data', I.datos]].forEach(function (m) {
      h += a(19, m[0] - 8, 16, 16, '', ico(m[2])) + a(m[3] ? 44 : 40, m[0] - 9, 180, 18, 'dmx-13' + (m[3] ? ' dmx-b' : ''), m[1]) + a(261, m[0] - 8, 16, 16, 'dmx-gris', ico(I.puntos));
    });
    h += a(76, 328, 16, 16, 'dmx-azul', ico(I.mas)) + a(102, 327, 160, 18, 'dmx-azul dmx-13 dmx-b', 'Create New Section');
    h += a(64, 899, 90, 18, 'dmx-gris', 'Powered by') + a(163, 882, 64, 50, '', '<img src="' + RUTA + '05-filtros-marca.png" alt="">');
    // pestañas
    h += a(292, 150, 1257, 52, 'dmx-tabs') + a(328, 166, 120, 18, 'dmx-azul dmx-13 dmx-b', 'Process overview') + a(316, 199, 127, 2, 'dmx-subrayado') + a(455, 166, 100, 18, 'dmx-gris dmx-13', 'Process audit');
    // diagrama
    h += a(292, 202, LIENZO.w, LIENZO.h, 'dmx-lienzo-flujo',
      '<svg viewBox="0 0 ' + LIENZO.w + ' ' + LIENZO.h + '" role="img" aria-label="Process flow diagram"><g class="dmx-mundo">' + diagrama() + '</g></svg>');
    // árbol: cerrado (botón) y abierto (panel)
    h += bt(309, 219, 158, 46, 'dmx-arbol-boton', '<span>Execution tree</span>' + ico(I.panel), 'data-dmx="arbol" aria-expanded="false"');
    h += a(309, 219, 426, 650, 'dmx-arbol-caja', arbol());
    // minimapa y controles
    h += a(1226, 758, 305, 121, 'dmx-minimapa',
      '<svg viewBox="-340 160 1940 770" aria-hidden="true"><rect class="dmx-mira" x="0" y="0" width="10" height="10"/>' + diagrama() + '</svg>');
    h += a(1180, 886, 351, 41, 'dmx-controles',
      [['acercar', I.mas, 'Zoom in'], ['alejar', I.menos, 'Zoom out'], ['ancho', I.ancho, 'Fit width'], ['alto', I.alto, 'Fit height'], ['centrar', I.centro, 'Center'], ['mano', I.mano, 'Pan']].map(function (c) {
        return '<button type="button" data-dmx="' + c[0] + '" aria-label="' + c[2] + '" title="' + c[2] + '">' + ico(c[1]) + '</button>';
      }).join('') + '<button type="button" class="dmx-mini-boton" data-dmx="minimapa" aria-pressed="true">Minimap</button>');
    return h;
  }

  window.DEMOS_DOQMIND.procesos = function () {
    return '<div class="dmx" data-x="' + VISTA.cerrado.x + '" data-y="' + VISTA.cerrado.y + '" data-s="1">' +
      '<div class="dmx-marco"><div class="dmx-pantalla">' + pantalla() + '</div></div>' +
      '<button type="button" class="dml-control" data-dmx="completa"><span lang="en">Full screen</span><span lang="es">Pantalla completa</span></button></div>';
  };

  /* ---- Comportamiento ---- */
  function estado(caja) { return { x: +caja.getAttribute('data-x'), y: +caja.getAttribute('data-y'), s: +caja.getAttribute('data-s') }; }
  function poner(caja, v) {
    caja.setAttribute('data-x', v.x); caja.setAttribute('data-y', v.y); caja.setAttribute('data-s', v.s);
    caja.querySelector('.dmx-mundo').style.transform = 'translate(' + v.x + 'px,' + v.y + 'px) scale(' + v.s + ')';
    var mira = caja.querySelector('.dmx-mira');
    mira.setAttribute('x', -v.x / v.s); mira.setAttribute('y', -v.y / v.s);
    mira.setAttribute('width', LIENZO.w / v.s); mira.setAttribute('height', LIENZO.h / v.s);
  }
  function zoom(caja, factor) {
    var v = estado(caja);
    var s = Math.max(0.35, Math.min(2.5, v.s * factor));
    var cx = LIENZO.w / 2, cy = LIENZO.h / 2;
    poner(caja, { s: s, x: cx - (cx - v.x) * s / v.s, y: cy - (cy - v.y) * s / v.s });
  }
  // las demos se dibujan al cambiar de paso: dejar el diagrama en su sitio
  new MutationObserver(function () {
    Array.prototype.forEach.call(document.querySelectorAll('.dmx:not(.is-listo)'), function (caja) {
      caja.classList.add('is-listo');
      poner(caja, estado(caja));
    });
  }).observe(document.body, { childList: true, subtree: true });

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dmx]');
    if (!el) return;
    var caja = el.closest('.dmx');
    var que = el.getAttribute('data-dmx');
    if (que === 'arbol') {
      var si = caja.classList.toggle('is-arbol');
      caja.querySelector('.dmx-arbol-boton').setAttribute('aria-expanded', String(si));
      poner(caja, VISTA[si ? 'abierto' : 'cerrado']);
    }
    else if (que === 'rutas' || que === 'plegar') {
      var plegado = caja.classList.toggle('is-plegado');
      caja.querySelector('[data-dmx="rutas"]').setAttribute('aria-expanded', String(!plegado));
      caja.querySelector('[data-dmx="plegar"]').textContent = plegado ? 'Expand all' : 'Collapse all';
    }
    else if (que === 'acercar') zoom(caja, 1.25);
    else if (que === 'alejar') zoom(caja, 0.8);
    else if (que === 'ancho') {
      var s = LIENZO.w / TODO.w;
      poner(caja, { s: s, x: -TODO.x * s, y: LIENZO.h / 2 - (TODO.y + TODO.h / 2) * s });
    }
    else if (que === 'alto') {
      var v = estado(caja), s2 = LIENZO.h / (TODO.h + 80);
      var mx = (LIENZO.w / 2 - v.x) / v.s;
      poner(caja, { s: s2, x: LIENZO.w / 2 - mx * s2, y: LIENZO.h / 2 - (TODO.y + TODO.h / 2) * s2 });
    }
    else if (que === 'centrar') poner(caja, VISTA[caja.classList.contains('is-arbol') ? 'abierto' : 'cerrado']);
    else if (que === 'minimapa') el.setAttribute('aria-pressed', String(!caja.classList.toggle('sin-minimapa')));
    else if (que === 'completa') {
      var marco = caja.querySelector('.dmx-marco');
      if (marco.requestFullscreen) marco.requestFullscreen();
    }
  });

  // arrastrar el diagrama
  var arrastre = null;
  document.addEventListener('pointerdown', function (e) {
    var zona = e.target.closest && e.target.closest('.dmx-lienzo-flujo');
    if (!zona || e.button > 0) return;
    e.preventDefault();
    var caja = zona.closest('.dmx');
    arrastre = { caja: caja, x: e.clientX, y: e.clientY, v: estado(caja), k: LIENZO.w / zona.getBoundingClientRect().width };
    caja.classList.add('is-moviendo');
  });
  document.addEventListener('pointermove', function (e) {
    if (!arrastre) return;
    poner(arrastre.caja, { s: arrastre.v.s, x: arrastre.v.x + (e.clientX - arrastre.x) * arrastre.k, y: arrastre.v.y + (e.clientY - arrastre.y) * arrastre.k });
  });
  function soltar() {
    if (arrastre) arrastre.caja.classList.remove('is-moviendo');
    arrastre = null;
  }
  document.addEventListener('pointerup', soltar);
  document.addEventListener('pointercancel', soltar);
})();
