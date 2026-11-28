/* ===================================================================
   COMPONENTES DE DOQMIND REDIBUJADOS CON HTML/CSS
   Cada función arma la muestra de un componente según su Figma. Se usa
   desde projects.js con "demo: 'nombre'". Los estilos están en
   css/proyecto-demos.css. Son muestra: no hacen nada al tocarlos.
   =================================================================== */
(function () {
  function svg(d, extra) {
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>';
  }
  var LUPA = svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>');
  var DOC = svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4"/>');
  var CASA = svg('<path d="M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6"/>');
  var CERRAR = svg('<path d="M18 6 6 18M6 6l12 12"/>');
  var RELOJ = svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
  var IMAGEN = svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m21 15-5-5L5 21"/>');
  var ABAJO = svg('<path d="m6 9 6 6 6-6"/>');
  var PIN = '<path d="M9 4h6l-1 6 3 4H7l3-4zM12 14v6"/>';

  function veces(lista, fn) { return lista.map(fn).join(''); }
  function rotulo(texto) { return '<p class="dm-rotulo">' + texto + '</p>'; }
  function grupo(titulo, contenido, clase) {
    return '<div class="dm-grupo">' + rotulo(titulo) + '<div class="' + (clase || 'dm-fila') + '">' + contenido + '</div></div>';
  }
  function hoja(contenido) { return '<div class="dm">' + contenido + '</div>'; }

  /* --- Campos de texto --- */
  function campo(clase, texto, izq, der) {
    return '<span class="dm-campo ' + (clase || '') + '">' + (izq ? LUPA : '') + '<span class="dm-campo-texto">' + texto + '</span>' + (der ? LUPA : '') + '</span>';
  }
  function conEtiqueta(opcional, ayuda, error) {
    return '<div class="dm-con-etiqueta"><div class="dm-etiqueta"><b>Username</b>' + (opcional ? '<span>Optional</span>' : '') + '</div>' +
      campo(error ? 'is-error' : '', 'Placeholder') +
      (ayuda ? '<p class="dm-ayuda' + (error ? ' is-error' : '') + '">Enter your username to reset your password.</p>' : '') + '</div>';
  }
  function campos() {
    var estados = [['Default', ''], ['Focus', 'is-foco'], ['Filled', 'is-lleno'], ['Invalid', 'is-error'], ['Disabled', 'is-off']];
    var iconos = [['Icon left', true, false], ['Icon right', false, true], ['Icon both', true, true]];
    var barra = ['<b>B</b>', '<i>I</i>', '<u>U</u>',
      svg('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),
      svg('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'),
      IMAGEN, svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>')];
    return hoja(
      grupo('States', veces(estados, function (e) {
        return '<div><span class="dm-nota">' + e[0] + '</span>' + campo(e[1], e[1] === 'is-foco' ? '<span class="dm-cursor"></span>' : (e[1] === 'is-off' ? 'Disabled' : 'Placeholder')) + '</div>';
      }), 'dm-grilla') +
      grupo('Icons', veces(iconos, function (i) {
        return '<div><span class="dm-nota">' + i[0] + '</span>' + campo('', 'Placeholder', i[1], i[2]) + '</div>';
      }), 'dm-grilla') +
      grupo('With label and helper', conEtiqueta(false) + conEtiqueta(true) + conEtiqueta(false, true) + conEtiqueta(true, true) + conEtiqueta(false, true, true) + conEtiqueta(true, true, true), 'dm-grilla') +
      grupo('Text area', '<div class="dm-editor"><div class="dm-editor-barra"><span>Normal ' + ABAJO + '</span><span>Sans Serif ' + ABAJO + '</span>' +
        veces(barra, function (x) { return '<span>' + x + '</span>'; }) + '</div><div class="dm-editor-texto">Hello World!</div></div>'));
  }

  /* --- Checkbox y radio button --- */
  function checkbox() {
    function fila(nombre, clase) {
      return '<tr><th scope="row">' + nombre + '</th>' + veces(['', 'is-hover', 'is-on'], function (e) {
        return '<td><span class="' + clase + ' ' + e + '">' + (clase === 'dm-check' && e === 'is-on' ? svg('<path d="m5 12 5 5 9-10"/>', ' stroke-width="3"') : '') + '</span></td>';
      }) + '</tr>';
    }
    return hoja('<table class="dm-tabla"><thead><tr><td></td><th scope="col">Off</th><th scope="col">Hover</th><th scope="col">On</th></tr></thead><tbody>' +
      fila('Checkbox', 'dm-check') + fila('Radio button', 'dm-radio') + '</tbody></table>');
  }

  /* --- Toggles --- */
  function toggles() {
    var estados = [['Off', 'off'], ['Off hover', 'off-hover'], ['On', 'on'], ['Green primary', 'verde'], ['Red primary', 'rojo'], ['Green secondary', 'verde2'], ['Red secondary', 'rojo2']];
    var tabla = '<table class="dm-tabla"><thead><tr><td></td><th scope="col">Text</th><th scope="col">Icon + text</th><th scope="col">Icon</th></tr></thead><tbody>' +
      veces(estados, function (e) {
        var t = e[1].indexOf('off') === 0 ? 'Off' : 'On';
        var c = '<span class="dm-tg dm-tg-' + e[1] + '">';
        return '<tr><th scope="row">' + e[0] + '</th><td>' + c + t + '</span></td><td>' + c + DOC + t + '</span></td><td>' + c + DOC + '</span></td></tr>';
      }) + '</tbody></table>';
    var switches = veces([['On', 'is-on'], ['Off', ''], ['On disabled', 'is-on is-off'], ['Off disabled', 'is-off']], function (s) {
      return '<div class="dm-centro"><span class="dm-switch ' + s[1] + '"></span><span class="dm-nota">' + s[0] + '</span></div>';
    });
    var segmentos = veces([2, 3, 4], function (n) {
      var h = '';
      for (var i = 1; i < n; i++) h += '<span>Off</span>';
      return '<div class="dm-segmento">' + h + '<span class="is-on">On</span></div>';
    });
    return hoja(grupo('Toggle button', tabla) + grupo('Switch', switches) + grupo('Segmented toggle', segmentos, 'dm-columna'));
  }

  /* --- Filtros --- */
  function filtro(activo, fijado) {
    var puntos = svg('<path d="M9 7h.01M9 12h.01M9 17h.01M15 7h.01M15 12h.01M15 17h.01"/>');
    return '<span class="dm-filtro' + (activo ? ' is-on' : '') + '"><span class="dm-asa">' + puntos + '</span>' +
      svg(PIN, fijado ? ' style="fill:currentColor"' : '') + '<span>Modified</span>' + (activo ? '<b>1</b>' : ABAJO) + '</span>';
  }
  function filtros() {
    return hoja(grupo('Unpinned', filtro(false, false) + filtro(true, false)) + grupo('Pinned', filtro(false, true) + filtro(true, true)));
  }

  /* --- Chips y tooltip --- */
  function chips() {
    function chip(clase) { return '<span class="dm-chip ' + clase + '">' + IMAGEN + 'Reference.jpg ' + CERRAR + '</span>'; }
    return hoja(grupo('Chip', '<div class="dm-centro">' + chip('') + '<span class="dm-nota">Default</span></div><div class="dm-centro">' + chip('is-hover') + '<span class="dm-nota">Hover</span></div>') +
      grupo('Tooltip', '<span class="dm-tooltip">Enter your username</span>'));
  }

  /* --- Tabs --- */
  function tabs() {
    return hoja('<table class="dm-tabla"><thead><tr><td></td><th scope="col">Text</th><th scope="col">Icon + text</th></tr></thead><tbody>' +
      veces([['Idle', ''], ['Hover', 'is-hover'], ['Selected', 'is-on']], function (e) {
        return '<tr><th scope="row">' + e[0] + '</th><td><span class="dm-tab ' + e[1] + '">Tab 1</span></td><td><span class="dm-tab ' + e[1] + '">' + DOC + 'Tab 1</span></td></tr>';
      }) + '</tbody></table>');
  }

  /* --- Breadcrumbs --- */
  function breadcrumbs() {
    return hoja('<div class="dm-columna">' + veces([0, 1, 2, 3, 4, 5, 6], function (n) {
      var h = '<div class="dm-migas">' + CASA;
      for (var i = 0; i < n; i++) h += '<span>Label</span><em>›</em>';
      return h + '<b>Data Collection</b></div>';
    }) + '</div>');
  }

  /* --- Estados de proyecto --- */
  function estados() {
    var lista = [['Active', 'activo'], ['Completed', 'completo'], ['Revoked', 'revocado'], ['Inactive', 'inactivo'], ['Cancelled', 'cancelado']];
    return hoja(grupo('Card', veces(lista, function (e) { return '<span class="dm-estado dm-e-' + e[1] + '">' + e[0] + '</span>'; })) +
      grupo('List', veces(lista, function (e) { return '<span class="dm-punto dm-p-' + e[1] + '">' + e[0] + '</span>'; })) +
      grupo('Deadline', '<span class="dm-plazo">' + RELOJ + '21 days left</span><span class="dm-plazo is-vencido">' + RELOJ + '2 days Ago</span>'));
  }

  /* --- Toasts --- */
  function toasts() {
    var tipos = [['Success!', 'ok', '<path d="m5 12 5 5 9-10"/>'], ['Error!', 'error', '<path d="M12 6v7M12 18h.01"/>'],
      ['Caution!', 'alerta', '<path d="M12 4 2 20h20zM12 10v4M12 17h.01"/>'], ['Informative', 'info', '<path d="M4 5h16v12H8l-4 4z"/>']];
    return hoja('<div class="dm-toasts">' + veces(tipos, function (t) {
      return '<div class="dm-toast dm-t-' + t[1] + '"><span class="dm-toast-icono">' + svg(t[2]) + '</span><div class="dm-toast-texto"><b>' + t[0] + '</b><span>Caption</span></div>' +
        '<span class="dm-toast-accion">Open</span><span class="dm-toast-accion">' + CERRAR + '</span><i></i></div>';
    }) + '</div>');
  }

  /* --- Spinner --- */
  function spinner() {
    return hoja('<div class="dm-fila dm-aireada">' + veces([['Large', 'l'], ['Medium', 'm'], ['Small', 's']], function (t) {
      return '<div class="dm-centro"><span class="dm-spinner dm-s-' + t[1] + '"></span><span class="dm-nota">' + t[0] + '</span></div>';
    }) + '</div>');
  }

  /* --- Avatares: [fondo, texto, borde] --- */
  var COLORES = [['#dbf3ff', '#0369a1', '#bae6fd'], ['#deedff', '#1e40af', '#bfdbfe'], ['#fdf6c3', '#a16207', '#fef08a'], ['#f3e9fe', '#7e22ce', '#e9d5ff'],
    ['#ebfbcd', '#4d7c0f', '#d9f99d'], ['#fee4e4', '#b91c1c', '#fecaca'], ['#f1f5f9', '#334155', '#e2e8f0'], ['#ccfbf1', '#0f766e', '#99f6e4'], ['#fce7f3', '#be185d', '#fbcfe8']];
  function avatares() {
    function fila(primario) {
      return veces(COLORES, function (c) {
        return '<span class="dm-avatar" style="color:' + c[1] + ';' + (primario ? 'background:' + c[0] : 'background:#fefefe;border-color:' + c[2]) + '">CV</span>';
      });
    }
    return hoja(grupo('Primary', fila(true)) + grupo('Secondary', fila(false)));
  }

  window.DEMOS_DOQMIND = { campos: campos, checkbox: checkbox, toggles: toggles, filtros: filtros, chips: chips, tabs: tabs, breadcrumbs: breadcrumbs, estados: estados, toasts: toasts, spinner: spinner, avatares: avatares };

  // Layout general de la plataforma con menú lateral que se colapsa
  window.DEMOS_DOQMIND.layout = function () {
    function ico(d, extra) { return '<svg class="' + (extra || '') + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg>'; }
    function sub(n, activa) { return '<div class="dml-item' + (activa ? ' is-on' : '') + '"><i class="dml-cuadro"></i><span>Subsection ' + n + '</span></div>'; }
    return '<div class="dml">' +
      '<div class="dml-pantalla">' +
        '<div class="dml-barra"><img src="assets/projects/doqmind-platform/04-layout-logo.png" alt="DOQMIND">' +
          '<span>Tasks</span><span class="is-on">Projects</span><span>Assets</span><span>Baskets</span><span>Compare+</span>' +
          '<span class="dml-iconos">' +
            ico('M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5zm0 11h7c-.5 4.1-3.3 7.8-7 8.9V12H5V6.3l7-3.1z') +
            ico('M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.4-2.5 1a7.5 7.5 0 0 0-1.7-1l-.4-2.7h-4l-.4 2.7c-.6.2-1.2.6-1.7 1l-2.5-1-2 3.4L6.4 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.4 2.5-1c.5.4 1.1.8 1.7 1l.4 2.7h4l.4-2.7c.6-.2 1.2-.6 1.7-1l2.5 1 2-3.4zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z') +
            ico('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z') +
          '</span></div>' +
        '<div class="dml-cuerpo">' +
          '<div class="dml-lateral">' +
            '<div class="dml-cabeza"><b>Section Name</b><button type="button" data-dm-lateral aria-label="Toggle side menu">' +
              ico('M4 11h9V6l7 6-7 6v-5H4zM20 5h2v14h-2z', 'dml-flecha') + '</button></div>' +
            sub(1, true) + sub(2, false) +
          '</div>' +
          '<div class="dml-main">' +
            '<div class="dml-encabezado">' +
              '<div class="dml-titulo"><i class="dml-cuadro"></i><b>Section name</b><span class="dml-bt">Secondary Action</span><span class="dml-bt is-prim">Primary Action</span></div>' +
              '<div class="dml-buscar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg>Search</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="dml-control" data-dm-lateral aria-expanded="true">' +
        '<span class="dml-si-abierto"><span lang="en">Collapse side menu</span><span lang="es">Colapsar menú lateral</span></span>' +
        '<span class="dml-si-cerrado"><span lang="en">Expand side menu</span><span lang="es">Expandir menú lateral</span></span>' +
      '</button></div>';
  };

  document.addEventListener('click', function (e) {
    var boton = e.target.closest && e.target.closest('[data-dm-lateral]');
    if (!boton) return;
    var caja = boton.closest('.dml');
    var cerrado = caja.classList.toggle('is-cerrado');
    caja.querySelector('.dml-control').setAttribute('aria-expanded', String(!cerrado));
  });

  // Alta fidelidad: las dos capturas reales, una encima de otra; la flecha
  // de la pantalla (o el botón de abajo) cambia cuál se ve
  window.DEMOS_DOQMIND.layoutAlta = function () {
    var ruta = 'assets/projects/doqmind-platform/04-layout-alta-';
    return '<div class="dml">' +
      '<div class="dma-pantalla">' +
        '<img class="dma-abierto" src="' + ruta + 'abierto.png?v=2" width="1785" height="1004" alt="Projects section with the side menu expanded">' +
        '<img class="dma-cerrado" src="' + ruta + 'colapsado.png?v=2" width="1785" height="1004" alt="Projects section with the side menu collapsed">' +
        '<button type="button" class="dma-flecha" data-dm-lateral aria-label="Toggle side menu"></button>' +
      '</div>' +
      '<button type="button" class="dml-control" data-dm-lateral aria-expanded="true">' +
        '<span class="dml-si-abierto"><span lang="en">Collapse side menu</span><span lang="es">Colapsar menú lateral</span></span>' +
        '<span class="dml-si-cerrado"><span lang="en">Expand side menu</span><span lang="es">Expandir menú lateral</span></span>' +
      '</button></div>';
  };

  // Wireframe / Antes / Después en un mismo marco. Los tres paneles ocupan el
  // mismo espacio, así la página no se mueve al cambiar de pestaña.
  window.DEMOS_DOQMIND.layoutComparar = function () {
    function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
    var vistas = [
      { en: 'Wireframe', es: 'Wireframe', html: window.DEMOS_DOQMIND.layout(),
        pie: bi('General layout. Collapse and expand the side menu to see how the content gains room.', 'Layout general. Colapsa y expande el menú lateral para ver cómo el contenido gana espacio.') },
      { en: 'Before', es: 'Antes', html: '<img class="dmc-antes" src="assets/projects/doqmind-platform/04-layout-antes-proyectos.png" width="1785" height="878" alt="Projects section with the previous layout">',
        pie: bi('Projects section with the previous layout.', 'Sección Projects con el layout anterior.') },
      { en: 'After', es: 'Después', html: window.DEMOS_DOQMIND.layoutAlta(),
        pie: bi('The layout applied to Projects, in high fidelity.', 'El layout aplicado a Projects, en alta fidelidad.') }
    ];
    return '<div class="dmc">' +
      '<div class="dmc-pestanas">' + vistas.map(function (v, i) {
        return '<button type="button" data-dm-vista="' + i + '" aria-pressed="' + (i === 0) + '">' + bi(v.en, v.es) + '</button>';
      }).join('') + '</div>' +
      '<div class="dmc-paneles">' + vistas.map(function (v, i) {
        return '<div class="dmc-panel' + (i === 0 ? ' is-visible' : '') + '">' + v.html + '<p class="pv-caption">' + v.pie + '</p></div>';
      }).join('') + '</div></div>';
  };

  document.addEventListener('click', function (e) {
    var boton = e.target.closest && e.target.closest('[data-dm-vista]');
    if (!boton) return;
    var caja = boton.closest('.dmc');
    var cual = boton.getAttribute('data-dm-vista');
    Array.prototype.forEach.call(caja.querySelectorAll('[data-dm-vista]'), function (b) {
      b.setAttribute('aria-pressed', String(b === boton));
    });
    Array.prototype.forEach.call(caja.querySelectorAll('.dmc-panel'), function (panel, i) {
      panel.classList.toggle('is-visible', String(i) === cual);
    });
  });

  // Preferencias: antes (captura de la modal) y después (sección redibujada,
  // donde se elige un idioma y se guarda)
  window.DEMOS_DOQMIND.preferencias = function () {
    var RUTA = 'assets/projects/doqmind-platform/';
    function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
    function a(x, y, w, h, clase, dentro) {
      return '<div class="dmp-a ' + (clase || '') + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '">' + (dentro || '') + '</div>';
    }
    function bt(x, y, w, h, clase, dentro, extra) {
      return '<button type="button" class="dmp-a ' + clase + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '" ' + extra + '>' + dentro + '</button>';
    }
    function ico(d) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg>'; }

    var s = a(0, 0, 1785, 58, 'dmp-barra') + a(16, 11, 49, 38, '', '<img src="' + RUTA + '04-layout-logo.png" alt="DOQMIND">');
    [[113, 'Tasks'], [196, 'Projects'], [298, 'Assets'], [381, 'Baskets'], [481, 'Compare+']].forEach(function (t) { s += a(t[0], 20, 100, 20, 'dmp-16 dmp-blanco', t[1]); });
    s += a(1502, 18, 90, 20, 'dmp-16 dmp-blanco', 'DOQMIND');
    [['M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z', 1605],
     ['M12 2 4 5v6c0 5 3.500 9 8 11 4.500-2 8-6 8-11V5zm0 10h6c-.500 3.500-3 6.500-6 8v-8H6V6.500l6-2.300z', 1648],
     ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2-6h4l.500 3 2.500 1.500 3-1 2 3.500-2.500 2v2l2.500 2-2 3.500-3-1-2.500 1.500-.500 3h-4l-.500-3L7 18l-3 1-2-3.500L4.500 13v-2L2 9l2-3.500 3 1L9.500 5z', 1692],
     ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3 0-8 1.500-8 4v2h16v-2c0-2.500-5-4-8-4z', 1736]
    ].forEach(function (t) { s += a(t[1], 18, 21, 21, 'dmp-blanco', ico(t[0])); });
    s += a(0, 58, 286, 946, 'dmp-lateral') + a(10, 73, 150, 22, 'dmp-18 dmp-b', 'Preferences') + a(248, 74, 19, 19, 'dmp-gris', ico('M11 11h9v2h-9v5l-7-6 7-6zM4 5h0zM21 5h2v14h-2z'));
    s += a(10, 109, 267, 2, 'dmp-linea') + a(10, 120, 267, 45, 'dmp-activo') + a(20, 133, 200, 20, 'dmp-b', 'Language');
    ['Reset password', 'Backup-person for projects', 'Default module', 'Personal access tokens'].forEach(function (n, k) { s += a(20, 178 + k * 45, 240, 20, '', n); });
    s += a(62, 960, 90, 20, 'dmp-gris', 'Powered by') + a(161, 944, 64, 50, '', '<img src="' + RUTA + '05-filtros-marca.png" alt="">');
    // contenido
    s += a(541, 86, 200, 22, 'dmp-16 dmp-b', 'Language') + a(541, 128, 835, 158, 'dmp-tarjeta') + a(561, 152, 250, 20, 'dmp-b', 'Select a Language');
    s += bt(561, 180, 795, 33, 'dmp-select', '<span>Select</span>' + ico('m7 9 5 5 5-5-1-1-4 4-4-4z'), 'data-dmp="lista" aria-expanded="false"');
    s += bt(561, 233, 100, 33, 'dmp-guardar', 'Save', 'data-dmp="guardar" disabled');
    s += a(561, 218, 795, 208, 'dmp-lista', [1, 2, 3, 4, 5, 6].map(function (n) { return '<button type="button" data-dmp="elegir">Language ' + n + '</button>'; }).join(''));

    var vistas = [
      { en: 'Before', es: 'Antes', html: '<img class="dmc-antes" src="' + RUTA + '06-preferencias-antes.png" width="1785" height="1004" alt="Preferences handled in a modal window">',
        pie: bi('Preferences inside a modal window.', 'Preferencias dentro de una ventana modal.') },
      { en: 'After', es: 'Después', html: '<div class="dmp"><div class="dmp-lienzo">' + s + '</div></div>',
        pie: bi('A dedicated section. Choose a language to enable Save.', 'Una sección propia. Elige un idioma para activar Save.') }
    ];
    return '<div class="dmc"><div class="dmc-pestanas">' + vistas.map(function (v, k) {
        return '<button type="button" data-dm-vista="' + k + '" aria-pressed="' + (k === 0) + '">' + bi(v.en, v.es) + '</button>';
      }).join('') + '</div><div class="dmc-paneles">' + vistas.map(function (v, k) {
        return '<div class="dmc-panel' + (k === 0 ? ' is-visible' : '') + '">' + v.html + '<p class="pv-caption">' + v.pie + '</p></div>';
      }).join('') + '</div></div>';
  };

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var caja = e.target.closest('.dmp');
    if (!caja) {
      Array.prototype.forEach.call(document.querySelectorAll('.dmp.is-lista'), function (c) { c.classList.remove('is-lista'); });
      return;
    }
    var el = e.target.closest('[data-dmp]');
    var que = el && el.getAttribute('data-dmp');
    var select = caja.querySelector('.dmp-select');
    var guardar = caja.querySelector('.dmp-guardar');
    if (que === 'lista') caja.classList.toggle('is-lista');
    else {
      caja.classList.remove('is-lista');
      if (que === 'elegir') { select.querySelector('span').textContent = el.textContent; select.classList.add('is-elegido'); guardar.disabled = false; }
      if (que === 'guardar') guardar.disabled = true;
    }
    select.setAttribute('aria-expanded', String(caja.classList.contains('is-lista')));
  });

  // Gantt chart: antes y después de cambiar la herramienta integrada
  window.DEMOS_DOQMIND.gantt = function () {
    var RUTA = 'assets/projects/doqmind-platform/07-gantt-';
    function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
    var vistas = [
      { en: 'Before', es: 'Antes', archivo: 'antes', w: 1785, h: 1004, alt: 'Gantt chart with the previous free tool',
        pie: bi('The previous free tool.', 'La herramienta gratuita anterior.') },
      { en: 'After', es: 'Después', archivo: 'despues', w: 1549, h: 943, alt: 'Schedule section with the new Gantt integration',
        pie: bi('The new integration, fitted into the layout and the design system.', 'La nueva integración, acoplada al layout y al design system.') }
    ];
    return '<div class="dmc"><div class="dmc-pestanas">' + vistas.map(function (v, k) {
        return '<button type="button" data-dm-vista="' + k + '" aria-pressed="' + (k === 0) + '">' + bi(v.en, v.es) + '</button>';
      }).join('') + '</div><div class="dmc-paneles">' + vistas.map(function (v, k) {
        return '<div class="dmc-panel' + (k === 0 ? ' is-visible' : '') + '"><img class="dmc-antes" src="' + RUTA + v.archivo + '.png" width="' + v.w + '" height="' + v.h + '" alt="' + v.alt + '"><p class="pv-caption">' + v.pie + '</p></div>';
      }).join('') + '</div></div>';
  };

  // Búsquedas compartidas: pantallas de Figma (1785 x 1004) con zonas tocables
  window.DEMOS_DOQMIND.compartidas = function () {
    var RUTA = 'assets/projects/doqmind-platform/11-compartidas-';
    function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
    function pos(x, y, w, h) { return 'style="left:' + (x / 17.85) + '%;top:' + (y / 10.04) + '%;width:' + (w / 17.85) + '%;height:' + (h / 10.04) + '%"'; }
    function img(nombre, alt, clase) { return '<img class="' + clase + '" src="' + RUTA + nombre + '.png" width="1785" height="1004" alt="' + alt + '">'; }
    function zona(x, y, w, h, que, etiqueta, accion) {
      return '<button type="button" class="dms-zona' + (accion ? ' is-accion' : '') + '" ' + pos(x, y, w, h) + ' data-dms="' + que + '" aria-label="' + etiqueta + '"></button>';
    }
    // interruptores "visible por defecto" (el de la primera fila queda bajo el menú)
    var interruptores = '';
    for (var k = 1; k < 13; k++) {
      var encendido = k < 9;
      interruptores += '<button type="button" class="dms-switch' + (encendido ? ' era-on' : '') + '" ' + pos(1583, 373 + (k - 1) * 54, 33, 20) +
        ' data-dms="interruptor" role="switch" aria-checked="' + encendido + '" aria-label="Visible by default, row ' + (k + 1) + '"></button>';
    }
    var admin = '<div class="dms"><div class="dms-pantalla">' +
        '<div class="dms-lista">' + img('admin', 'Administration panel with the list of shared searches', '') + interruptores +
          zona(1568, 255, 170, 30, 'nueva', 'Add new search', true) + '</div>' +
        '<div class="dms-modal">' + img('nueva', 'New shared search window', '') +
          zona(1010, 563, 116, 33, 'cerrar', 'Add', true) + zona(881, 563, 119, 33, 'cerrar', 'Cancel') + zona(1103, 140, 30, 30, 'cerrar', 'Close') + '</div>' +
      '</div></div>';
    var vistas = [
      { en: 'Administrator', es: 'Administrador', html: admin,
        pie: bi('Press "Add New Search" to see the form, and switch which searches are visible by default.', 'Toca "Add New Search" para ver el formulario, y cambia cuáles se ven por defecto.') },
      { en: 'User', es: 'Usuario', html: img('usuario', 'Sidebar of a user with saved and shared searches', 'dmc-antes'),
        pie: bi('Shared searches in the sidebar: they can be duplicated, but only edited from the administration panel.', 'Búsquedas compartidas en el sidebar: se pueden duplicar, pero solo se editan desde administración.') }
    ];
    return '<div class="dmc"><div class="dmc-pestanas">' + vistas.map(function (v, n) {
        return '<button type="button" data-dm-vista="' + n + '" aria-pressed="' + (n === 0) + '">' + bi(v.en, v.es) + '</button>';
      }).join('') + '</div><div class="dmc-paneles">' + vistas.map(function (v, n) {
        return '<div class="dmc-panel' + (n === 0 ? ' is-visible' : '') + '">' + v.html + '<p class="pv-caption">' + v.pie + '</p></div>';
      }).join('') + '</div></div>';
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dms]');
    if (!el) return;
    var que = el.getAttribute('data-dms');
    if (que === 'interruptor') el.setAttribute('aria-checked', String(el.getAttribute('aria-checked') !== 'true'));
    else el.closest('.dms').classList.toggle('is-modal', que === 'nueva');
  });

  // Analíticas: momento actual y evolución en el tiempo, en pestañas
  window.DEMOS_DOQMIND.analiticas = function () {
    var RUTA = 'assets/projects/doqmind-platform/12-analiticas-';
    function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
    var vistas = [
      { en: 'Current', es: 'Momento actual', archivo: 'actual', w: 1549, h: 944, alt: 'Analytics dashboard, current snapshot',
        pie: bi('A snapshot of the present moment. Tap the image to enlarge it.', 'Una foto del momento actual. Toca la imagen para verla en grande.') },
      { en: 'Over time', es: 'En el tiempo', archivo: 'tiempo', w: 1549, h: 1176, alt: 'Analytics dashboard, performance over time',
        pie: bi('Performance over the selected period. Tap the image to enlarge it.', 'El desempeño en el periodo elegido. Toca la imagen para verla en grande.') }
    ];
    return '<div class="dmc"><div class="dmc-pestanas">' + vistas.map(function (v, k) {
        return '<button type="button" data-dm-vista="' + k + '" aria-pressed="' + (k === 0) + '">' + bi(v.en, v.es) + '</button>';
      }).join('') + '</div><div class="dmc-paneles">' + vistas.map(function (v, k) {
        return '<div class="dmc-panel' + (k === 0 ? ' is-visible' : '') + '"><img class="dmc-antes" src="' + RUTA + v.archivo + '.png" width="' + v.w + '" height="' + v.h + '" alt="' + v.alt + '"><p class="pv-caption">' + v.pie + '</p></div>';
      }).join('') + '</div></div>';
  };

  // Librería de recursos: portada con cuatro tarjetas; cada una abre su
  // listado y la miga "Resources library" regresa
  window.DEMOS_DOQMIND.libreria = function () {
    var RUTA = 'assets/projects/doqmind-platform/13-libreria-';
    var MED = {"inicio":[1550,944],"screens":[1785,1046],"automations":[1785,1046],"metadata":[1785,1046],"schedules":[1785,1046]};
    function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
    // zonas en px de cada captura
    function zona(vista, x, y, w, h, destino, etiqueta) {
      var m = MED[vista];
      return '<button type="button" class="dmr-zona' + (vista === 'inicio' ? ' is-tarjeta' : '') + '" style="left:' + (100 * x / m[0]) + '%;top:' + (100 * y / m[1]) + '%;width:' + (100 * w / m[0]) + '%;height:' + (100 * h / m[1]) + '%" data-dmr="' + destino + '" aria-label="' + etiqueta + '"></button>';
    }
    var zonas = {
      inicio: zona('inicio', 260, 138, 242, 178, 'screens', 'Open Screens') + zona('inicio', 523, 138, 242, 178, 'automations', 'Open Automations') +
        zona('inicio', 786, 138, 242, 178, 'metadata', 'Open Metadata') + zona('inicio', 1048, 138, 242, 178, 'schedules', 'Open Schedules'),
      screens: zona('screens', 18, 80, 146, 26, 'inicio', 'Back to Resources library'),
      automations: zona('automations', 305, 76, 148, 26, 'inicio', 'Back to Resources library'),
      metadata: zona('metadata', 18, 76, 148, 26, 'inicio', 'Back to Resources library'),
      schedules: zona('schedules', 18, 76, 148, 26, 'inicio', 'Back to Resources library')
    };
    var vistas = ['inicio', 'screens', 'automations', 'metadata', 'schedules'];
    return '<div class="dmr"><div class="dmr-marco">' + vistas.map(function (v) {
        return '<div class="dmr-vista' + (v === 'inicio' ? ' is-visible' : '') + '" data-vista="' + v + '"><div class="dmr-captura">' +
          '<img src="' + RUTA + v + '.png" width="' + MED[v][0] + '" height="' + MED[v][1] + '" alt="Resources library: ' + v + '">' + zonas[v] + '</div></div>';
      }).join('') + '</div>' +
      '<p class="pv-caption" aria-live="polite"><span class="dmr-en-inicio">' + bi('Open any of the four cards.', 'Abre cualquiera de las cuatro tarjetas.') + '</span>' +
      '<span class="dmr-en-lista">' + bi('Press "Resources library", top left, to go back.', 'Toca "Resources library", arriba a la izquierda, para volver.') + '</span></p></div>';
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dmr]');
    if (!el) return;
    var caja = el.closest('.dmr');
    var destino = el.getAttribute('data-dmr');
    caja.classList.toggle('en-lista', destino !== 'inicio');
    Array.prototype.forEach.call(caja.querySelectorAll('.dmr-vista'), function (v) {
      v.classList.toggle('is-visible', v.getAttribute('data-vista') === destino);
    });
  });
})();
