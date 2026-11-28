/* ===================================================================
   TABLERO INTERACTIVO DE CIAT & CGIAR FORESIGHT (1785 x 1004)
   Redibujado a partir de la pantalla original. LOS DATOS SON
   ILUSTRATIVOS (inventados): solo muestran cómo respondía el diseño.
   =================================================================== */
(function () {
  if (!window.DEMOS_DOQMIND) return;

  var COLUMNAS = [
    ['Drivers', ['NT', 'FE', 'FDI', 'AARCPU', 'TC', 'PG']],
    ['Actors and activities', ['FPI', 'LPI', 'AE', 'AFF', 'MGR']],
    ['Food environment', ['ADESA', 'CP', 'RVPF', 'DDP', 'GC', 'FL']],
    ['Consumer choice', ['RVUPF', 'SDES', 'PH', 'ALR', 'PM']],
    ['Outcomes', ['CO2', 'NATC', 'PU', 'POA', 'AFFPW', 'FBT']]
  ];
  // valores de partida (los de la pantalla de Etiopía)
  var BASE = { NT: 22.8, FE: 79.7, FDI: 10.8, AARCPU: 2.2, TC: 1.2, PG: 2.6, FPI: 101, LPI: 99, AE: 45.9, AFF: 33.4, MGR: 0.1,
    ADESA: 111.3, CP: 204.1, RVPF: 16.3, DDP: 4.8, GC: 65.7, FL: 5.4, RVUPF: 20.7, SDES: 74.7, PH: 30.8, ALR: 51.8, PM: 50,
    CO2: 2.7, NATC: 10.3, PU: 14.9, POA: 4.5, AFFPW: 792.5, FBT: 37.1 };
  // [nombre, semilla, nota de cada componente (0 a 100)]
  var PAISES = {
    ethiopia: ['Ethiopia', 1, [88, 70, 90, 68, 58]],
    honduras: ['Honduras', 2, [66, 84, 72, 52, 74]],
    bangladesh: ['Bangladesh', 3, [54, 76, 62, 86, 44]]
  };

  // número "al azar" pero siempre igual para el mismo país e indicador
  function azar(semilla, texto) {
    var h = semilla * 2654435761;
    for (var i = 0; i < texto.length; i++) h = (h ^ texto.charCodeAt(i)) * 16777619 % 4294967296;
    return Math.abs(Math.sin(h)) % 1;
  }
  function dato(pais, clave) {
    var s = PAISES[pais][1];
    var valor = BASE[clave] * (s === 1 ? 1 : 0.55 + azar(s, clave) * 0.95);
    var cambio = Math.round((azar(s, clave + 'c') - 0.38) * 60);
    return { valor: valor >= 100 ? valor.toFixed(1).replace(/\.0$/, '') : valor.toFixed(1), numero: valor, cambio: cambio };
  }
  function nota(v) {
    return v >= 80 ? ['Excellent', '#059669'] : v >= 65 ? ['Good', '#a3c644'] : v >= 50 ? ['Fair', '#f59e0b'] : ['Poor', '#e11d48'];
  }

  function pos(x, y, w, h) { return 'style="--x:' + x + ';--y:' + y + ';--w:' + w + ';--h:' + h + '"'; }
  function a(x, y, w, h, clase, dentro) { return '<div class="dmci-a ' + clase + '" ' + pos(x, y, w, h) + '>' + (dentro || '') + '</div>'; }

  function radar(pais) {
    var n = PAISES[pais][2], ejes = ['Drivers', 'Food environment', 'Outcomes', 'Consumer choice', 'Actors and activities'];
    var orden = [n[0], n[2], n[4], n[3], n[1]], cx = 173, cy = 210, R = 98;
    function punto(i, r) { var t = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; }
    var s = '<svg viewBox="0 0 346 414" role="img" aria-label="Food system radar chart">';
    [1, 0.75, 0.5, 0.25].forEach(function (k) { s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R * k) + '" class="dmci-anillo"/>'; });
    s += '<polygon class="dmci-area" points="' + orden.map(function (v, i) { return punto(i, R * v / 100).join(','); }).join(' ') + '"/>';
    ejes.forEach(function (e, i) {
      var p = punto(i, R + 20), partes = e === 'Actors and activities' ? ['Actors and', 'activities'] : e === 'Food environment' ? ['Food', 'environment'] : [e];
      var ancla = i === 0 ? 'middle' : i < 3 ? 'start' : 'end';
      s += '<text x="' + (p[0] + (i === 1 ? -18 : i === 4 ? 8 : 0)) + '" y="' + p[1] + '" text-anchor="' + ancla + '">' +
        partes.map(function (t, k) { return '<tspan x="' + (p[0] + (i === 1 ? -18 : i === 4 ? 8 : 0)) + '" dy="' + (k ? 14 : 0) + '">' + t + '</tspan>'; }).join('') + '</text>';
    });
    return s + '</svg>';
  }
  function anillo(v) {
    var c = nota(v), L = 2 * Math.PI * 62;
    return '<svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="62" fill="none" stroke="#d4d4d8" stroke-width="4"/>' +
      '<circle cx="70" cy="70" r="62" fill="none" stroke="' + c[1] + '" stroke-width="4" stroke-dasharray="' + (L * v / 100) + ' ' + L + '" transform="rotate(-90 70 70)"/>' +
      '<circle cx="70" cy="52" r="6" fill="' + c[1] + '"/><text x="70" y="80" text-anchor="middle" fill="' + c[1] + '">' + c[0] + '</text></svg>';
  }
  function barras(pais, clave) {
    var d = dato(pais, clave), s = PAISES[pais][1];
    var grupos = [[PAISES[pais][0], '#b794e6', '#7c3aed', 1], ['Geographic neighbors', '#fcd19c', '#f59e0b', 0.5 + azar(s, clave + 'g') * 0.8],
      ['Countries with similar GDP', '#8dbfd8', '#0284c7', 0.6 + azar(s, clave + 'p') * 0.9], ['Global average', '#5eead4', '#0d9488', 0.9 + azar(s, clave + 'm') * 0.7]];
    var valores = grupos.map(function (g, i) { var fin = d.numero * g[3]; return [fin / (1 + (i ? azar(s, clave + i) * 0.4 - 0.15 : d.cambio / 100)), fin]; });
    var tope = Math.max.apply(null, valores.map(function (v) { return Math.max(v[0], v[1]); })) * 1.15;
    var svg = '<svg viewBox="0 0 306 250" role="img" aria-label="Comparison of ' + clave + '">';
    for (var k = 0; k <= 4; k++) {
      var y = 220 - k * 50;
      svg += '<path class="dmci-guia" d="M34 ' + y + 'H306"/><text x="28" y="' + (y + 4) + '" text-anchor="end">' + (tope * k / 4).toFixed(tope < 10 ? 1 : 0) + '</text>';
    }
    valores.forEach(function (v, i) {
      var x = 44 + i * 68;
      v.forEach(function (n, j) {
        var h = 200 * n / tope;
        svg += '<rect class="dmci-barra" x="' + (x + j * 25) + '" y="' + (220 - h) + '" width="23" height="' + h + '" fill="' + grupos[i][1 + j] + '"><title>' + grupos[i][0] + ' ' + (j ? '2019' : '2010') + ': ' + n.toFixed(1) + '</title></rect>' +
          '<text x="' + (x + j * 25 + 11) + '" y="236" text-anchor="middle">' + (j ? '19' : '10') + '</text>';
      });
    });
    return '<div class="dmci-barras-titulo">' + clave + '<br><small>2010 vs 2019</small></div>' + svg + '</svg>' +
      '<ul class="dmci-leyenda">' + grupos.map(function (g) { return '<li><i style="background:' + g[2] + '"></i>' + g[0] + '</li>'; }).join('') + '</ul>';
  }

  function contenido(pais, clave) {
    var P = PAISES[pais], h = '';
    h += a(241, 24, 900, 40, 'dmci-titulo', 'You are watching ' + P[0] + ' food system country profile');
    h += a(241, 70, 972, 64, 'dmci-aviso', '<span>Note:</span><span>Illustrative data: these values were made up to show how the dashboard responds. They are not real figures.</span>');
    h += a(1240, 70, 531, 64, 'dmci-caja dmci-mas', 'Learn more about the pilot project in <b>' + P[0] + '</b>');
    h += a(245, 150, 346, 414, 'dmci-caja', '<strong>' + P[0] + '</strong>' + radar(pais));
    h += a(245, 580, 346, 424, 'dmci-caja dmci-comparar', barras(pais, clave));
    COLUMNAS.forEach(function (col, c) {
      var x = 602 + c * 237;
      h += a(x, 152, 222, 206, 'dmci-caja dmci-componente', '<strong>' + col[0] + '</strong>' + anillo(P[2][c]));
      col[1].forEach(function (k, f) {
        var d = dato(pais, k), tono = d.cambio > 3 ? 'sube' : d.cambio < -3 ? 'baja' : 'igual';
        h += '<button type="button" class="dmci-a dmci-caja dmci-ind' + (k === clave ? ' is-elegido' : '') + '" ' + pos(x, 369 + f * 85, 222, 70) + ' data-dmci="ind" data-v="' + k + '" aria-pressed="' + (k === clave) + '">' +
          '<i>i</i><span><b>' + k + '</b><small>2010 - 2019</small></span><span class="dmci-valor"><b>' + d.valor + ' <em class="' + tono + '">' + (tono === 'sube' ? '+' : tono === 'baja' ? '↓' : '–') + '</em></b>' +
          '<small class="' + tono + '">' + (d.cambio > 0 ? '+' : '') + d.cambio + '% than 2010</small></span></button>';
      });
    });
    return h;
  }

  window.DEMOS_DOQMIND.ciatTablero = function () {
    var lado = '<div class="dmci-a dmci-lado" ' + pos(0, 0, 220, 1004) + '><p>Country profiles</p>' + Object.keys(PAISES).map(function (id) {
      return '<button type="button" data-dmci="pais" data-v="' + id + '" aria-pressed="' + (id === 'ethiopia') + '"><i></i>' + PAISES[id][0] + '</button>';
    }).join('') + '</div>';
    return '<div class="dmci" data-pais="ethiopia" data-ind="FE"><div class="dmci-marco"><div class="dmci-pantalla">' + lado +
      '<div class="dmci-datos">' + contenido('ethiopia', 'FE') + '</div></div></div>' +
      '<button type="button" class="dml-control" data-dmci="completa"><span lang="en">Full screen</span><span lang="es">Pantalla completa</span></button></div>';
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-dmci]');
    if (!el) return;
    var caja = el.closest('.dmci');
    var que = el.getAttribute('data-dmci');
    if (que === 'completa') {
      var marco = caja.querySelector('.dmci-marco');
      if (marco.requestFullscreen) marco.requestFullscreen();
      return;
    }
    caja.setAttribute(que === 'pais' ? 'data-pais' : 'data-ind', el.getAttribute('data-v'));
    caja.querySelector('.dmci-datos').innerHTML = contenido(caja.getAttribute('data-pais'), caja.getAttribute('data-ind'));
    Array.prototype.forEach.call(caja.querySelectorAll('[data-dmci="pais"]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === caja.getAttribute('data-pais')));
    });
    // el contenido se vuelve a dibujar: devolver el foco al indicador elegido
    if (que === 'ind') caja.querySelector('.dmci-ind.is-elegido').focus({ preventScroll: true });
  });
})();
