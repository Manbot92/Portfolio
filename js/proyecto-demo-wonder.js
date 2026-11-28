/* ===================================================================
   FLUJO INTERACTIVO DE WONDER MENU (celular, 390 x 844)
   Crear menú > crear categoría > crear producto, con las pantallas
   reales del release y zonas tocables encima.
   =================================================================== */
(function () {
  if (!window.DEMOS_DOQMIND) return;
  var RUTA = 'assets/projects/wonder-menu/06-release-mobile-';

  function z(x, y, w, h, destino, etiqueta, principal) { return [x, y, w, h, destino, etiqueta, !!principal]; }
  // pestañas del formulario de producto
  var PESTANAS = [
    z(12, 58, 84, 44, '11-producto-basico', 'Básico'), z(98, 58, 100, 44, '12-producto-variaciones', 'Variaciones'),
    z(202, 58, 92, 44, '13-producto-etiquetas', 'Etiquetas'), z(298, 58, 90, 44, '14-producto-estado', 'Estado')
  ];
  var PRODUCTO = PESTANAS.concat([
    z(164, 758, 210, 52, '09-productos', 'Crear producto', true),
    z(16, 758, 140, 52, '08-categoria-vacia', 'Cancelar'), z(8, 6, 44, 44, '08-categoria-vacia', 'Cerrar')
  ]);
  var PIE_PRODUCTO = ['3 of 3 · Product: browse the tabs, then "Crear producto".', '3 de 3 · Producto: recorre las pestañas y toca "Crear producto".'];

  // pantalla: [zonas, texto en inglés, texto en español]
  var PASOS = {
    '01-mis-menus': [[z(16, 758, 358, 52, '03-nueva-carta', 'Nuevo menú', true)],
      '1 of 3 · Menu: press "Nuevo menú".', '1 de 3 · Menú: toca "Nuevo menú".'],
    '03-nueva-carta': [[z(202, 758, 172, 52, '05-menu-vacio', 'Crear', true), z(196, 694, 172, 40, '04-horarios', 'Según horario'),
        z(16, 758, 174, 52, '01-mis-menus', 'Cancelar'), z(350, 380, 44, 44, '01-mis-menus', 'Cerrar')],
      '1 of 3 · Menu: press "Crear", or try "Según horario".', '1 de 3 · Menú: toca "Crear", o prueba "Según horario".'],
    '04-horarios': [[z(202, 768, 172, 52, '05-menu-vacio', 'Crear', true), z(18, 380, 170, 40, '03-nueva-carta', 'Siempre'),
        z(16, 768, 174, 52, '01-mis-menus', 'Cancelar'), z(350, 66, 44, 44, '01-mis-menus', 'Cerrar')],
      '1 of 3 · Menu: schedules set. Press "Crear".', '1 de 3 · Menú: horario definido. Toca "Crear".'],
    '05-menu-vacio': [[z(16, 758, 358, 52, '06-nueva-categoria', 'Agregar categoría', true), z(10, 66, 40, 40, '01-mis-menus', 'Volver a menús')],
      '2 of 3 · Category: press "Agregar categoría".', '2 de 3 · Categoría: toca "Agregar categoría".'],
    '06-nueva-categoria': [[z(202, 758, 172, 52, '07-categoria-creada', 'Crear', true), z(16, 758, 174, 52, '05-menu-vacio', 'Cancelar'), z(340, 466, 44, 44, '05-menu-vacio', 'Cerrar')],
      '2 of 3 · Category: press "Crear".', '2 de 3 · Categoría: toca "Crear".'],
    '07-categoria-creada': [[z(316, 686, 54, 42, '08-categoria-vacia', 'Abrir', true), z(16, 224, 300, 70, '08-categoria-vacia', 'Cocteles'), z(10, 66, 40, 40, '01-mis-menus', 'Volver a menús')],
      '2 of 3 · Category created. Press "Abrir".', '2 de 3 · Categoría creada. Toca "Abrir".'],
    '08-categoria-vacia': [[z(164, 758, 210, 52, '11-producto-basico', 'Agregar producto', true), z(60, 70, 112, 32, '07-categoria-creada', 'Volver al menú'), z(10, 66, 40, 40, '01-mis-menus', 'Volver a menús')],
      '3 of 3 · Product: press "Agregar producto".', '3 de 3 · Producto: toca "Agregar producto".'],
    '11-producto-basico': [PRODUCTO, PIE_PRODUCTO[0], PIE_PRODUCTO[1]],
    '12-producto-variaciones': [PRODUCTO, PIE_PRODUCTO[0], PIE_PRODUCTO[1]],
    '13-producto-etiquetas': [PRODUCTO, PIE_PRODUCTO[0], PIE_PRODUCTO[1]],
    '14-producto-estado': [PRODUCTO, PIE_PRODUCTO[0], PIE_PRODUCTO[1]],
    '09-productos': [[z(164, 758, 210, 52, '11-producto-basico', 'Agregar producto'), z(60, 70, 112, 32, '07-categoria-creada', 'Volver al menú'), z(10, 66, 40, 40, '01-mis-menus', 'Volver a menús')],
      'Done: menu, category and product created.', 'Listo: menú, categoría y producto creados.']
  };
  var INICIO = '01-mis-menus';

  function bi(en, es) { return '<span lang="en">' + en + '</span><span lang="es">' + es + '</span>'; }

  window.DEMOS_DOQMIND.wonderFlujo = function () {
    var nombres = Object.keys(PASOS);
    return '<div class="dmwm"><div class="dmwm-telefono">' + nombres.map(function (n) {
      var p = PASOS[n];
      return '<div class="dmwm-paso' + (n === INICIO ? ' is-visible' : '') + '" data-paso="' + n + '">' +
        '<img src="' + RUTA + n + '.png" width="390" height="844" alt="Wonder Menu: ' + n.slice(3).replace(/-/g, ' ') + '">' +
        p[0].map(function (a) {
          return '<button type="button" class="dmwm-zona' + (a[6] ? ' is-accion' : '') + '" style="left:' + (a[0] / 3.9) + '%;top:' + (a[1] / 8.44) + '%;width:' + (a[2] / 3.9) + '%;height:' + (a[3] / 8.44) + '%" data-dmwm="' + a[4] + '" aria-label="' + a[5] + '"></button>';
        }).join('') + '</div>';
    }).join('') + '</div>' +
    '<p class="pv-caption" aria-live="polite">' + nombres.map(function (n) {
      return '<span class="dmwm-pie' + (n === INICIO ? ' is-visible' : '') + '" data-pie="' + n + '">' + bi(PASOS[n][1].replace(/"/g, '&quot;'), PASOS[n][2].replace(/"/g, '&quot;')) + '</span>';
    }).join('') + '</p>' +
    '<button type="button" class="dmwm-reinicio" data-dmwm="' + INICIO + '">' + bi('Start again', 'Empezar de nuevo') + '</button></div>';
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dmwm]');
    if (!el) return;
    var caja = el.closest('.dmwm');
    var destino = el.getAttribute('data-dmwm');
    Array.prototype.forEach.call(caja.querySelectorAll('.dmwm-paso'), function (p) { p.classList.toggle('is-visible', p.getAttribute('data-paso') === destino); });
    Array.prototype.forEach.call(caja.querySelectorAll('.dmwm-pie'), function (p) { p.classList.toggle('is-visible', p.getAttribute('data-pie') === destino); });
  });

  // Praxico: demo corta de "registrar un procedimiento" (pantallas de 308 x 622).
  // Usa las mismas piezas y el mismo clic que el flujo de Wonder Menu.
  window.DEMOS_DOQMIND.praxicoFlujo = function () {
    var ruta = 'assets/projects/praxico/';
    var pasos = [
      ['inicio', '03-corto-inicio', [[30, 150, 121, 90, 'formulario', 'Registrar procedimiento', true]],
        'Press "Registrar procedimiento".', 'Toca "Registrar procedimiento".'],
      ['formulario', '04-corto-formulario', [[31, 178, 256, 38, 'busqueda', 'Añadir procedimiento', true], [22, 52, 34, 34, 'inicio', 'Volver']],
        'Press "Añadir procedimiento".', 'Toca "Añadir procedimiento".'],
      ['busqueda', '05-corto-busqueda', [[28, 222, 256, 40, 'listo', '472001 Apendicostomía vía abierta', true], [236, 134, 56, 26, 'formulario', 'Cancelar']],
        'Pick the procedure by its CUPS code.', 'Elige el procedimiento por su código CUPS.'],
      ['listo', '04-corto-formulario', [[22, 52, 34, 34, 'inicio', 'Volver']],
        'End of the short demo.', 'Fin de la demo corta.']
    ];
    return '<div class="dmwm"><div class="dmwm-telefono dmpx">' + pasos.map(function (p, i) {
      return '<div class="dmwm-paso' + (i === 0 ? ' is-visible' : '') + '" data-paso="' + p[0] + '"><img src="' + ruta + p[1] + '.png" width="308" height="622" alt="Praxico: ' + p[0] + '">' +
        p[2].map(function (a) {
          return '<button type="button" class="dmwm-zona' + (a[6] ? ' is-accion' : '') + '" style="left:' + (a[0] / 3.08) + '%;top:' + (a[1] / 6.22) + '%;width:' + (a[2] / 3.08) + '%;height:' + (a[3] / 6.22) + '%" data-dmwm="' + a[4] + '" aria-label="' + a[5] + '"></button>';
        }).join('') + '</div>';
    }).join('') + '</div><p class="pv-caption" aria-live="polite">' + pasos.map(function (p, i) {
      return '<span class="dmwm-pie' + (i === 0 ? ' is-visible' : '') + '" data-pie="' + p[0] + '">' + bi(p[3].replace(/"/g, '&quot;'), p[4].replace(/"/g, '&quot;')) + '</span>';
    }).join('') + '</p><button type="button" class="dmwm-reinicio" data-dmwm="inicio">' + bi('Start again', 'Empezar de nuevo') + '</button></div>';
  };

  // Centinela Rondas: una ronda completa. Pantallas de 300 x 602; las zonas
  // se dan en px de la imagen original y se restan al origen de cada celular.
  window.DEMOS_DOQMIND.rondasFlujo = function () {
    var ruta = 'assets/projects/centinela-rondas/app-';
    var X = [133, 542, 951];
    // paso: [nombre, imagen, columna, zona principal, destino, texto en, texto es]
    var pasos = [
      ['inicio', '01-inicio', 0, [174, 419, 216, 40], 'verificacion', 'Start the next round.', 'Inicia la próxima ronda.'],
      ['verificacion', '02-verificacion', 1, [569, 625, 244, 36], 'curso', 'Everything is ready: start and record.', 'Todo listo: comienza a grabar.'],
      ['curso', '03-en-curso', 2, [979, 324, 243, 54], 'escanear', 'At the point, press "Escanear tag".', 'En el punto, toca "Escanear tag".'],
      ['escanear', '06-escanear', 2, [1005, 313, 191, 187], 'marcada', 'Point at the QR code (tap the frame).', 'Apunta al código QR (toca el recuadro).'],
      ['marcada', '04-marcada', 0, [159, 625, 246, 36], 'novedad', 'Point recorded. Something wrong? Report it.', 'Punto marcado. ¿Algo raro? Repórtalo.'],
      ['novedad', '05-novedad', 1, [571, 625, 242, 36], 'novedades', 'Save the incident.', 'Guarda la novedad.'],
      ['novedades', '07-novedades', 0, [163, 582, 238, 39], 'curso-fin', 'Go back to the round.', 'Vuelve al recorrido.'],
      ['curso-fin', '03-en-curso', 2, [979, 623, 243, 38], 'finalizar', 'When you are done, press "Finalizar recorrido".', 'Al terminar, toca "Finalizar recorrido".'],
      ['finalizar', '08-finalizar', 1, [572, 584, 240, 41], 'guardado', 'Confirm and save.', 'Confirma y guarda.'],
      ['guardado', '09-guardado', 2, [982, 571, 238, 40], 'inicio', 'Round saved: the supervisor can already see it.', 'Ronda guardada: el supervisor ya puede verla.']
    ];
    return '<div class="dmwm"><div class="dmwm-telefono dmpx">' + pasos.map(function (p, i) {
      var z = p[3];
      return '<div class="dmwm-paso' + (i === 0 ? ' is-visible' : '') + '" data-paso="' + p[0] + '"><img src="' + ruta + p[1] + '.png" width="300" height="602" alt="Centinela Rondas: ' + p[0] + '">' +
        '<button type="button" class="dmwm-zona is-accion" style="left:' + ((z[0] - X[p[2]]) / 3) + '%;top:' + ((z[1] - 94) / 6.02) + '%;width:' + (z[2] / 3) + '%;height:' + (z[3] / 6.02) + '%" data-dmwm="' + p[4] + '" aria-label="' + p[6].replace(/"/g, '&quot;') + '"></button></div>';
    }).join('') + '</div><p class="pv-caption" aria-live="polite">' + pasos.map(function (p, i) {
      return '<span class="dmwm-pie' + (i === 0 ? ' is-visible' : '') + '" data-pie="' + p[0] + '">' + bi(p[5].replace(/"/g, '&quot;'), p[6].replace(/"/g, '&quot;')) + '</span>';
    }).join('') + '</p><button type="button" class="dmwm-reinicio" data-dmwm="inicio">' + bi('Start again', 'Empezar de nuevo') + '</button></div>';
  };

  // Le Grand Francés: un pedido de principio a fin (pantallas de 1785 x 1004)
  window.DEMOS_DOQMIND.panaderiaFlujo = function () {
    var ruta = 'assets/projects/le-grand-frances-bakery/';
    // [nombre, imagen, zonas [x, y, ancho, alto, destino, es la principal], en, es]
    var pasos = [
      ['inicio', '01-home', [[540, 108, 112, 38, 'productos', true], [1505, 100, 60, 55, 'carrito']], 'Press "Productos".', 'Toca "Productos".'],
      ['productos', '02-productos', [[218, 243, 384, 395, 'producto', true]], 'Choose a product.', 'Elige un producto.'],
      ['producto', '03-producto', [[1027, 706, 244, 60, 'carrito', true]], 'Press "Agregar al carrito".', 'Toca "Agregar al carrito".'],
      ['carrito', '04-payment', [[1164, 813, 369, 59, 'facturacion', true]], 'Check the order and press "Finalizar compra".', 'Revisa el pedido y toca "Finalizar compra".'],
      ['facturacion', '05-facturacion', [[1138, 673, 178, 60, 'fin', true]], 'Fill in the data and press "Iniciar pago".', 'Con los datos listos, toca "Iniciar pago".'],
      ['fin', '05-facturacion', [], 'End of the demo: the payment continues with the payment provider.', 'Fin de la demo: el pago continúa con la pasarela.']
    ];
    return '<div class="dmwm"><div class="dmwm-telefono is-web">' + pasos.map(function (p, i) {
      return '<div class="dmwm-paso' + (i === 0 ? ' is-visible' : '') + '" data-paso="' + p[0] + '"><img src="' + ruta + p[1] + '.jpg" width="1785" height="1004" alt="Le Grand Francés: ' + p[0] + '">' +
        p[2].map(function (z) {
          return '<button type="button" class="dmwm-zona' + (z[5] ? ' is-accion' : '') + '" style="left:' + (z[0] / 17.85) + '%;top:' + (z[1] / 10.04) + '%;width:' + (z[2] / 17.85) + '%;height:' + (z[3] / 10.04) + '%" data-dmwm="' + z[4] + '" aria-label="' + p[4].replace(/"/g, '&quot;') + '"></button>';
        }).join('') + '</div>';
    }).join('') + '</div><p class="pv-caption" aria-live="polite">' + pasos.map(function (p, i) {
      return '<span class="dmwm-pie' + (i === 0 ? ' is-visible' : '') + '" data-pie="' + p[0] + '">' + bi(p[3].replace(/"/g, '&quot;'), p[4].replace(/"/g, '&quot;')) + '</span>';
    }).join('') + '</p><button type="button" class="dmwm-reinicio" data-dmwm="inicio">' + bi('Start again', 'Empezar de nuevo') + '</button></div>';
  };

  // Driven Properties: de la ciudad a la galería de una propiedad (1785 x 1004)
  window.DEMOS_DOQMIND.dubaiFlujo = function () {
    var ruta = 'assets/projects/driven-properties-latam/';
    var pasos = [
      ['inicio', '01-destacados', [[1354, 160, 120, 26, 'ciudad', true], [1415, 198, 62, 28, 'venta']], 'Open "Conoce Dubai" in the menu.', 'Abre "Conoce Dubai" en el menú.'],
      ['ciudad', '02-conoce-dubai', [[883, 133, 615, 738, 'barrio', true]], 'Read about the city, then tap the card.', 'Conoce la ciudad y toca la tarjeta.'],
      ['barrio', '03-barrio-downtown', [[1422, 195, 62, 28, 'venta', true]], 'This is Downtown. Now open "Venta".', 'Esto es Downtown. Ahora abre "Venta".'],
      ['venta', '04-proyectos', [[913, 268, 275, 339, 'detalle', true]], 'Choose Sunrise Bay.', 'Elige Sunrise Bay.'],
      ['detalle', '05-detalle-propiedad', [[310, 44, 212, 74, 'inicio', true]], 'The property gallery. Tap the logo to go back.', 'La galería de la propiedad. Toca el logo para volver.']
    ];
    return '<div class="dmwm"><div class="dmwm-telefono is-web">' + pasos.map(function (p, i) {
      return '<div class="dmwm-paso' + (i === 0 ? ' is-visible' : '') + '" data-paso="' + p[0] + '"><img src="' + ruta + p[1] + '.jpg" width="1785" height="1004" alt="Driven Properties: ' + p[0] + '">' +
        p[2].map(function (z) {
          return '<button type="button" class="dmwm-zona' + (z[5] ? ' is-accion' : '') + '" style="left:' + (z[0] / 17.85) + '%;top:' + (z[1] / 10.04) + '%;width:' + (z[2] / 17.85) + '%;height:' + (z[3] / 10.04) + '%" data-dmwm="' + z[4] + '" aria-label="' + p[4].replace(/"/g, '&quot;') + '"></button>';
        }).join('') + '</div>';
    }).join('') + '</div><p class="pv-caption" aria-live="polite">' + pasos.map(function (p, i) {
      return '<span class="dmwm-pie' + (i === 0 ? ' is-visible' : '') + '" data-pie="' + p[0] + '">' + bi(p[3].replace(/"/g, '&quot;'), p[4].replace(/"/g, '&quot;')) + '</span>';
    }).join('') + '</p><button type="button" class="dmwm-reinicio" data-dmwm="inicio">' + bi('Start again', 'Empezar de nuevo') + '</button></div>';
  };
})();
