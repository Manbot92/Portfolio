/* ===================================================================
   MOCKUP INTERACTIVO DE BÚSQUEDA Y FILTROS (DOQMIND, sección Assets)
   Se dibuja con las medidas de la pantalla de Figma (1785 x 1004).
   --x, --y, --w y --h son esas medidas; el CSS las pone a escala.
   =================================================================== */
(function () {
  var RUTA = 'assets/projects/doqmind-platform/';
  var NOMBRES = ['Jeff Hills', 'Mark Andrew', 'Crystal Bale', 'Jhon Doe', 'Amandine Best', 'Carl Benz'];
  var CONDICIONES = ['Equals to', 'Is empty', 'Does not equal', 'Is not empty'];

  var D = {
    lupa: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
    abajo: '<path d="m6 9 6 6 6-6"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    pin: '<path fill="currentColor" d="M15 3l6 6-2 1-3 3 .5 4-1.5 1.5-4-4-5 5-1-1 5-5-4-4L7.5 8l4 .5 3-3z"/>',
    asa: '<path stroke-width="3" d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
    persona: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3.500-5 7-5s7 1 7 5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    cesta: '<path d="M3 10h18l-2 9H5zM8 10l3-6M16 10l-3-6M9 14h6"/>',
    flecha: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    sobre: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',
    bajar: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    guardar: '<path d="M4 5h16v15H4zM4 9h16M12 12v5M9 15l3 3 3-3"/>',
    basura: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
    doc: '<path d="M6 3h9l4 4v14H6zM9 14l2 2 4-4"/>',
    docX: '<path d="M6 3h9l4 4v14H6zM9.500 12l5 5M14.500 12l-5 5"/>',
    docHora: '<path d="M11 21H6V3h9l4 4v4"/><circle cx="16.500" cy="17" r="4"/><path d="M16.500 15v2l1.500 1"/>',
    imagen: '<path d="M4 4h16v16H4zM4 17l5-5 4 4 3-3 4 4"/>',
    escudo: '<path d="M12 3 5 6v6c0 4.500 3 8 7 9 4-1 7-4.500 7-9V6z"/>',
    tuerca: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.500" stroke-dasharray="3.500 2.400"/>',
    cuadricula: '<path stroke-width="4" d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01"/>',
    colapsar: '<path d="M20 12H9M13 7l-5 5 5 5M4 5v14"/>',
    lista: '<path d="M5 7h14M5 12h14M5 17h14"/>',
    cuatro: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
    orden: '<path d="M5 7h14M5 12h9M5 17h5"/>',
    puntos: '<path stroke-width="3" d="M12 6h.01M12 12h.01M12 18h.01"/>',
    subir: '<path d="M6 3h9l4 4v14H6zM12 17v-6M9 13l3-3 3 3"/>',
    carpeta: '<path d="M3 6h6l2 2h10v11H3zM12 11v5M9.500 13.500h5"/>',
    mascirculo: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'
  };

  function ico(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + D[n] + '</svg>'; }
  // pieza colocada en la pantalla
  function a(x, y, w, h, clase, dentro, extra, etiqueta) {
    var t = etiqueta || 'div';
    return '<' + t + ' class="dmf-a ' + (clase || '') + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '" ' + (extra || '') + '>' + (dentro || '') + '</' + t + '>';
  }
  function bt(x, y, w, h, clase, dentro, extra) { return a(x, y, w, h, clase, dentro, 'type="button" ' + (extra || ''), 'button'); }

  function dentroChip(nombre) {
    return '<i class="dmf-asa">' + ico('asa') + '</i><i class="dmf-pin">' + ico('pin') + '</i><span>' + nombre + '</span><i class="dmf-cheuron">' + ico('abajo') + '</i><b></b>';
  }

  // Panel "Add Filter": se elige el dato, la condición y los valores
  var FILTROS = ['Customer', 'Modified', 'Version', 'Printer Name Contains', 'Uploaded By', 'Label', 'Packaging type', 'Brand', 'Iteration'];
  var YA_PUESTOS = ['Customer', 'Modified', 'Version', 'Printer Name Contains'];

  function valoresDe(filtro) {
    if (filtro === 'Customer' || filtro === 'Uploaded By') return NOMBRES;
    return [1, 2, 3, 4, 5, 6].map(function (n) { return filtro + ' ' + n; });
  }
  function fila(texto) { return '<button type="button" class="dmf-nombre" data-dmf="marcar-nuevo" aria-pressed="false"><i></i><span>' + texto + '</span></button>'; }

  function panelNuevo() {
    return '<div class="dmf-nuevo">' +
      '<p>Add Filter</p>' +
      '<div class="dmf-nuevo-campo">' +
        '<button type="button" class="dmf-caja dmf-select" data-dmf="lista-filtros"><span class="dmf-cual">Select filter</span>' + ico('abajo') + '</button>' +
        '<div class="dmf-menu dmf-menu-filtros"><div class="dmf-opciones-busca">' + ico('lupa') + '<span>Search</span></div>' +
          FILTROS.map(function (f) { return '<button type="button" data-dmf="elegir-filtro">' + f + '</button>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="dmf-nuevo-detalle">' +
        '<div class="dmf-nuevo-campo">' +
          '<button type="button" class="dmf-caja dmf-select" data-dmf="lista-cond"><span class="dmf-cond-nueva">Equals to</span>' + ico('abajo') + '</button>' +
          '<div class="dmf-menu dmf-menu-cond">' + CONDICIONES.map(function (c) { return '<button type="button" data-dmf="elegir-cond">' + c + '</button>'; }).join('') + '</div>' +
        '</div>' +
        '<hr><div class="dmf-caja dmf-campo dmf-nuevo-busca">' + ico('lupa') + '<span>Search</span></div>' +
        '<div class="dmf-nuevo-cuenta"><span class="dmf-gris">0 selected</span><button type="button" class="dmf-link" data-dmf="todos-nuevo">Select All</button></div>' +
        '<hr><div class="dmf-valores"></div>' +
      '</div>' +
      '<hr><div class="dmf-nuevo-pie">' +
        '<button type="button" class="dmf-switch" data-dmf="fijar" aria-pressed="false"><i></i>Pin to Filters bar</button>' +
        '<button type="button" class="dmf-caja dmf-aplicar" data-dmf="agregar" disabled>Apply</button>' +
      '</div></div>';
  }

  function pantalla() {
    var h = '';
    // barra superior
    h += a(0, 0, 1785, 56, 'dmf-barra');
    h += a(16, 11, 49, 38, '', '<img src="' + RUTA + '04-layout-logo.png" alt="DOQMIND">');
    h += a(273, 12, 100, 35, 'dmf-tab-on');
    [[113, 'Tasks'], [196, 'Projects'], [298, 'Assets'], [393, 'Baskets'], [493, 'Compare+']].forEach(function (t) {
      h += a(t[0], 20, 100, 20, 'dmf-t16 dmf-blanco' + (t[1] === 'Assets' ? ' dmf-b' : ''), t[1]);
    });
    h += a(1502, 18, 90, 20, 'dmf-t16 dmf-blanco', 'DOQMIND');
    [['cuadricula', 1605], ['escudo', 1648], ['tuerca', 1692], ['persona', 1736]].forEach(function (t) { h += a(t[1], 18, 21, 21, 'dmf-blanco', ico(t[0])); });
    // menú lateral
    h += a(0, 56, 286, 948, 'dmf-lateral');
    h += a(10, 71, 120, 22, 'dmf-t18 dmf-b', 'Assets') + a(247, 71, 19, 19, 'dmf-gris', ico('colapsar'));
    h += a(10, 106, 267, 2, 'dmf-linea') + a(10, 117, 267, 45, 'dmf-activo') + a(10, 216, 267, 2, 'dmf-linea');
    [[140, 'All Assets', 1], [185, 'Watched Folders'], [282, 'Waiting for your approval'], [327, 'Awaiting Approval'], [372, 'External Approval'], [417, 'Approved'], [462, 'Rejected']].forEach(function (m) {
      h += a(21, m[0] - 8, 16, 16, 'dmf-gris', ico('persona')) + a(48, m[0] - 10, 220, 20, m[2] ? 'dmf-b' : '', m[1]);
    });
    h += a(10, 233, 150, 20, 'dmf-b', 'Saved Filters');
    h += a(68, 499, 145, 20, 'dmf-azul', 'Save Current Search') + a(213, 500, 18, 18, 'dmf-azul', ico('mascirculo'));
    h += a(62, 958, 90, 20, 'dmf-gris', 'Powered by') + a(161, 942, 64, 50, '', '<img src="' + RUTA + '05-filtros-marca.png" alt="">');
    // encabezado
    h += a(286, 56, 1499, 123, 'dmf-cabeza');
    h += a(309, 78, 18, 18, 'dmf-gris', ico('imagen')) + a(334, 77, 60, 20, 'dmf-gris', 'Assets &rsaquo;') + a(397, 76, 90, 22, 'dmf-t16 dmf-b', 'Folder 1');
    h += a(1265, 71, 210, 33, 'dmf-caja') + a(1273, 78, 162, 20, '', 'Add To Quick Compare') + a(1435, 71, 1, 33, 'dmf-linea') + a(1446, 78, 18, 18, 'dmf-cero', '0');
    h += a(1485, 71, 135, 33, 'dmf-prim', ico('subir') + 'Upload Asset') + a(1630, 71, 135, 33, 'dmf-prim', ico('carpeta') + 'New Folder');
    // búsqueda y filtros
    h += a(307, 128, 244, 31, 'dmf-caja dmf-campo', ico('lupa') + '<span>Search</span>' + ico('info'));
    h += a(561, 128, 1200, 31, 'dmf-fila-filtros',
      '<span class="dmf-fijos">' +
        '<button type="button" class="dmf-caja dmf-chip dmf-cliente" data-dmf="abrir" aria-expanded="false">' + dentroChip('Customer') + '</button>' +
        ['Publication Date', 'Version', 'Title'].map(function (n) { return '<span class="dmf-caja dmf-chip" tabindex="0">' + dentroChip(n) + '</span>'; }).join('') +
      '</span><span class="dmf-agregados"></span>' +
      '<button type="button" class="dmf-caja dmf-mas" data-dmf="nuevo" aria-label="Add filter" aria-expanded="false">' + ico('mas') + '<span>Add Filter</span></button>' +
      '<button type="button" class="dmf-link dmf-reset" data-dmf="reset">Reset</button>');
    // resultados y acciones en masa
    h += a(297, 200, 17, 17, 'dmf-caja') + a(324, 198, 90, 20, 'dmf-b', '12 Results') + a(424, 198, 90, 20, 'dmf-gris', '0 Selected');
    ['cesta', 'flecha', 'sobre', 'bajar', 'guardar', 'basura'].forEach(function (n, k) { h += a(519 + k * 36, 199, 18, 18, 'dmf-gris', ico(n)); });
    h += a(1577, 192, 103, 32, 'dmf-caja dmf-sort', '<span>Sort</span>' + ico('orden') + ico('abajo'));
    h += a(1702, 192, 33, 33, 'dmf-caja dmf-centro', ico('lista')) + a(1740, 192, 33, 33, 'dmf-prim', ico('cuatro'));
    // carpetas
    [['Artworks', '2 Files'], ['Legals', '3 Files'], ['Brief', '1 File'], ['Resources', '3 Files'], ['Branding', '10 Files'], ['Pictures', '22 Files'], ['Marketing', '3 Files']].forEach(function (c, k) {
      var x = 296 + k * 209;
      h += a(x, 235, 202, 181, 'dmf-tarjeta') + a(x, 352, 202, 1, 'dmf-linea');
      h += a(x + 62, 265, 78, 59, '', '<svg viewBox="0 0 78 59" aria-hidden="true"><path fill="#fdb94b" d="M6 0h22l10 10h34a6 6 0 0 1 6 6v37a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z"/></svg>');
      h += a(x + 6, 361, 160, 20, '', c[0]) + a(x + 6, 387, 160, 20, 'dmf-gris', c[1]) + a(x + 174, 361, 18, 18, 'dmf-gris', ico('puntos'));
    });
    // archivos: [miniatura, estado]
    [['', 'hora'], ['verde', 'ok'], ['rojo', 'no'], ['', 'hora'], ['rojo', 'hora']].forEach(function (f, k) {
      var x = 296 + k * 209;
      h += a(x, 424, 202, 181, 'dmf-tarjeta') + a(x, 535, 202, 1, 'dmf-linea');
      if (f[0] === 'verde') h += a(x + 62, 437, 66, 92, '', '<img src="' + RUTA + '05-filtros-arte-1.png" alt="">');
      else if (f[0] === 'rojo') h += a(x + 18, 440, 164, 90, '', '<img src="' + RUTA + '05-filtros-arte-2.png" alt="">');
      else h += a(x + 73, 444, 56, 73, '', '<svg viewBox="0 0 56 73" aria-hidden="true"><path fill="#cbd5e1" d="M4 0h28v18a4 4 0 0 0 4 4h20v47a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4zm32 0 20 19H36z"/></svg>');
      h += a(x + 6, 544, 160, 20, '', 'Filename_01.jpg') + a(x + 174, 544, 18, 18, 'dmf-gris', ico('puntos'));
      h += a(x + 6, 573, 50, 20, 'dmf-gris', '12Mb') + a(x + 90, 573, 20, 20, 'dmf-gris', ico('cesta'));
      h += a(x + 161, 571, 35, 23, 'dmf-centro ' + (f[1] === 'ok' ? 'dmf-ok' : f[1] === 'no' ? 'dmf-no' : 'dmf-gris'), ico(f[1] === 'ok' ? 'doc' : f[1] === 'no' ? 'docX' : 'docHora'));
    });
    return h;
  }

  // Panel del filtro Customer
  function panel() {
    var h = a(561, 161, 250, 392, 'dmf-panel');
    h += bt(571, 172, 230, 33, 'dmf-caja dmf-select', '<span class="dmf-cond">Equals to</span>' + ico('abajo'), 'data-dmf="condiciones" aria-expanded="false"');
    h += a(561, 214, 250, 1, 'dmf-linea');
    h += a(571, 225, 230, 33, 'dmf-caja dmf-campo', ico('lupa') + '<input type="text" placeholder="Search" aria-label="Search customer" data-dmf="buscar">', '', 'label');
    h += a(571, 267, 110, 20, 'dmf-gris dmf-cuenta', '0 selected') + bt(731, 267, 70, 20, 'dmf-link', 'Select All', 'data-dmf="todos"');
    h += a(561, 293, 250, 1, 'dmf-linea');
    h += a(561, 298, 250, 198, 'dmf-nombres', NOMBRES.map(function (n) {
      return '<button type="button" class="dmf-nombre" data-dmf="marcar" aria-pressed="false"><i></i><span>' + n + '</span></button>';
    }).join(''));
    h += a(561, 500, 250, 1, 'dmf-linea');
    h += bt(571, 517, 40, 20, 'dmf-link', 'Clear', 'data-dmf="limpiar"');
    h += bt(691, 510, 110, 33, 'dmf-caja dmf-centro dmf-b', 'Apply', 'data-dmf="aplicar"');
    // lista de condiciones
    h += a(571, 209, 230, 183, 'dmf-opciones',
      '<div class="dmf-opciones-busca">' + ico('lupa') + '<span>Search</span></div>' +
      CONDICIONES.map(function (c) { return '<button type="button" data-dmf="elegir">' + c + '</button>'; }).join(''));
    return '<div class="dmf-desplegable">' + h + '</div>';
  }

  window.DEMOS_DOQMIND.filtrosVivos = function () {
    return '<div class="dmf is-zoom is-vacio">' +
      '<div class="dmc-pestanas dmf-estados">' +
        '<button type="button" data-dmf="estado" data-v="vacio" aria-pressed="true"><span lang="en">No filters yet</span><span lang="es">Sin filtros</span></button>' +
        '<button type="button" data-dmf="estado" data-v="fijos" aria-pressed="false"><span lang="en">Pinned filters</span><span lang="es">Con filtros fijados</span></button>' +
      '</div>' +
      '<div class="dmf-marco"><div class="dmf-lienzo">' + pantalla() + panel() + panelNuevo() + '</div></div>' +
      '<button type="button" class="dml-control" data-dmf="zoom">' +
        '<span class="dmf-si-zoom"><span lang="en">See the full screen</span><span lang="es">Ver la pantalla completa</span></span>' +
        '<span class="dmf-si-completa"><span lang="en">Zoom in on the filters</span><span lang="es">Acercar los filtros</span></span>' +
      '</button></div>';
  };

  /* ---- Comportamiento ---- */
  function todas(caja, s) { return Array.prototype.slice.call(caja.querySelectorAll(s)); }
  function marcados(caja) { return todas(caja, '.dmf-nombre[aria-pressed="true"]').length; }
  function contar(caja) { caja.querySelector('.dmf-cuenta').textContent = marcados(caja) + ' selected'; }
  function abrir(caja, si) {
    caja.classList.toggle('is-abierto', si);
    caja.classList.remove('is-opciones');
    caja.classList.add('is-usado');
    caja.querySelector('.dmf-cliente').setAttribute('aria-expanded', String(si));
  }
  function aplicar(caja, n) {
    caja.classList.toggle('is-aplicado', n > 0);
    caja.querySelector('.dmf-cliente b').textContent = n || '';
  }

  function cerrarNuevo(caja) {
    caja.classList.remove('is-nuevo', 'is-menu-filtros', 'is-menu-cond', 'is-elegido');
    caja.querySelector('.dmf-mas').setAttribute('aria-expanded', 'false');
    caja.querySelector('.dmf-cual').textContent = 'Select filter';
    caja.querySelector('.dmf-cond-nueva').textContent = 'Equals to';
    caja.querySelector('.dmf-switch').setAttribute('aria-pressed', 'false');
    caja.querySelector('.dmf-valores').innerHTML = '';
    contarNuevo(caja);
  }
  function contarNuevo(caja) {
    var n = todas(caja, '.dmf-valores [aria-pressed="true"]').length;
    caja.querySelector('.dmf-nuevo-cuenta span').textContent = n + ' selected';
    caja.querySelector('.dmf-aplicar').disabled = !n;
  }
  function abrirNuevo(caja) {
    var si = !caja.classList.contains('is-nuevo');
    abrir(caja, false);
    cerrarNuevo(caja);
    if (!si) return;
    caja.classList.add('is-nuevo');
    var boton = caja.querySelector('.dmf-mas');
    boton.setAttribute('aria-expanded', 'true');
    // el panel sale debajo del botón, sin salirse de la zona acercada
    var x = 561 + boton.offsetLeft / (caja.querySelector('.dmf-lienzo').offsetWidth / 1785);
    caja.querySelector('.dmf-nuevo').style.setProperty('--x', Math.round(Math.min(x || 561, 1090)));
    // los datos que ya están en la barra salen apagados
    var puestos = todas(caja, '.dmf-agregados .dmf-chip span').map(function (s) { return s.textContent; });
    if (!caja.classList.contains('is-vacio')) puestos = puestos.concat(YA_PUESTOS);
    todas(caja, '[data-dmf="elegir-filtro"]').forEach(function (b) { b.disabled = puestos.indexOf(b.textContent) !== -1; });
  }
  function agregarChip(caja) {
    var chip = document.createElement('span');
    var fijo = caja.querySelector('.dmf-switch').getAttribute('aria-pressed') === 'true';
    chip.className = 'dmf-caja dmf-chip is-puesto' + (fijo ? ' is-fijo' : '');
    chip.tabIndex = 0;
    chip.innerHTML = dentroChip(caja.querySelector('.dmf-cual').textContent);
    chip.querySelector('b').textContent = todas(caja, '.dmf-valores [aria-pressed="true"]').length;
    chip.style.order = 50 + todas(caja, '.dmf-agregados .dmf-chip').length;
    caja.querySelector('.dmf-agregados').appendChild(chip);
    caja.classList.add('is-con-agregados');
    cerrarNuevo(caja);
  }
  function reiniciar(caja, todo) {
    todas(caja, '.dmf-nombre').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    caja.querySelector('.dmf-cond').textContent = 'Equals to';
    contar(caja); aplicar(caja, 0); abrir(caja, false); cerrarNuevo(caja);
    // al reiniciar se quedan los fijados (sin valores); al cambiar de vista, ninguno
    todas(caja, '.dmf-agregados .dmf-chip').forEach(function (c) {
      if (todo || !c.classList.contains('is-fijo')) c.remove(); else c.classList.remove('is-puesto');
    });
    caja.classList.toggle('is-con-agregados', !!caja.querySelector('.dmf-agregados .dmf-chip'));
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var caja = e.target.closest('.dmf');
    if (!caja) return;
    if (e.target.closest('.dmf-asa')) return;
    var el = e.target.closest('[data-dmf]');
    var que = el && el.getAttribute('data-dmf');
    if (que === 'abrir') cerrarNuevo(caja), abrir(caja, !caja.classList.contains('is-abierto'));
    else if (que === 'condiciones') caja.classList.toggle('is-opciones');
    else if (que === 'elegir') { caja.querySelector('.dmf-cond').textContent = el.textContent; caja.classList.remove('is-opciones'); }
    else if (que === 'marcar') { el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true')); contar(caja); }
    else if (que === 'todos' || que === 'limpiar') {
      todas(caja, '.dmf-nombre').forEach(function (b) { b.setAttribute('aria-pressed', String(que === 'todos')); });
      contar(caja);
    }
    else if (que === 'aplicar') { aplicar(caja, marcados(caja)); abrir(caja, false); }
    else if (que === 'reset') reiniciar(caja, false);
    else if (que === 'estado') {
      reiniciar(caja, true);
      todas(caja, '.dmf-chip').forEach(function (c) { c.style.order = ''; });
      caja.querySelector('.dmf-desplegable').style.transform = '';
      caja.classList.toggle('is-vacio', el.getAttribute('data-v') === 'vacio');
      caja.classList.remove('is-usado');
      todas(caja, '[data-dmf="estado"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
    }
    else if (que === 'nuevo') { abrirNuevo(caja); caja.classList.add('is-usado'); }
    else if (que === 'lista-filtros') { caja.classList.toggle('is-menu-filtros'); caja.classList.remove('is-menu-cond'); }
    else if (que === 'lista-cond') { caja.classList.toggle('is-menu-cond'); caja.classList.remove('is-menu-filtros'); }
    else if (que === 'elegir-filtro') {
      caja.querySelector('.dmf-cual').textContent = el.textContent;
      caja.querySelector('.dmf-valores').innerHTML = valoresDe(el.textContent).map(fila).join('');
      caja.classList.add('is-elegido');
      caja.classList.remove('is-menu-filtros');
      contarNuevo(caja);
    }
    else if (que === 'elegir-cond') { caja.querySelector('.dmf-cond-nueva').textContent = el.textContent; caja.classList.remove('is-menu-cond'); }
    else if (que === 'marcar-nuevo') { el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true')); contarNuevo(caja); }
    else if (que === 'todos-nuevo') { todas(caja, '.dmf-valores button').forEach(function (b) { b.setAttribute('aria-pressed', 'true'); }); contarNuevo(caja); }
    else if (que === 'fijar') el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
    else if (que === 'agregar') agregarChip(caja);
    else if (que === 'zoom') caja.classList.toggle('is-zoom');
    else if (!e.target.closest('.dmf-desplegable, .dmf-nuevo')) { abrir(caja, false); cerrarNuevo(caja); }
  });

  /* ---- Reordenar filtros arrastrando desde el asa ----
     El filtro tomado sigue al puntero; los demás se deslizan para hacerle
     sitio. Las posiciones se leen con offsetLeft, que no cambia mientras
     una animación está en curso. */
  var arrastre = null;
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function enOrden(caja) {
    return todas(caja, '.dmf-chip').filter(function (c) { return c.offsetParent; })
      .sort(function (x, y) { return x.offsetLeft - y.offsetLeft; });
  }
  // desliza un filtro desde "desde" px de diferencia hasta su sitio
  function deslizar(c, desde) {
    if (quieto) { c.style.transform = ''; return; }
    c.style.transition = 'none';
    c.style.transform = 'translateX(' + desde + 'px)';
    c.getBoundingClientRect();
    c.style.transition = 'transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1)';
    c.style.transform = '';
  }
  function mover(chip, paso) {
    var caja = chip.closest('.dmf');
    var lista = enOrden(caja);
    var i = lista.indexOf(chip);
    var k = i + paso;
    if (i < 0 || k < 0 || k >= lista.length) return;
    var antes = lista.map(function (c) { return [c, c.offsetLeft]; });
    lista.splice(i, 1);
    lista.splice(k, 0, chip);
    lista.forEach(function (c, n) { c.style.order = n + 1; });
    antes.forEach(function (par) {
      var c = par[0], delta = par[1] - c.offsetLeft;
      if (delta && !(arrastre && arrastre.chip === c)) deslizar(c, delta);
    });
    // el panel de Customer sigue a su filtro
    var cliente = caja.querySelector('.dmf-cliente');
    caja.querySelector('.dmf-desplegable').style.transform = cliente.offsetParent ? 'translateX(' + cliente.offsetLeft + 'px)' : '';
  }

  document.addEventListener('pointerdown', function (e) {
    var asa = e.target.closest && e.target.closest('.dmf-asa');
    if (!asa || arrastre || e.button > 0) return;
    e.preventDefault();
    var chip = asa.closest('.dmf-chip');
    var caja = chip.closest('.dmf');
    abrir(caja, false); cerrarNuevo(caja);
    chip.style.transition = 'none';
    chip.classList.add('is-arrastrado');
    caja.classList.add('is-moviendo');
    arrastre = { chip: chip, caja: caja, x: e.clientX, inicio: chip.offsetLeft, puntero: e.clientX, cuadro: 0 };
  });

  function seguir() {
    if (!arrastre) return;
    arrastre.cuadro = 0;
    var chip = arrastre.chip;
    var lista = enOrden(arrastre.caja);
    var ultimo = lista[lista.length - 1];
    var min = lista[0].offsetLeft;
    var max = ultimo.offsetLeft + ultimo.offsetWidth - chip.offsetWidth;
    var izq = Math.max(min, Math.min(max, arrastre.inicio + arrastre.puntero - arrastre.x));
    // cambia de puesto cuando su borde pasa la mitad del vecino
    for (var n = 0; n < 12; n++) {
      lista = enOrden(arrastre.caja);
      var i = lista.indexOf(chip), a = lista[i - 1], d = lista[i + 1];
      if (a && izq < a.offsetLeft + a.offsetWidth / 2) mover(chip, -1);
      else if (d && izq + chip.offsetWidth > d.offsetLeft + d.offsetWidth / 2) mover(chip, 1);
      else break;
    }
    chip.style.transform = 'translateX(' + (izq - chip.offsetLeft) + 'px)';
  }
  document.addEventListener('pointermove', function (e) {
    if (!arrastre) return;
    arrastre.puntero = e.clientX;
    if (!arrastre.cuadro) arrastre.cuadro = requestAnimationFrame(seguir);
  });
  function soltar() {
    if (!arrastre) return;
    if (arrastre.cuadro) cancelAnimationFrame(arrastre.cuadro);
    seguir();
    var chip = arrastre.chip;
    var resto = parseFloat((chip.style.transform.match(/-?[0-9.]+/) || [0])[0]);
    arrastre.caja.classList.remove('is-moviendo');
    arrastre = null;
    chip.classList.remove('is-arrastrado');
    deslizar(chip, resto);
  }
  document.addEventListener('pointerup', soltar);
  document.addEventListener('pointercancel', soltar);

  // con teclado: flechas izquierda y derecha sobre el filtro enfocado
  document.addEventListener('keydown', function (e) {
    var chip = e.target.closest && e.target.closest('.dmf-chip');
    if (!chip || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    e.stopPropagation();
    abrir(chip.closest('.dmf'), false);
    mover(chip, e.key === 'ArrowLeft' ? -1 : 1);
    chip.focus();
  }, true);

  document.addEventListener('input', function (e) {
    if (!e.target.getAttribute || e.target.getAttribute('data-dmf') !== 'buscar') return;
    var texto = e.target.value.toLowerCase();
    todas(e.target.closest('.dmf'), '.dmf-nombre').forEach(function (b) { b.hidden = b.textContent.toLowerCase().indexOf(texto) === -1; });
  });
})();
