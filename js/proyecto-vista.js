/* ============================================================
   VISTA DE PROYECTO A PANTALLA COMPLETA (proyectos de UX/UI)

   Cuando se hace clic en la tarjeta de un proyecto que tiene la
   propiedad "stages" en js/projects.js, js/proyectos-bento.js llama
   acá en vez de abrir el modal de galería de siempre.

   La vista tiene:
   - Arriba: el nombre del proyecto, categoría, año y el botón cerrar.
   - Al costado (arriba en celular): las etapas del proceso, de la
     concepción al producto final. Solo aparecen las que tienen
     contenido cargado (ver PROJECT_STAGES en js/projects.js).
   - A la derecha: el contenido de la etapa elegida (texto + galería).

   El HTML se arma acá mismo la primera vez que se abre, así que no
   hace falta agregar nada a las páginas. Los estilos están en
   css/proyecto-vista.css.

   Teclado: Esc cierra, ← → cambian de imagen dentro de la etapa.
   ============================================================ */

(function () {
  'use strict';

  var vista = null;      // el contenedor (se crea la primera vez)
  var refs = {};         // referencias a las partes de la vista
  var etapas = [];       // etapas del proyecto abierto
  var etapaActual = 0;
  var disparador = null; // qué abrió la vista, para devolverle el foco al cerrar
  var galerias = [];        // galerías de la etapa actual
  var galeriaActiva = null; // la que mueven las flechas del teclado
  var carpetaActual = ''; // carpeta de imágenes del proyecto abierto
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Texto en los dos idiomas: el CSS global muestra el del idioma activo
  function bi(en, es) {
    return '<span lang="en">' + esc(en) + '</span><span lang="es">' + esc(es != null ? es : en) + '</span>';
  }

  function num(n) { return (n < 10 ? '0' : '') + n; }

  var ICONO_CERRAR = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var ICONO_ANT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICONO_SIG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function crearVista() {
    vista = document.createElement('div');
    vista.className = 'pv';
    vista.id = 'pv';
    vista.hidden = true;
    vista.setAttribute('role', 'dialog');
    vista.setAttribute('aria-modal', 'true');
    vista.setAttribute('aria-labelledby', 'pv-titulo');
    vista.innerHTML =
      '<header class="pv-top">' +
        '<div class="pv-izq">' +
        '<button type="button" class="pv-volver">' + ICONO_ANT + '<span>' + bi('Back', 'Volver') + '</span></button>' +
        '<div class="pv-ident">' +
          '<p class="pv-meta"><span id="pv-categoria"></span><span id="pv-anio"></span></p>' +
          '<h2 class="pv-titulo" id="pv-titulo"></h2>' +
          '<p class="pv-subtitulo" id="pv-subtitulo"></p>' +
        '</div>' +
        '</div>' +
        // selector: solo en proyectos con "stages.summary"
        '<div class="pv-modos" hidden>' +
          '<button type="button" data-modo="resumen">' + bi('Visual summary', 'Resumen visual') + '</button>' +
          '<button type="button" data-modo="completo">' + bi('Full case', 'Caso completo') + '</button>' +
        '</div>' +
        '<button type="button" class="pv-cerrar" aria-label="Close">' + ICONO_CERRAR + '</button>' +
      '</header>' +
      '<div class="pv-resumen" hidden></div>' +
      '<div class="pv-cuerpo">' +
        '<nav class="pv-etapas" aria-label="Project stages"><ol class="pv-lista" id="pv-lista"></ol></nav>' +
        '<div class="pv-contenido" id="pv-contenido" tabindex="-1"></div>' +
      '</div>';
    document.body.appendChild(vista);

    refs.categoria = vista.querySelector('#pv-categoria');
    refs.anio = vista.querySelector('#pv-anio');
    refs.titulo = vista.querySelector('#pv-titulo');
    refs.subtitulo = vista.querySelector('#pv-subtitulo');
    refs.lista = vista.querySelector('#pv-lista');
    refs.contenido = vista.querySelector('#pv-contenido');
    refs.cerrar = vista.querySelector('.pv-cerrar');

    refs.modos = vista.querySelector('.pv-modos');
    refs.resumen = vista.querySelector('.pv-resumen');
    refs.modos.addEventListener('click', function (e) {
      var b = e.target.closest('[data-modo]');
      if (b) ponerModo(b.getAttribute('data-modo'));
    });
    // tarjetas del resumen: abren su paso en el caso completo
    refs.resumen.addEventListener('click', function (e) {
      var b = e.target.closest('[data-etapa]');
      if (!b) return;
      var id = b.getAttribute('data-etapa');
      ponerModo('completo');
      etapas.forEach(function (et, i) { if (et.id === id) irAEtapa(i, true); });
      refs.contenido.focus();
    });

    refs.cerrar.addEventListener('click', cerrar);
    vista.querySelector('.pv-volver').addEventListener('click', cerrar);

    document.addEventListener('keydown', function (e) {
      if (vista.hidden) return;
      if (e.key === 'Escape') { cerrar(); return; }
      if (e.key === 'ArrowRight') { moverGaleria(1); }
      if (e.key === 'ArrowLeft') { moverGaleria(-1); }
      if (e.key === 'Tab') atraparFoco(e);
    });
  }

  function ponerModo(modo) {
    var resumen = modo === 'resumen';
    vista.classList.toggle('en-resumen', resumen);
    refs.resumen.hidden = !resumen;
    Array.prototype.forEach.call(refs.modos.children, function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-modo') === modo));
    });
  }

  // Vista resumida (stages.summary en js/projects.js)
  function htmlVistaResumen(s, carpeta, meta) {
    function t(o) { return bi(o.en, o.es); }
    function img(f, alt, clase) { return '<img class="' + (clase || '') + '" src="' + carpeta + f + '" alt="' + esc(alt) + '" loading="lazy">'; }
    return '<div class="pv-res">' +
      '<section class="pv-res-portada">' +
        '<p class="pv-res-lead">' + t(s.lead) + '</p>' +
        '<dl class="pv-res-datos"><div><dt>' + bi('Role', 'Rol') + '</dt><dd>' + t(s.role) + '</dd></div>' +
          '<div><dt>' + bi('Product', 'Producto') + '</dt><dd>' + meta.categoria + '</dd></div>' +
          '<div><dt>' + bi('Years', 'Años') + '</dt><dd>' + meta.anio + '</dd></div></dl>' +
        (s.cover.demo && window.DEMOS_DOQMIND && window.DEMOS_DOQMIND[s.cover.demo]
          ? window.DEMOS_DOQMIND[s.cover.demo]() + '<p class="pv-caption">' + t(s.cover.hint) + '</p>'
          : img(s.cover.file, s.cover.alt, 'pv-res-imagen')) +
      '</section>' +
      '<section><h3>' + t(s.problemTitle || { en: 'The problem', es: 'El problema' }) + '</h3><p class="pv-res-problema">' + t(s.problem) + '</p></section>' +
      (s.found ? '<section><h3>' + t(s.found.title) + '</h3><p class="pv-res-problema">' + t(s.found.text) + '</p><ul class="pv-res-claves">' + s.found.items.en.map(function (x, k) {
        return '<li>' + bi(x, s.found.items.es[k]) + '</li>';
      }).join('') + '</ul></section>' : '') +
      (s.challenge ? '<section><h3>' + bi('Design challenge', 'Reto de diseño') + '</h3><p class="pv-res-problema">' + t(s.challenge) + '</p></section>' : '') +
      (s.demo && window.DEMOS_DOQMIND && window.DEMOS_DOQMIND[s.demo.name]
        ? '<section><h3>' + t(s.demo.title) + '</h3><div class="dmc-panel is-visible pv-res-demo">' + window.DEMOS_DOQMIND[s.demo.name]() + '</div></section>' : '') +
      (s.compare ? '<section><h3>' + t(s.compare.title || { en: 'Before and after', es: 'Antes y después' }) + '</h3>' +
        '<div class="dmc' + (s.compare.mobile ? ' pv-res-movil' : '') + '"><div class="dmc-pestanas">' +
          '<button type="button" data-dm-vista="0" aria-pressed="true">' + t((s.compare.labels || [])[0] || { en: 'Before', es: 'Antes' }) + '</button>' +
          '<button type="button" data-dm-vista="1" aria-pressed="false">' + t((s.compare.labels || [])[1] || { en: 'After', es: 'Después' }) + '</button>' +
        '</div><div class="dmc-paneles">' +
          '<div class="dmc-panel is-visible">' + img(s.compare.before.file, s.compare.before.alt, 'dmc-antes') + '</div>' +
          '<div class="dmc-panel">' + (s.compare.after.demo && window.DEMOS_DOQMIND && window.DEMOS_DOQMIND[s.compare.after.demo]
            ? window.DEMOS_DOQMIND[s.compare.after.demo]()
            : img(s.compare.after.file, s.compare.after.alt, 'dmc-antes')) + '</div>' +
        '</div></div>' +
      '</section>' : '') +
      '<section' + (s.phones ? ' class="pv-res-telefonos"' : '') + '><h3>' + t(s.cardsTitle || { en: 'What I did', es: 'Qué hice' }) + '</h3><ul class="pv-res-tarjetas">' + s.cards.map(function (c) {
        // sin "etapa" la tarjeta no es un botón: no lleva a ningún lado
        var abre = c.etapa ? '<button type="button" data-etapa="' + c.etapa + '">' : '<div class="pv-res-ficha">';
        return '<li>' + abre + img(c.file, '', c.contain ? 'is-entera' : '') +
          '<strong>' + t(c.title) + '</strong><span>' + t(c.text) + '</span>' + (c.etapa ? '</button>' : '</div>') + '</li>';
      }).join('') + '</ul>' +
        (s.also ? '<p class="pv-res-tambien">' + bi('Also:', 'También:') + ' ' + s.also.map(function (a) {
          return '<button type="button" data-etapa="' + a.etapa + '">' + t(a.title) + '</button>';
        }).join('') + '</p>' : '') + '</section>' +
      // stages.summary.moreCards: un segundo grupo de pantallas (solo para ver)
      (s.moreCards ? '<section><h3>' + t(s.moreTitle) + '</h3><ul class="pv-res-tarjetas">' + s.moreCards.map(function (c) {
        return '<li><div class="pv-res-ficha">' + img(c.file, c.title.en) + '<strong>' + t(c.title) + '</strong><span>' + t(c.text) + '</span></div></li>';
      }).join('') + '</ul></section>' : '') +
      (s.takeaways ? '<section><h3>' + bi('Key takeaways', 'En resumen') + '</h3><ul class="pv-res-claves">' + s.takeaways.en.map(function (x, k) {
        return '<li>' + bi(x, s.takeaways.es[k]) + '</li>';
      }).join('') + '</ul></section>' : '') +
      (s.note ? '<p class="pv-res-nota">' + t(s.note) + '</p>' : '') + '</div>';
  }

  // Que el Tab no se escape a la página que está detrás
  function atraparFoco(e) {
    var foco = vista.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
    var visibles = Array.prototype.filter.call(foco, function (el) { return el.offsetParent !== null; });
    if (!visibles.length) return;
    var primero = visibles[0], ultimo = visibles[visibles.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }


  // Contenido de "Resumen": si el proyecto trae bloques de contexto
  // (stages.resumen.sections en js/projects.js), se muestran primero y el
  // texto de la tarjeta pasa a ser "Mi rol". Si no, solo ese texto.
  function htmlResumen(datos, desc) {
    var r = datos.stages.resumen;
    var secciones = (r && r.sections) || [];
    var h = '';
    secciones.forEach(function (s) {
      h += '<section class="pv-bloque"><h4 class="pv-bloque-titulo">' + bi(s.title.en, s.title.es) + '</h4>' +
           '<p>' + bi(s.text.en, s.text.es) + '</p></section>';
    });
    if (desc) {
      h += secciones.length
        ? '<section class="pv-bloque"><h4 class="pv-bloque-titulo">' + (r.descTitle ? bi(r.descTitle.en, r.descTitle.es) : bi('My role', 'Mi rol')) + '</h4><p>' + desc + '</p></section>'
        : '<p>' + desc + '</p>';
    }
    return h;
  }
  // Secciones de una iniciativa (mini proyecto), en este orden.
  // Cada una es opcional: solo se muestra la que tenga contenido.
  var SECCIONES_INICIATIVA = [
    { clave: 'overview',     en: 'Overview',          es: 'Resumen' },
    { clave: 'challenge',    en: 'Design challenge',  es: 'Reto de diseño',   },
    { clave: 'requirements', en: 'Requirements',      es: 'Requerimientos' },
    { clave: 'done',         en: 'What was done',     es: 'Qué se hizo',      imagenes: 'doneImages' },
    { clave: 'result',       en: 'Result',            es: 'Resultado',        imagenes: 'resultImages' }
  ];

  // Arma la lista de etapas con contenido:
  //   Resumen + (Evolución) + (Iniciativas) + etapas clásicas cargadas + Producto final.
  // Los proyectos "largos" (DOQMIND) usan Evolución + Iniciativas; los cortos,
  // las etapas clásicas (PROJECT_STAGES).
  // Junto con "Resumen", son los 6 pasos que comparten todos los proyectos
  var ETAPAS_FIJAS = ['requirements', 'ia', 'wireframes', 'ui', 'final'];

  function armarEtapas(datos, resumenHtml) {
    var lista = [{ id: 'resumen', en: 'Overview', es: 'Resumen', tipo: 'resumen', html: resumenHtml }];

    var linea = datos.stages.timeline;
    if (linea && linea.length) {
      lista.push({ id: 'timeline', en: 'Evolution', es: 'Evolución', tipo: 'evolucion', hitos: linea });
    }

    var inis = datos.stages.initiatives || [];
    inis.forEach(function (ini, n) {
      lista.push({
        id: ini.id, en: ini.title.en, es: ini.title.es, tipo: 'iniciativa', ini: ini,
        grupo: n === 0 ? { en: 'Initiatives', es: 'Iniciativas' } : null
      });
    });

    // stages.flow: pasos propios del proyecto (todos se muestran)
    var propios = datos.stages.flow;
    var featuresPuestas = false;
    var trasFeatures = false;
    (propios || PROJECT_STAGES).forEach(function (def) {
      // paso de "flow" con features: true = ahí van las features, no al final
      if (def.features && (datos.stages.features || []).length) {
        ponerFeatures({ en: def.en, es: def.es });
        trasFeatures = true;
        return;
      }
      var s = datos.stages[def.id] || {};
      var imagenes = s.images;
      if (def.id === 'final' && !imagenes && !s.devices) imagenes = datos.images;
      var tieneTexto = s.text && (s.text.en || s.text.es);
      var figuras = s.figures || [];
      var bloques = s.sections || [];
      var vacia = !tieneTexto && !(imagenes && imagenes.length) && !figuras.length && !bloques.length && !s.tokens && !s.devices && !s.componentDocs;
      // Estructura común: estos pasos salen en TODOS los proyectos, aunque
      // todavía no tengan contenido. Las demás etapas solo si lo tienen.
      if (vacia && !propios && ETAPAS_FIJAS.indexOf(def.id) === -1) return;
      var nombre = { en: def.en, es: def.es };
      // Cada proyecto puede renombrar la etapa con stages.<id>.title = { en, es }
      if (s.title && (s.title.en || s.title.es)) nombre = { en: s.title.en || s.title.es, es: s.title.es || s.title.en };
      // En proyectos con iniciativas, lo último es el estado actual del producto
      if (def.id === 'final' && inis.length) nombre = { en: 'Current state', es: 'Estado actual' };
      lista.push({
        id: def.id, en: nombre.en, es: nombre.es, tipo: 'etapa',
        texto: s.text || (vacia ? { en: 'Content in progress.', es: 'Contenido en preparación.' } : null), imagenes: imagenes || [], figuras: figuras, bloques: bloques, tokens: s.tokens || null, docs: s.componentDocs || null, dispositivos: s.devices || null, grupos: s.groups || null, separado: trasFeatures
      });
      trasFeatures = false;
    });
    // Features nuevas (stages.features): un paso más por cada una, en orden,
    // después del primer release. Todo va en una sola vista: texto, reto,
    // requerimientos, solución, mockups y, si tiene, componentes añadidos.
    if (!featuresPuestas) ponerFeatures({ en: 'Added features', es: 'Funcionalidades añadidas' });
    function ponerFeatures(rotulo) {
    featuresPuestas = true;
    (datos.stages.features || []).forEach(function (f, n) {
      lista.push({
        id: f.id, en: f.title.en, es: f.title.es, tipo: 'etapa',
        texto: f.text || null, imagenes: f.images || [], figuras: f.figures || [], tokens: null,
        bloques: [
          f.challenge && { title: { en: 'Design challenge', es: 'Reto de diseño' }, text: f.challenge },
          f.requirements && { title: { en: 'Requirements', es: 'Requerimientos' }, items: f.requirements },
          f.solution && { title: { en: 'Solution', es: 'Solución' }, text: f.solution }
        ].concat(f.sections || []).filter(Boolean),
        galeriaAlFinal: true,
        componentes: (f.demo || f.componentsText) ? { texto: f.componentsText || null, demo: f.demo || null } : null,
        grupo: n === 0 ? rotulo : null
      });
    });
    }
    // Próximas funcionalidades (stages.upcoming): un paso simple, sin toggle
    (datos.stages.upcoming || []).forEach(function (u, n) {
      lista.push({
        id: u.id, bloqueada: !!u.disabled, en: u.title.en, es: u.title.es, tipo: 'etapa',
        texto: u.text || null, imagenes: u.images || [], figuras: [], bloques: u.sections || [], tokens: null, galeriaAlFinal: true,
        grupo: n === 0 ? { en: 'Upcoming', es: 'Próximamente' } : null
      });
    });
    return lista;
  }

  // Número que muestra cada paso: los dos sub-pasos de una feature comparten número
  function numeroDe(i) {
    var n = 0;
    for (var k = 0; k <= i; k++) {
      if (!etapas[k].padre || k === 0 || etapas[k - 1].padre !== etapas[k].padre) n++;
    }
    return n;
  }

  function botonEtapa(i, clase, contenido) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = clase;
    b.setAttribute('data-i', i);
    b.innerHTML = contenido;
    b.addEventListener('click', function () { irAEtapa(i, true); });
    return b;
  }

  function dibujarLista() {
    refs.lista.innerHTML = '';
    etapas.forEach(function (et, i) {
      if (et.grupo) {
        var g = document.createElement('li');
        g.className = 'pv-grupo';
        g.innerHTML = bi(et.grupo.en, et.grupo.es);
        refs.lista.appendChild(g);
      }
      // la segunda vista de una feature no tiene ítem propio
      if (et.padre && i > 0 && etapas[i - 1].padre === et.padre) return;
      var li = document.createElement('li');
      li.className = 'pv-etapa-item' + (et.separado ? ' pv-separado' : '');
      var titulo = et.padre || et;
      li.appendChild(botonEtapa(i, 'pv-etapa',
        '<span class="pv-etapa-num">' + num(numeroDe(i)) + '</span>' +
        '<span class="pv-etapa-nombre">' + bi(titulo.en, titulo.es) + '</span>'));
      // paso bloqueado: se ve pero no se puede abrir
      if (et.bloqueada) li.firstChild.disabled = true;
      refs.lista.appendChild(li);
    });
  }

  function irAEtapa(i, desdeClick) {
    if (etapas[i] && etapas[i].bloqueada) return;
    if (i < 0 || i >= etapas.length) return;
    etapaActual = i;
    var actual = etapas[i];
    var visible = null;
    Array.prototype.forEach.call(refs.lista.querySelectorAll('.pv-etapa'), function (b) {
      var n = parseInt(b.getAttribute('data-i'), 10);
      var activa = actual.padre ? etapas[n].padre === actual.padre : n === i;
      b.classList.toggle('is-activa', activa);
      if (activa) { b.setAttribute('aria-current', 'step'); visible = b; }
      else b.removeAttribute('aria-current');
    });
    // en celular la lista scrollea de lado: mantener visible la activa
    if (visible && desdeClick !== 'inicial' && visible.scrollIntoView) {
      try { visible.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducido ? 'auto' : 'smooth' }); } catch (e) {}
    }
    dibujarContenido();
    refs.contenido.scrollTop = 0;
  }

  function listaDe(items) {
    return '<ul class="pv-lista-req">' + items.en.map(function (t, k) {
      return '<li>' + bi(t, (items.es || [])[k]) + '</li>';
    }).join('') + '</ul>';
  }

  // Bloque de texto (un párrafo, o una lista si el texto es un arreglo)
  function bloque(titulo, contenido, extra) {
    var cuerpo;
    if (contenido && Array.isArray(contenido.en)) {
      cuerpo = '<ul class="pv-lista-req">' + contenido.en.map(function (t, k) {
        return '<li>' + bi(t, (contenido.es || [])[k]) + '</li>';
      }).join('') + '</ul>';
    } else {
      cuerpo = '<p>' + bi(contenido.en || contenido.es, contenido.es || contenido.en) + '</p>';
    }
    return '<section class="pv-bloque"><h4 class="pv-bloque-titulo">' + bi(titulo.en, titulo.es) + '</h4>' +
           cuerpo + (extra || '') + '</section>';
  }

  // Muestra visual de los tokens de un design system (stages.ui.tokens)
  function htmlTokens(t) {
    function titulo(en, es) { return '<h4 class="pv-bloque-titulo">' + bi(en, es) + '</h4>'; }
    var h = '<div class="pv-tokens">';
    h += '<section>' + titulo('Color', 'Color') + (t.colors || []).map(function (g) {
      return '<p class="pv-token-grupo">' + bi(g.title.en, g.title.es) + '</p><ul class="pv-colores">' +
        g.items.map(function (c) {
          var fondo = c[2] ? 'linear-gradient(135deg,' + c[1] + ' 50%,' + c[2] + ' 50%)' : c[1];
          return '<li><span class="pv-color" style="background:' + fondo + '"></span><span>' + esc(c[0]) + '</span><code>' + c[1] + (c[2] ? ' / ' + c[2] : '') + '</code></li>';
        }).join('') + '</ul>';
    }).join('') + '</section>';
    h += '<section>' + titulo('Typography · ' + (t.family || 'Roboto'), 'Tipografía · ' + (t.family || 'Roboto')) + '<ul class="pv-tipos">' + (t.type || []).map(function (x) {
      return '<li><span style="' + (t.family ? 'font-family:' + t.family + ',sans-serif;' : '') + 'font-size:' + x[1] + 'px;line-height:' + x[2] + 'px;font-weight:' + x[3] + '">' + esc(x[0]) +
        '</span><code>' + x[1] + ' / ' + x[2] + ' · ' + x[3] + '</code></li>';
    }).join('') + '</ul></section>';
    if (t.sizes) {
      h += '<section>' + titulo('Radius, padding and spacing', 'Radios, padding y espaciado') + t.sizes.map(function (g) {
        return '<div class="pv-medidas"><span>' + bi(g.title.en, g.title.es) + '</span>' +
          g.items.map(function (i) { return '<code>' + esc(i) + '</code>'; }).join('') + '</div>';
      }).join('') + '</section>';
    }
    return h + '</div>';
  }

  // Botones de DOQMIND redibujados con HTML/CSS según Figma (".pv-bt" en
  // proyecto-vista.css). Son solo muestra: no hacen nada al tocarlos.
  function htmlDemoBotones() {
    function svg(d) { return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
    var ABRIR = svg('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>');
    var DOC = svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4"/>');
    var CERRAR = svg('<path d="M18 6 6 18M6 6l12 12"/>');
    function boton(clase, contenido) { return '<span class="pv-bt ' + clase + '">' + contenido + '</span>'; }
    // Columnas: Text / Icon + text / Icon. Filas: estados de cada variante.
    var nada = '<span class="pv-bt-nada">—</span>';
    function fila(estado, a, b, c) {
      return '<tr><th scope="row">' + estado + '</th><td>' + (a || nada) + '</td><td>' + (b || nada) + '</td><td>' + (c || nada) + '</td></tr>';
    }
    function completa(estado, clase) {
      return fila(estado, boton(clase, 'Add asset'), boton(clase + ' pv-bt-ancho', ABRIR + 'Add asset'), boton(clase + ' pv-bt-icono', DOC));
    }
    function variante(nombre, filas) {
      return '<tbody><tr class="pv-bt-variante"><th scope="rowgroup" colspan="4">' + nombre + '</th></tr>' + filas + '</tbody>';
    }
    return '<div class="pv-bt-hoja"><table class="pv-bt-tabla">' +
      '<thead><tr><td></td><th scope="col">Text</th><th scope="col">Icon + text</th><th scope="col">Icon</th></tr></thead>' +
      variante('Primary', completa('Default', 'pv-bt-prim') + completa('Hover', 'pv-bt-prim is-hover') + completa('Disabled', 'pv-bt-prim is-off')) +
      variante('Secondary', completa('Default', 'pv-bt-sec') + completa('Hover', 'pv-bt-sec is-hover') + completa('Disabled', 'pv-bt-sec is-off')) +
      variante('Tertiary', fila('Default', boton('pv-bt-ter', 'Add asset'), boton('pv-bt-ter pv-bt-ancho', ABRIR + 'Add asset'), '')) +
      variante('Remove', fila('Default', '', '', boton('pv-bt-sec pv-bt-icono', CERRAR)) + fila('Hover', '', '', boton('pv-bt-peligro pv-bt-icono', CERRAR))) +
      '</table>' +
      '<div class="pv-bt-extra"><div><p>Approval</p><div class="pv-bt-grupo">' + boton('pv-bt-peligro pv-bt-corto', 'Reject') + boton('pv-bt-ok pv-bt-corto', 'Approve') + '</div></div>' +
      '<div><p>Split button</p><div class="pv-bt-grupo">' +
      boton('pv-bt-partido', '<span>Add To Quick Compare</span><b class="is-vacio">0</b>') +
      boton('pv-bt-partido', '<span>Add To Quick Compare</span><b>1</b>') + '</div></div></div></div>';
  }

  // Documentación de componentes (stages.ui.componentDocs)
  function htmlDocs(grupos) {
    return '<div class="pv-docs"><h4 class="pv-docs-titulo">' + bi('Component documentation', 'Documentación de componentes') + '</h4>' +
      grupos.map(function (g) {
        return '<section><h5 class="pv-bloque-titulo">' + bi(g.title.en, g.title.es) + '</h5><ul class="pv-docs-grilla">' +
          g.items.map(function (c) {
            return '<li>' +
              '<strong>' + bi(c.name.en, c.name.es) + '</strong>' + (c.desc ? '<p>' + bi(c.desc.en, c.desc.es) + '</p>' : '') +
              (c.variants ? '<span class="pv-docs-variantes">' + bi(c.variants.en, c.variants.es) + '</span>' : '') +
              (c.demo === 'botones' ? htmlDemoBotones() : (c.demo && window.DEMOS_DOQMIND ? window.DEMOS_DOQMIND[c.demo]() : '')) +
              (c.files ? '<div class="pv-docs-muestra">' + c.files.map(function (f) {
                return '<img src="' + carpetaActual + f[0] + '" width="' + f[1] + '" alt="' + esc(c.name.en) + '" loading="lazy">';
              }).join('') + '</div>' : '') + '</li>';
          }).join('') + '</ul></section>';
      }).join('') + '</div>';
  }

  // Nombre para los botones del pie: en una feature, el de la feature
  function etiqueta(et) {
    var t = et.padre || et;
    return bi(t.en, t.es);
  }

  // Componente interactivo: multi-toggle de 3 opciones (bien / mal / no
  // aplica), dibujado con HTML y CSS (".pv-mt" en proyecto-vista.css).
  function htmlMultiToggle() {
    var opciones = [
      ['ok', 'Correct', '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2"/></svg>'],
      ['mal', 'Incorrect', '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2"/></svg>'],
      ['na', 'Not applicable', 'N/A']
    ];
    var filas = [['Product and legal name', 'ok'], ['Customer name + address', 'mal'], ['Disposal instructions', 'na'], ['Ingredients list', '']];
    return '<div class="pv-mt-demo">' +
      filas.map(function (f) {
        return '<div class="pv-mt-fila"><span>' + esc(f[0]) + '</span><span class="pv-mt" role="group" aria-label="' + esc(f[0]) + '">' +
          opciones.map(function (o) {
            return '<button type="button" class="pv-mt-op pv-mt-' + o[0] + '" aria-label="' + o[1] + '" aria-pressed="' + (f[1] === o[0]) + '">' + o[2] + '</button>';
          }).join('') + '</span></div>';
      }).join('') + '</div>';
  }

  // Solo una opción activa por fila; otro clic en la activa la desmarca
  function activarMultiToggle() {
    Array.prototype.forEach.call(refs.contenido.querySelectorAll('.pv-mt'), function (grupo) {
      var botones = grupo.querySelectorAll('.pv-mt-op');
      Array.prototype.forEach.call(botones, function (b) {
        b.addEventListener('click', function () {
          var estaba = b.getAttribute('aria-pressed') === 'true';
          Array.prototype.forEach.call(botones, function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', String(!estaba));
        });
      });
    });
  }

  // Pantallas dentro de mockups de celular / tablet / escritorio, con un
  // toggle para cambiar de dispositivo (stages.<etapa>.devices)
  var DISPOSITIVOS = [['mobile', 'Mobile', 'Mobile'], ['tablet', 'Tablet', 'Tablet'], ['desktop', 'Desktop', 'Desktop']];

  // Reparte las pantallas en las secciones (groups). Lo que no encaje en
  // ninguna queda al final, sin título.
  function seccionar(lista, grupos) {
    if (!grupos) return [{ titulo: null, lista: lista }];
    function nombre(f) { return f.file.replace(/^[0-9]+-[a-z]+-[a-z]+-[0-9]+[a-z]?-/, '').replace(/[.]png.*$/, ''); }
    var usadas = [];
    var salida = grupos.map(function (g) {
      var sel = lista.filter(function (f) { return g.screens.indexOf(nombre(f)) !== -1; });
      usadas = usadas.concat(sel);
      return { titulo: g.title, lista: sel };
    }).filter(function (g) { return g.lista.length; });
    var resto = lista.filter(function (f) { return usadas.indexOf(f) === -1; });
    if (resto.length) salida.push({ titulo: null, lista: resto });
    return salida;
  }

  // Iconos del toggle: celular, tablet y monitor
  var ICONOS_DISP = {
    mobile: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    tablet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 18h2"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'
  };

  // Va dentro de la cabeza fija de la etapa. El nombre del dispositivo queda
  // en aria-label/title para lectores de pantalla y al pasar el mouse.
  function htmlToggleDisp() {
    return '<div class="pv-disp-toggle" role="group" aria-label="Device">' + DISPOSITIVOS.map(function (x, i) {
      return '<button type="button" class="pv-disp-btn" data-disp="' + x[0] + '" aria-pressed="' + (i === 0) + '" aria-label="' + x[1] + '" title="' + x[1] + '">' +
             '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">' + ICONOS_DISP[x[0]] + '</svg></button>';
    }).join('') + '</div>';
  }

  function htmlDispositivos(d, grupos) {
    var h = '<div class="pv-disp">';
    DISPOSITIVOS.forEach(function (x, i) {
      var lista = d[x[0]] || [];
      h += '<div class="pv-disp-panel pv-disp-' + x[0] + '" data-panel="' + x[0] + '"' + (i ? ' hidden' : '') + '>';
      if (!lista.length) h += '<p class="pv-texto">' + bi('Content in progress.', 'Contenido en preparación.') + '</p>';
      else seccionar(lista, grupos).forEach(function (sec) {
        h += '<section class="pv-disp-seccion">';
        if (sec.titulo) h += '<h4 class="pv-disp-titulo">' + bi(sec.titulo.en, sec.titulo.es) + '</h4>';
        h += '<ul class="pv-disp-grilla">' + sec.lista.map(function (f) {
          var c = f.caption || {};
          return '<li><figure><div class="pv-aparato"><img src="' + carpetaActual + f.file + '" alt="' + esc(c.en || '') + '" loading="lazy"></div>' +
                 '<figcaption>' + bi(c.en || '', c.es || c.en || '') + '</figcaption></figure></li>';
        }).join('') + '</ul></section>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }

  function activarDispositivos() {
    var botones = refs.contenido.querySelectorAll('.pv-disp-btn');
    Array.prototype.forEach.call(botones, function (b) {
      b.addEventListener('click', function () {
        var elegido = b.getAttribute('data-disp');
        Array.prototype.forEach.call(botones, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        Array.prototype.forEach.call(refs.contenido.querySelectorAll('.pv-disp-panel'), function (panel) {
          panel.hidden = panel.getAttribute('data-panel') !== elegido;
        });
        // Si ya se había bajado, vuelve al inicio de las pantallas
        var disp = refs.contenido.querySelector('.pv-disp');
        var cabeza = refs.contenido.querySelector('.pv-cabeza');
        if (disp.getBoundingClientRect().top < cabeza.getBoundingClientRect().bottom) {
          disp.style.scrollMarginTop = (cabeza.offsetHeight + 16) + 'px';
          disp.scrollIntoView({ block: 'start' });
        }
      });
    });
  }

  function dibujarContenido() {
    var et = etapas[etapaActual];
    galerias = []; galeriaActiva = null;
    var galeriasPendientes = []; // [id del contenedor, imágenes]
    function contenedorGaleria(imagenes) {
      var id = 'pv-gal-' + galeriasPendientes.length;
      galeriasPendientes.push([id, imagenes]);
      return '<div class="pv-galeria" id="' + id + '"></div>';
    }

    var h = '<article class="pv-etapa-contenido">';
    var paso = num(numeroDe(etapaActual)), total = num(numeroDe(etapas.length - 1));
    h += '<div class="pv-cabeza' + (et.dispositivos ? ' pv-cabeza-disp' : '') + '"><div><p class="pv-kicker">' + bi('Stage ' + paso + ' of ' + total,
                                       'Etapa ' + paso + ' de ' + total) + '</p>';
    h += '<h3 class="pv-etapa-titulo">' + bi(et.en, et.es) + '</h3></div>' + (et.dispositivos ? htmlToggleDisp() : '') + '</div>';

    if (et.tipo === 'resumen') {
      h += '<div class="pv-texto">' + et.html + '</div>';

    } else if (et.tipo === 'evolucion') {
      h += '<ol class="pv-hitos">' + et.hitos.map(function (hito) {
        return '<li class="pv-hito"><span class="pv-hito-fecha">' + esc(hito.date) + '</span>' +
               '<div><h4 class="pv-hito-titulo">' + bi(hito.title.en, hito.title.es) + '</h4>' +
               (hito.text ? '<p>' + bi(hito.text.en, hito.text.es) + '</p>' : '') + '</div></li>';
      }).join('') + '</ol>';

    } else if (et.tipo === 'iniciativa') {
      SECCIONES_INICIATIVA.forEach(function (sec) {
        var c = et.ini[sec.clave];
        var imgs = sec.imagenes && et.ini[sec.imagenes];
        var tieneTexto = c && ((Array.isArray(c.en) ? c.en.length : c.en) || c.es);
        if (!tieneTexto && !(imgs && imgs.length)) return;
        var extra = (imgs && imgs.length) ? contenedorGaleria(imgs) : '';
        if (tieneTexto) h += bloque(sec, c, extra);
        else h += '<section class="pv-bloque"><h4 class="pv-bloque-titulo">' + bi(sec.en, sec.es) + '</h4>' + extra + '</section>';
      });

    } else {
      if (et.texto) h += '<p class="pv-texto">' + bi(et.texto.en || et.texto.es, et.texto.es || et.texto.en) + '</p>';
      if (et.imagenes.length && !et.galeriaAlFinal) h += contenedorGaleria(et.imagenes);
      (et.bloques || []).forEach(function (b) { h += b.text && b.items ? bloque(b.title, b.text, listaDe(b.items)) : bloque(b.title, b.items || b.text); });
      if (et.tokens) h += htmlTokens(et.tokens);
      if (et.docs) h += htmlDocs(et.docs);
      if (et.dispositivos) h += htmlDispositivos(et.dispositivos, et.grupos);
      (et.figuras || []).forEach(function (f) {
        var c = f.caption || {};
        if (f.title) h += '<h4 class="pv-bloque-titulo">' + bi(f.title.en, f.title.es) + '</h4>';
        // figura interactiva dibujada en HTML (proyecto-demos.js)
        if (f.demo && window.DEMOS_DOQMIND) {
          h += '<figure class="pv-figura">' + window.DEMOS_DOQMIND[f.demo]() +
               (c.en || c.es ? '<figcaption class="pv-caption">' + bi(c.en || c.es, c.es || c.en) + '</figcaption>' : '') + '</figure>';
          return;
        }
        function img(archivo) {
          return '<img' + (f.width ? ' style="min-width:0"' : '') + ' src="' + carpetaActual + archivo +
                 '" alt="' + esc(c.en || c.es || (f.title && f.title.en) || '') + '" loading="lazy">';
        }
        // fileEs (opcional): versión en español de la imagen
        h += '<figure class="pv-figura' + (f.fit ? ' pv-figura-ajustada' : '') + '"' + (f.width ? ' style="max-width:' + f.width + 'px"' : '') + '><div class="pv-figura-marco">' +
             (f.fileEs ? '<span lang="en">' + img(f.file) + '</span><span lang="es">' + img(f.fileEs) + '</span>' : img(f.file)) + '</div>' +
             (c.en || c.es ? '<figcaption class="pv-caption">' + bi(c.en || c.es, c.es || c.en) + '</figcaption>' : '') +
             '</figure>';
      });
      if (et.imagenes.length && et.galeriaAlFinal) {
        h += '<h4 class="pv-bloque-titulo">' + bi('Mockups', 'Mockups') + '</h4>' + contenedorGaleria(et.imagenes);
      }
      var comp = et.componentes;
      if (comp) {
        h += '<div class="pv-componentes"><h4 class="pv-bloque-titulo">' + bi('Components added', 'Componentes añadidos') + '</h4>';
        if (comp.texto) h += '<p class="pv-texto">' + bi(comp.texto.en, comp.texto.es) + '</p>';
        if (comp.demo === 'multitoggle') h += htmlMultiToggle();
        h += '</div>';
      }
    }

    // Navegación entre etapas, al pie
    var ant = etapaActual - 1, sig = etapaActual + 1;
    if (et.padre) {
      while (ant >= 0 && etapas[ant].padre === et.padre) ant--;
      while (sig < etapas.length && etapas[sig].padre === et.padre) sig++;
    }
    // al retroceder hacia una feature, se entra por su primera vista
    while (ant > 0 && etapas[ant].padre && etapas[ant - 1].padre === etapas[ant].padre) ant--;
    h += '<div class="pv-pie">';
    if (ant >= 0) {
      h += '<button type="button" class="pv-pie-btn" data-ir="' + ant + '">' + ICONO_ANT +
           '<span>' + etiqueta(etapas[ant]) + '</span></button>';
    } else { h += '<span></span>'; }
    if (sig < etapas.length && !etapas[sig].bloqueada) {
      h += '<button type="button" class="pv-pie-btn pv-pie-sig" data-ir="' + sig + '"><span>' +
           etiqueta(etapas[sig]) + '</span>' + ICONO_SIG + '</button>';
    }
    h += '</div></article>';
    refs.contenido.innerHTML = h;
    activarMultiToggle();
    activarDispositivos();

    Array.prototype.forEach.call(refs.contenido.querySelectorAll('.pv-pie-btn'), function (b) {
      b.addEventListener('click', function () { irAEtapa(parseInt(b.getAttribute('data-ir'), 10), true); });
    });

    galeriasPendientes.forEach(function (p) {
      crearGaleria(refs.contenido.querySelector('#' + p[0]), p[1]);
    });
  }

  // --- Galería: imagen grande + miniaturas. Puede haber varias en una
  // misma etapa; las flechas del teclado mueven la que se tocó último. ---
  function crearGaleria(cont, imagenes) {
    var g = { imagenes: imagenes, i: 0, cont: cont, carpeta: carpetaActual };
    galerias.push(g);
    if (!galeriaActiva) galeriaActiva = g;
    var solo = imagenes.length < 2;
    cont.innerHTML =
      '<div class="pv-visor">' +
        '<img class="pv-visor-img" alt="">' +
        (solo ? '' :
          '<button type="button" class="pv-nav pv-nav-ant" aria-label="Previous image">' + ICONO_ANT + '</button>' +
          '<button type="button" class="pv-nav pv-nav-sig" aria-label="Next image">' + ICONO_SIG + '</button>' +
          '<span class="pv-contador"></span>') +
      '</div>' +
      '<p class="pv-caption"></p>' +
      (solo ? '' : '<div class="pv-miniaturas"></div>');

    cont.addEventListener('pointerdown', function () { galeriaActiva = g; });
    cont.addEventListener('focusin', function () { galeriaActiva = g; });

    if (!solo) {
      cont.querySelector('.pv-nav-ant').addEventListener('click', function () { moverGaleria(-1, g); });
      cont.querySelector('.pv-nav-sig').addEventListener('click', function () { moverGaleria(1, g); });
      var mini = cont.querySelector('.pv-miniaturas');
      imagenes.forEach(function (foto, n) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pv-mini';
        b.setAttribute('aria-label', foto.caption || ('Image ' + (n + 1)));
        var im = document.createElement('img');
        im.src = g.carpeta + foto.file;
        im.alt = '';
        im.loading = 'lazy';
        b.appendChild(im);
        b.addEventListener('click', function () { g.i = n; mostrarImagen(g); });
        mini.appendChild(b);
      });
    }
    mostrarImagen(g);
  }

  function mostrarImagen(g) {
    var foto = g.imagenes[g.i];
    var img = g.cont.querySelector('.pv-visor-img');
    img.src = g.carpeta + foto.file;
    img.alt = foto.caption || '';
    g.cont.querySelector('.pv-caption').textContent = foto.caption || '';
    var c = g.cont.querySelector('.pv-contador');
    if (c) c.textContent = (g.i + 1) + ' / ' + g.imagenes.length;
    Array.prototype.forEach.call(g.cont.querySelectorAll('.pv-mini'), function (m, n) {
      m.classList.toggle('is-activa', n === g.i);
    });
  }

  function moverGaleria(d, g) {
    g = g || galeriaActiva;
    if (!g || g.imagenes.length < 2) return;
    g.i = (g.i + d + g.imagenes.length) % g.imagenes.length;
    mostrarImagen(g);
  }
  // --- API pública: la usa js/proyectos-bento.js ---
  window.abrirProyectoVista = function (item, datos) {
    if (!datos || !datos.stages || typeof PROJECT_STAGES === 'undefined') return false;
    if (!vista) crearVista();

    disparador = item;
    function html(sel) { var el = item.querySelector(sel); return el ? el.innerHTML : ''; }

    var tituloEl = item.querySelector('.bento-item-titulo-modal') || item.querySelector('.bento-item-titulo');
    refs.titulo.textContent = tituloEl ? tituloEl.textContent.trim() : '';
    refs.categoria.innerHTML = html('.bento-item-categoria');
    refs.anio.innerHTML = html('.bento-badge-anio');
    refs.subtitulo.innerHTML = html('.bento-item-subtitulo');

    var desc = html('.bento-item-desc-completa');
    etapas = armarEtapas(datos, htmlResumen(datos, desc));
    carpetaActual = datos.folder; // las galerías arman la ruta con esta carpeta

    dibujarLista();
    // stages.ongoing: aviso bajo la lista de pasos (el proyecto sigue)
    var sigue = datos.stages.ongoing;
    if (sigue) refs.lista.insertAdjacentHTML('beforeend', '<li class="pv-en-curso">' + bi(sigue.en, sigue.es) + '</li>');
    irAEtapa(0, 'inicial');

    var resumen = datos.stages.summary;
    refs.modos.hidden = !resumen || !!resumen.only;
    refs.resumen.innerHTML = resumen ? htmlVistaResumen(resumen, datos.folder, { categoria: refs.categoria.innerHTML, anio: refs.anio.innerHTML }) : '';
    refs.resumen.scrollTop = 0;
    ponerModo(resumen ? 'resumen' : 'completo');

    vista.hidden = false;
    requestAnimationFrame(function () { vista.classList.add('is-abierto'); });
    vista.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    refs.cerrar.focus();
    return true;
  };

  function cerrar() {
    vista.classList.remove('is-abierto');
    vista.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(function () { vista.hidden = true; }, reducido ? 0 : 300);
    galerias = []; galeriaActiva = null;
    if (disparador && disparador.focus) disparador.focus();
  }
})();
