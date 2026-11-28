/* ===================================================================
   VER EN GRANDE
   Al tocar una captura dentro de la vista de un proyecto, se abre a
   pantalla completa. Un segundo toque la muestra a tamaño real (se
   puede recorrer con scroll). Se cierra con la X, Escape o tocando fuera.
   =================================================================== */
(function () {
  if (!window.HTMLDialogElement) return;

  // quedan fuera: miniaturas, iconos y las demos que ya responden al toque
  var EXCLUIDAS = '.pv-mini, .dmf, .dmp, .dmx, .dmt, .dms, .dmr, .dml-pantalla, .pv-bt-hoja, .dm, .dmw, .dmwm, .dmci';
  var caja, imagen, marco, disparador;

  function sirve(img) {
    return img.tagName === 'IMG' && img.closest('#pv-contenido, .pv-res') && !img.closest(EXCLUIDAS) && !img.closest('button, a');
  }

  function crear() {
    caja = document.createElement('dialog');
    caja.className = 'amp';
    caja.innerHTML =
      '<button type="button" class="amp-cerrar" aria-label="Close">&times;</button>' +
      '<div class="amp-marco"><img class="amp-img" alt=""></div>';
    document.body.appendChild(caja);
    marco = caja.querySelector('.amp-marco');
    imagen = caja.querySelector('.amp-img');
    caja.querySelector('.amp-cerrar').addEventListener('click', function () { caja.close(); });
    caja.addEventListener('click', function (e) {
      if (e.target === imagen) caja.classList.toggle('is-real');
      else if (e.target === marco || e.target === caja) caja.close();
    });
    caja.addEventListener('close', function () {
      document.documentElement.classList.remove('amp-abierta');
      if (disparador && disparador.isConnected) disparador.focus({ preventScroll: true });
    });
  }

  function abrir(img) {
    if (!caja) crear();
    disparador = img;
    caja.classList.remove('is-real');
    imagen.src = img.currentSrc || img.src;
    imagen.alt = img.alt || '';
    caja.setAttribute('aria-label', img.alt || 'Image');
    caja.showModal();
    document.documentElement.classList.add('amp-abierta');
  }

  document.addEventListener('click', function (e) {
    var img = e.target;
    // en la pantalla de menú colapsable se abre la versión que se está viendo
    var pila = img.closest && img.closest('.dma-pantalla');
    if (pila && img.tagName === 'IMG') {
      img = pila.querySelector(pila.closest('.dml').classList.contains('is-cerrado') ? '.dma-cerrado' : '.dma-abierto');
    }
    if (sirve(img)) abrir(img);
  });

  document.addEventListener('keydown', function (e) {
    if (caja && caja.open) {
      // que las teclas no muevan ni cierren la vista que está detrás
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); caja.close(); }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && sirve(e.target)) { e.preventDefault(); abrir(e.target); }
  }, true);

  // las capturas se pueden enfocar con el teclado
  new MutationObserver(function () {
    Array.prototype.forEach.call(document.querySelectorAll('#pv-contenido img:not([data-ampliar]), .pv-res img:not([data-ampliar])'), function (img) {
      img.setAttribute('data-ampliar', '');
      if (sirve(img) && !img.classList.contains('dma-cerrado')) img.tabIndex = 0;
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
