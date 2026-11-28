/* ===================================================================
   MOCKUP INTERACTIVO DEL PRODUCT TOUR (DOQMIND)
   Usa las pantallas de Figma (1785 x 1004) y pone zonas tocables encima.
   La "cámara" se acerca a la parte de la pantalla donde está cada paso.
   =================================================================== */
(function () {
  if (!window.DEMOS_DOQMIND) return;
  var RUTA = 'assets/projects/doqmind-platform/09-tour-';

  // zona: [x, y, ancho, alto, a qué paso lleva, es la acción principal]
  var PASOS = [
    { camara: [785, 442], zonas: [[1638, 836, 87, 31, 1, true]],
      en: 'Press "Take Tour" on the new filters bar.', es: 'Toca "Take Tour" en la barra de filtros nueva.' },
    { camara: [240, 85], zonas: [[582, 123, 134, 33, 2, true], [292, 106, 28, 28, 0], [537, 106, 28, 28, 0]],
      en: 'Press "Add Filter".', es: 'Toca "Add Filter".' },
    { camara: [240, 85], zonas: [[591, 199, 280, 36, 3, true], [292, 178, 28, 28, 1], [537, 178, 28, 28, 0]],
      en: 'Open "Select Filter".', es: 'Abre "Select Filter".' },
    { camara: [240, 85], zonas: [[592, 300, 278, 33, 4, true], [292, 178, 28, 28, 2], [537, 178, 28, 28, 0]],
      en: 'Choose "Customer".', es: 'Elige "Customer".' },
    { camara: [240, 85], zonas: [[507, 305, 55, 33, 5, true], [297, 188, 28, 28, 2], [537, 188, 28, 28, 0]],
      en: 'Read the tip and press "Next".', es: 'Lee la ayuda y toca "Next".' },
    { camara: [240, 85], zonas: [[327, 336, 28, 28, 4], [532, 336, 28, 28, 0]],
      en: 'Tick a customer, then press "Next".', es: 'Marca un cliente y toca "Next".' }
  ];
  var IMAGENES = ['inicio', '1', '2', '3', '4', '5'];

  function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }
  function pos(x, y, w, h) { return 'style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '"'; }
  function zona(z, extra) {
    return '<button type="button" class="dmt-a dmt-zona' + (z[5] ? ' is-accion' : '') + '" ' + pos(z[0], z[1], z[2], z[3]) + ' data-dmt="ir" data-v="' + z[4] + '" aria-label="' + (z[5] ? 'Next step' : z[4] ? 'Previous step' : 'Close tour') + '"' + (extra || '') + '></button>';
  }

  window.DEMOS_DOQMIND.tour = function () {
    var capas = PASOS.map(function (p, i) {
      var dentro = '<img src="' + RUTA + IMAGENES[i] + '.png" width="1785" height="1004" alt="Product tour, screen ' + (i + 1) + '">' + p.zonas.map(function (z) { return zona(z); }).join('');
      if (i === 5) {
        for (var k = 0; k < 6; k++) {
          dentro += '<button type="button" class="dmt-a dmt-check' + (k === 0 ? ' is-accion' : '') + '" ' + pos(594, Math.round(389 + k * 33.1), 19, 19) + ' data-dmt="marcar" aria-pressed="false" aria-label="Customer ' + (k + 1) + '"></button>';
        }
        dentro += '<button type="button" class="dmt-a dmt-sig" ' + pos(502, 444, 55, 33) + ' data-dmt="fin">Next</button>';
      }
      return '<div class="dmt-paso' + (i === 0 ? ' is-visible' : '') + '">' + dentro + '</div>';
    }).join('');
    var pies = PASOS.map(function (p, i) { return '<span class="dmt-pie' + (i === 0 ? ' is-visible' : '') + '">' + bi(p.en, p.es) + '</span>'; }).join('');
    return '<div class="dmt" data-paso="0">' +
      '<div class="dmt-marco"><div class="dmt-pantalla">' + capas + '</div>' +
        '<div class="dmt-final"><p>' + bi('End of the sample. The real tour continues up to step 8.', 'Fin de la muestra. El tour real continúa hasta el paso 8.') + '</p>' +
        '<button type="button" data-dmt="ir" data-v="0">' + bi('Start again', 'Repetir') + '</button></div></div>' +
      '<p class="pv-caption" aria-live="polite">' + pies + '</p></div>';
  };

  function todas(caja, s) { return Array.prototype.slice.call(caja.querySelectorAll(s)); }
  function camara(caja) {
    var c = PASOS[+caja.getAttribute('data-paso')].camara;
    var zoom = caja.classList.contains('is-zoom');
    var p = caja.querySelector('.dmt-pantalla');
    p.style.transform = zoom ? 'translate(calc(' + -c[0] + ' * var(--u)), calc(' + -c[1] + ' * var(--u)))' : 'none';
  }
  function ir(caja, n) {
    caja.setAttribute('data-paso', n);
    caja.classList.remove('is-final', 'is-marcado');
    todas(caja, '.dmt-check').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    todas(caja, '.dmt-paso').forEach(function (el, i) { el.classList.toggle('is-visible', i === n); });
    todas(caja, '.dmt-pie').forEach(function (el, i) { el.classList.toggle('is-visible', i === n); });
    camara(caja);
  }
  // al dibujarse la demo, poner la cámara en el primer paso
  new MutationObserver(function () {
    todas(document, '.dmt:not(.is-listo)').forEach(function (caja) { caja.classList.add('is-listo'); camara(caja); });
  }).observe(document.body, { childList: true, subtree: true });

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dmt]');
    if (!el) return;
    var caja = el.closest('.dmt');
    var que = el.getAttribute('data-dmt');
    if (que === 'ir') ir(caja, +el.getAttribute('data-v'));
    else if (que === 'marcar') {
      el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
      caja.classList.toggle('is-marcado', !!caja.querySelector('.dmt-check[aria-pressed="true"]'));
    }
    else if (que === 'fin') { if (caja.classList.contains('is-marcado')) caja.classList.add('is-final'); }
    else if (que === 'zoom') { caja.classList.toggle('is-zoom'); camara(caja); }
  });
})();
