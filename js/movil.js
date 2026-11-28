/* ===================================================================
   CELULAR: en las demos que se recorren deslizando de lado, la pantalla
   se mueve sola hasta el botón que hay que tocar (el que parpadea).
   =================================================================== */
(function () {
  var MARCOS = '.dmwm-telefono.is-web, .dmt-marco, .dms-pantalla';
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function enfocar(marco) {
    if (marco.scrollWidth <= marco.clientWidth + 2) return;
    var zonas = Array.prototype.filter.call(marco.querySelectorAll('.is-accion'), function (z) {
      return getComputedStyle(z).visibility !== 'hidden';
    });
    var z = zonas[0];
    if (!z) return;
    var m = marco.getBoundingClientRect(), r = z.getBoundingClientRect();
    var destino = marco.scrollLeft + (r.left + r.width / 2) - (m.left + m.width / 2);
    marco.scrollTo({ left: destino, behavior: reducido ? 'auto' : 'smooth' });
  }
  function despues(marco) { setTimeout(function () { enfocar(marco); }, 320); }

  document.addEventListener('click', function (e) {
    var caja = e.target.closest && e.target.closest('.dmwm, .dmt, .dms');
    var marco = caja && caja.querySelector(MARCOS);
    if (marco) despues(marco);
  });
  // al dibujarse una demo, dejar a la vista su primer botón
  new MutationObserver(function () {
    Array.prototype.forEach.call(document.querySelectorAll(MARCOS), function (marco) {
      if (marco.hasAttribute('data-movil')) return;
      marco.setAttribute('data-movil', '');
      despues(marco);
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
