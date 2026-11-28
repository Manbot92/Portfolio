/* ============================================================
   ESPECIALIDADES DESPLEGABLES (ux-ui.html)

   Cada chip de ".fortalezas-chips" abre el panel que indica su
   aria-controls. Solo uno abierto a la vez: abrir otro cierra el
   anterior, y volver a hacer clic en el abierto lo cierra.
   El diseño (animación, colores) está en el CSS: ".fortaleza-*".
   ============================================================ */
(function () {
  'use strict';

  var chips = document.querySelectorAll('.fortaleza-chip');
  if (!chips.length) return;

  function cerrar(chip) {
    chip.setAttribute('aria-expanded', 'false');
    var panel = document.getElementById(chip.getAttribute('aria-controls'));
    if (panel) panel.classList.remove('is-abierto');
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var abierto = chip.getAttribute('aria-expanded') === 'true';
      chips.forEach(cerrar);
      if (abierto) return;
      chip.setAttribute('aria-expanded', 'true');
      var panel = document.getElementById(chip.getAttribute('aria-controls'));
      if (panel) panel.classList.add('is-abierto');
    });
  });
})();
