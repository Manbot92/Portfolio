/* ===================================================================
   MOCKUP INTERACTIVO DEL VIEWER (versión final, 1512 x 982)
   La base es la pantalla de "Remove dots pattern" (13). El sidebar abre y
   cierra, y sus pestañas cambian el panel. Anotaciones, barcodes y
   checklist son recortes de sus pantallas reales; páginas, capas y
   separaciones están redibujadas para que respondan.
   =================================================================== */
(function () {
  if (!window.DEMOS_DOQMIND) return;
  var RUTA = 'assets/projects/doqmind-viewer/';

  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var OJO = ico('<path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="dmw-raya" d="M4 20 20 4"/>');

  // [id, nombre, icono, y en la pantalla original]
  var PESTANAS = [
    ['paginas', 'Pages', '<path d="M9 3h8l4 4v10H9zM9 7H4v14h12v-4"/>', 341],
    ['capas', 'Layers', '<path d="M12 4 3 9l9 5 9-5zM3 14l9 5 9-5"/>', 411],
    ['separaciones', 'Separations', '<path d="M12 3s7 7 7 11.500a7 7 0 0 1-14 0C5 10 12 3 12 3z"/><path d="M12 3v18a7 7 0 0 1-7-6.500C5 10 12 3 12 3z" fill="currentColor"/>', 481],
    ['anotaciones', 'Annotations', '<path d="M3 4h18v13h-4v4l-5-4H3zM7 8h10M7 11h10M7 14h6"/>', 550],
    ['barcodes', 'Barcodes', '<path stroke-width="2" d="M4 6v12M7 6v12M9.500 6v12M13 6v12M15 6v12M18 6v12M20.500 6v12"/>', 620],
    ['checklist', 'Checklist', '<path d="m3 6 2 2 3-3M3 15l2 2 3-3M12 7h9M12 16h9"/>', 690]
  ];

  function pos(x, y, w, h) { return 'style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '"'; }
  // trozo de una captura: archivo, origen (sx, sy), tamaño y destino (x, y)
  function recorte(archivo, sx, sy, w, h, x, y, extra) {
    return '<div class="dmw-a dmw-recorte ' + (extra || '') + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + ';--sx:' + sx + ';--sy:' + sy + ';background-image:url(' + RUTA + archivo + ')"></div>';
  }
  function fila(nombre, apagada, color) {
    return '<button type="button" class="dmw-fila" data-dmw="ojo" aria-pressed="' + !apagada + '">' +
      (color ? '<i style="background:' + color + '"></i>' : '') + '<span>' + nombre + '</span>' + OJO + '</button>';
  }

  function panelPaginas() {
    function pagina(n, sx, sy) {
      return '<button type="button" class="dmw-pagina" data-dmw="pagina" aria-pressed="' + (n === 1) + '" aria-label="Page ' + n + '">' +
        '<span class="dmw-mini" style="--sx:' + sx + ';--sy:' + sy + ';background-image:url(' + RUTA + '06-release-pages.webp)"></span><b>' + n + '</b></button>';
    }
    return '<div class="dmw-paginas">' + pagina(1, 121, 198) + pagina(2, 121, 576) + '</div>';
  }
  function panelCapas() {
    var h = '<div class="dmw-titulo">All Layers</div>';
    for (var k = 0; k < 14; k++) h += fila('Layer name', k === 2 || k === 6 || k === 7);
    return h;
  }
  function panelSeparaciones() {
    return '<div class="dmw-titulo">Process Colors</div>' + fila('Cyan', false, '#00bfff') + fila('Magenta', false, '#d0467b') + fila('Yellow', false, '#ffff00') + fila('Black', false, '#000') +
      '<hr><div class="dmw-titulo">Spot Colors</div>' + fila('PANTONE 200 C', false, '#bd0f34') + fila('PANTONE 411 C', false, '#5e5250') + fila('PANTONE 199 C', false, '#d50032');
  }

  window.DEMOS_DOQMIND.viewer = function () {
    var paneles = {
      paginas: panelPaginas(), capas: panelCapas(), separaciones: panelSeparaciones(),
      anotaciones: recorte('11-anotaciones-hilo.webp', 49, 99, 421, 882, 0, 0),
      barcodes: recorte('08-barcodes-lista.png', 49, 100, 421, 882, 0, 0),
      checklist: recorte('09-checklist-respuestas.webp', 49, 99, 421, 882, 0, 0)
    };
    var h = '<div class="dmw" role="group" aria-label="DOQMIND Viewer"><div class="dmw-pantalla">';
    h += '<img class="dmw-base" src="' + RUTA + '13-fondo-plano.webp" width="1512" height="982" alt="DOQMIND Viewer, final version">';
    // zona de trabajo: fondo plano y documento, que se corre al abrir el panel
    h += '<div class="dmw-a dmw-lienzo" ' + pos(31, 101, 1481, 881) + '></div>';
    h += recorte('13-fondo-plano.webp', 412, 109, 689, 838, 412, 109, 'dmw-documento');
    // documento B apagado: se copia encima el interruptor apagado de al lado
    h += recorte('13-fondo-plano.webp', 1275, 63, 40, 24, 1131, 63);
    // sidebar
    h += '<div class="dmw-a dmw-lateral" ' + pos(0, 100, 496, 882) + '>';
    h += '<div class="dmw-a dmw-riel" ' + pos(0, 0, 49, 882) + '>' + PESTANAS.map(function (p) {
      return '<button type="button" class="dmw-a" ' + pos(0, p[3] - 135, 49, 69) + ' data-dmw="pestana" data-v="' + p[0] + '" aria-pressed="' + (p[0] === 'anotaciones') + '" aria-label="' + p[1] + '" title="' + p[1] + '">' + ico(p[2]) + '</button>';
    }).join('') + '</div>';
    h += '<div class="dmw-a dmw-panel" ' + pos(49, 0, 422, 882) + '>' + PESTANAS.map(function (p) {
      return '<div class="dmw-vista' + (p[0] === 'anotaciones' ? ' is-visible' : '') + '" data-vista="' + p[0] + '">' + paneles[p[0]] + '</div>';
    }).join('') + '<div class="dmw-pie">Powered by <b>DOQ<br>MIND</b></div></div>';
    h += '</div>';
    h += '<button type="button" class="dmw-a dmw-flecha" ' + pos(13, 521, 29, 29) + ' data-dmw="lateral" aria-expanded="false" aria-label="Open or close the side panel">' + ico('<path d="m9 6 6 6-6 6"/>') + '</button>';
    return h + '</div></div>';
  };

  function todas(caja, s) { return Array.prototype.slice.call(caja.querySelectorAll(s)); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dmw]');
    if (!el) return;
    var caja = el.closest('.dmw');
    var que = el.getAttribute('data-dmw');
    if (que === 'lateral') el.setAttribute('aria-expanded', String(caja.classList.toggle('is-lateral')));
    else if (que === 'pestana') {
      var v = el.getAttribute('data-v');
      todas(caja, '[data-dmw="pestana"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
      todas(caja, '.dmw-vista').forEach(function (p) { p.classList.toggle('is-visible', p.getAttribute('data-vista') === v); });
    }
    else if (que === 'ojo') el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
    else if (que === 'pagina') todas(caja, '[data-dmw="pagina"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
  });
})();
