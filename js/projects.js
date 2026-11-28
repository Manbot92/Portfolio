/* ============================================================
   PROYECTOS — acá listas las imágenes de cada carrusel.
   ============================================================

   CÓMO AGREGAR UNA IMAGEN A UN PROYECTO:

   1. Copia el archivo dentro de la carpeta del proyecto
      (ej: assets/projects/doqmind-platform/).

   2. Agrega una línea a su lista "images", así:

         { file: 'nombre-del-archivo.png', caption: 'Texto bajo la imagen' },

      - "file"    = el nombre EXACTO del archivo, con su extensión.
      - "caption" = descripción de la imagen. YA NO SE MUESTRA en pantalla,
        pero sigue haciendo falta: es lo que leen los lectores de pantalla
        y lo que aparece si la imagen no carga. Descríbela en pocas
        palabras (ej: "Projects grid view").

   3. Listo. El contador (1/9) se calcula solo contando esta lista,
      y el orden del carrusel es el orden en que están acá.

   Consejo: exporta las capturas en proporción 16:9 para que llenen
   el marco sin bordes vacíos.
   ============================================================ */
/* ============================================================
   ETAPAS DEL PROCESO (solo proyectos de UX/UI)

   Los proyectos que tienen la propiedad "stages" (aunque esté vacía,
   "stages: {}") se abren en una vista a pantalla completa, con la
   lista de etapas al costado (o arriba, en celular). Los que no la
   tienen (Branding, 3D) se abren en el modal de galería de siempre.

   Esta lista fija el ORDEN y el NOMBRE de las etapas. Para renombrar,
   quitar o agregar una, editala acá (el "id" es lo que se usa abajo).
   ============================================================ */
const PROJECT_STAGES = [
  { id: 'discovery',  en: 'Discovery & requirements', es: 'Concepción y requerimientos' },
  { id: 'research',   en: 'Research & analysis',      es: 'Investigación y análisis' },
  { id: 'requirements', en: 'Requirements gathering', es: 'Recopilación de requerimientos' },
  { id: 'ideation',   en: 'Ideation & flows',         es: 'Ideación y flujos' },
  { id: 'ia',         en: 'Information architecture', es: 'Arquitectura de la información' },
  { id: 'wireframes', en: 'Wireframes',               es: 'Wireframes' },
  { id: 'ui',         en: 'UI design & system',       es: 'Diseño UI y sistema' },
  { id: 'final',      en: 'First release',           es: 'Primer release' }
];

/* CÓMO CARGAR UNA ETAPA EN UN PROYECTO:

   Dentro del proyecto, completá "stages" con el id de la etapa:

     stages: {
       discovery: {
         text: { en: 'What we found out...', es: 'Lo que descubrimos...' },
         images: [
           { file: 'discovery-01.jpg', caption: 'Stakeholder map' },
         ]
       },
       research: { text: {...}, images: [...] },
     },

   - "text" (opcional): un párrafo corto en inglés y español.
   - "images" (opcional): se muestran como galería dentro de la etapa.
     Los archivos van en la carpeta del proyecto.
   - Resumen, Requerimientos, Arquitectura, Wireframes, Diseño UI y
     Primer release salen en todos los proyectos (aunque estén vacíos).
     Las demás etapas solo aparecen si las cargás.
   - "Producto final" muestra solo las imágenes de "images" del
     proyecto (las capturas finales de siempre), a menos que cargues
     "stages.final" a mano.
   Siempre aparece primero "Resumen", con el texto de la tarjeta.
   ============================================================ */
/* CÓMO SUMAR UNA FEATURE NUEVA A LA LÍNEA DE TIEMPO (después del primer
   release). Dentro de "stages" del proyecto:

     features: [
       {
         id: 'feature-nombre',
         title: { en: 'Feature name', es: 'Nombre de la feature' },
         text:  { en: 'Short context...', es: 'Contexto breve...' },
         challenge: { en: '...', es: '...' },      // reto de diseño (opcional)
         requirements: { en: ['...'], es: ['...'] },
         solution: { en: '...', es: '...' },       // solución (opcional)
         images: [ { file: '07-nombre-01.webp', caption: '...' } ]
       },
     ],

   Cada una aparece como un paso numerado, en el orden de la lista.
   ============================================================ */

const PROJECTS = {

  /* El orden va de lo general a lo particular y termina en la
     configuración: los listados de proyectos, el detalle de uno, los
     módulos, y al final la administración. */
  'doqmind-platform': {
    folder: 'assets/projects/doqmind-platform/',
    stages: {
      // Vista resumida (con poco texto). "etapa" = id del paso que abre la tarjeta.
      summary: {
        cover: { file: '04-layout-alta-abierto.png?v=2', alt: 'Projects section after the redesign' },
        lead: { en: 'Redesign of a workflow and assets management platform.', es: 'Rediseño de una plataforma de gestión de flujos de trabajo y assets.' },
        role: { en: 'UX/UI design', es: 'Diseño UX/UI' },
        problem: {
          en: 'Functional and visual inconsistencies, a very limited search, and confusing settings across a platform people already used every day.',
          es: 'Inconsistencias funcionales y visuales, una búsqueda muy limitada y configuraciones confusas en una plataforma que la gente ya usaba a diario.'
        },
        cards: [
          { etapa: 'search-filters', file: '00-resumen-filtros.png', title: { en: 'Search and filters', es: 'Búsqueda y filtros' }, text: { en: 'Filters each company and user can build', es: 'Filtros que cada empresa y usuario arma' } },
          { etapa: 'gantt', file: '07-gantt-despues.png', title: { en: 'Gantt chart', es: 'Gantt chart' }, text: { en: 'Real tracking that feels part of the platform', es: 'Seguimiento real que se siente parte de la plataforma' } },
          { etapa: 'process-flows', file: '00-resumen-procesos.jpg', title: { en: 'Process flows', es: 'Flujos de proceso' }, text: { en: 'Decisions and paths a Gantt could not show', es: 'Decisiones y caminos que un Gantt no mostraba' } },
          { etapa: 'analytics', file: '12-analiticas-actual.png', title: { en: 'Analytics', es: 'Analíticas' }, text: { en: 'Performance today and over time', es: 'El desempeño hoy y en el tiempo' } },
          { etapa: 'product-tour', file: '09-tour-4.png', title: { en: 'Product tour', es: 'Product tour' }, text: { en: 'Learn new features by using them', es: 'Aprender lo nuevo usándolo' } },
          { etapa: 'resources-library', file: '13-libreria-inicio.png', title: { en: 'Resources library', es: 'Librería de recursos' }, text: { en: 'Project building blocks in one place', es: 'Las piezas de un proyecto en un solo lugar' } }
        ],
        // otros pasos, solo como enlace
        also: [
          { etapa: 'preferences', title: { en: 'Preferences menu', es: 'Menú de preferencias' } },
          { etapa: 'activity-log', title: { en: 'Activity Log', es: 'Activity Log' } },
          { etapa: 'shared-searches', title: { en: 'Shared searches', es: 'Búsquedas compartidas' } }
        ],
        compare: {
          before: { file: '04-layout-antes-proyectos.png', alt: 'Projects section with the previous layout' },
          after: { file: '04-layout-alta-abierto.png?v=2', alt: 'Projects section with the new layout' }
        },
        takeaways: {
          en: ['One design system applied to the whole platform', 'A familiar structure, so people did not have to relearn it', 'Search and filters that adapt to each company and user'],
          es: ['Un design system aplicado a toda la plataforma', 'Una estructura familiar, para que nadie tuviera que desaprenderla', 'Búsqueda y filtros que se adaptan a cada empresa y usuario']
        }
      },
      // Pasos propios de este proyecto (es un rediseño, no un 0 a 1). Si hay
      // "flow", reemplaza a la lista común PROJECT_STAGES.
      flow: [
        { id: 'audit',    en: 'UX audit & priorities', es: 'Auditoría UX y prioridades' },
        { id: 'ui',       en: 'UI design & system',    es: 'Diseño UI y sistema' },
        // aquí van, una por una, las de "features" (más abajo)
        { id: 'redesign', features: true, en: 'Featured Reworks', es: 'Rediseños destacados' }
      ],
      features: [
        {
          id: 'layout',
          title: { en: 'Layout redesign', es: 'Rediseño de layout' },
          text: {
            en: 'The first stage was to define a general layout, which was later applied to each section of the platform individually: Tasks, Projects, Assets, Baskets and Analytics.',
            es: 'La primera etapa fue plantear un layout general, que después se aplicó de forma individual a cada sección de la plataforma: Tasks, Projects, Assets, Baskets y Analytics.'
          },
          challenge: {
            en: 'Create a single layout that works for the different modules of the platform while keeping operational consistency across components and the way things are done.',
            es: 'Crear un layout que funcionara para los diferentes módulos de la plataforma, manteniendo una consistencia operativa en los componentes y en la forma de hacer las cosas.'
          },
          requirements: {
            en: ['One layout for Tasks, Projects, Assets, Baskets and Analytics', 'Search works the same way in every section', 'Primary buttons and primary actions have a consistent place', 'Clear bulk actions, and a clear place to run them from', 'The information each section needs, where users expect it'],
            es: ['Un mismo layout para Tasks, Projects, Assets, Baskets y Analytics', 'Las búsquedas se hacen igual en todas las secciones', 'Los botones y las acciones principales tienen un lugar consistente', 'Acciones en masa claras, y claro desde dónde se hacen', 'La información que se necesita, donde el usuario la espera']
          },
          // La solución, contada en tres bloques
          sections: [
            { title: { en: 'Constraint', es: 'Restricción' }, text: {
              en: 'I had to work with what was already there: people could not be made to unlearn a platform they were already using.',
              es: 'Tuve que trabajar con lo que ya estaba: no podía simplemente hacer que la gente desaprendiera una plataforma que ya estaba manejando.'
            } },
            { title: { en: 'Structure', es: 'Estructura' }, text: {
              en: 'The general layout keeps a familiar structure and only changes where certain actions are performed and where specific elements are placed:',
              es: 'El layout general mantiene una estructura similar y solo cambia desde dónde se hacen ciertas acciones y dónde se ubican elementos puntuales:'
            }, items: {
              en: ['Main modules in the top bar', 'Collapsible side menu with the section name and its subsections', 'Primary and secondary actions always on the top right of the header', 'Search right below the title', 'A row with the result count, bulk actions, sorting and view type', 'The rest of the screen for the content of each section'],
              es: ['Módulos principales en la barra superior', 'Menú lateral colapsable con el nombre de la sección y sus subsecciones', 'Acción principal y secundaria siempre arriba a la derecha del encabezado', 'Búsqueda justo debajo del título', 'Una fila con el número de resultados, las acciones en masa, el orden y el tipo de vista', 'El resto de la pantalla para el contenido de cada sección']
            } },
            { title: { en: 'Redesign', es: 'Rediseño' }, text: {
              en: 'At the level of specific components, such as the project cards, it was a complete redesign.',
              es: 'A nivel de componentes puntuales, como las tarjetas de proyecto, sí se hizo un rediseño completo.'
            } }
          ],
          // Imágenes a todo el ancho, cada una con su título
          figures: [
            // Wireframe, antes y después en un mismo marco, con pestañas
            { demo: 'layoutComparar' }
          ]
        },
        {
          id: 'search-filters',
          title: { en: 'Search and filters', es: 'Búsqueda y filtros' },
          text: {
            en: 'The system works with metadata: tasks, assets and projects carry information such as who uploaded or created them, the company of the project, the product owner, the country or the assigned user. Some of it comes from the system and some is added manually by team members, but there were no filters for it. The only way to narrow results was the simple search bar and an ad hoc search, where search parameters were added one by one straight from the metadata.',
            es: 'El sistema trabaja con metadata: las tareas, los assets y los proyectos tienen información como quién los subió o los creó, la empresa del proyecto, el product owner, el país o el usuario asignado. Parte viene del sistema y parte la agrega manualmente el equipo, pero no existían filtros para ella. La única forma de acotar resultados era la barra de búsqueda simple y una búsqueda ad hoc, en la que se iban añadiendo parámetros tomados directamente de la metadata.'
          },
          challenge: {
            en: 'This is not the typical e-commerce case with fixed filters such as price or size. Filters change from one company to another, and each user has their own preferences. The solution could not be a generic search for generic items: it had to be flexible, multifunctional and customisable.',
            es: 'No es el típico caso de un e-commerce con filtros fijos como precio o talla. Los filtros cambian según cada empresa que usa la plataforma, y cada usuario tiene sus propias preferencias. La solución no podía ser una búsqueda genérica para elementos genéricos: debía ser flexible, multifuncional y personalizable.'
          },
          requirements: {
            en: ['Filter by metadata, both from the system and added manually', 'Filters that adapt to each company using the platform', 'Each user can personalise their search to their own preferences', 'It works for files, projects and tasks'],
            es: ['Filtrar por metadata, tanto la del sistema como la agregada manualmente', 'Filtros que se adapten a cada empresa que usa la plataforma', 'Cada usuario puede personalizar su búsqueda según sus preferencias', 'Funciona para archivos, proyectos y tareas']
          },
          figures: [
            { demo: 'filtrosVivos', title: { en: 'Interactive mockup', es: 'Mockup interactivo' }, caption: { en: 'Add a filter, choose its values and pin it to the bar. Drag the dots to reorder. Reset clears the search. Switch to "Pinned filters" to open Customer.', es: 'Agrega un filtro, elige sus valores y fíjalo en la barra. Arrastra los puntos para reordenar. Reset limpia la búsqueda. Pasa a "Con filtros fijados" para abrir Customer.' } }
          ]
        },
        {
          id: 'gantt',
          title: { en: 'Gantt chart integration', es: 'Integración del Gantt chart' },
          text: {
            en: 'Processes and projects are planned and laid out in a Gantt chart. The platform started with a very limited free tool that did not allow real project tracking, so the proposal was to move to a very low-cost paid tool that could be integrated with the system and offered many more features.',
            es: 'Los procesos y proyectos se planifican y se establecen en un Gantt chart. Inicialmente la plataforma tenía una herramienta gratuita muy limitada, que no permitía llevar un seguimiento real del proyecto, por lo que se propuso pasar a una herramienta paga de muy bajo costo que permitía la integración con el sistema y ofrecía muchas más funciones.'
          },
          challenge: {
            en: 'The integration already solved many things on its own. The real challenge was making it work within the existing layout and feel familiar, so it would not clash with the rest of the platform.',
            es: 'La integración ya resolvía muchas cosas por sí sola. El reto real era hacer que funcionara con el layout existente y se sintiera familiar, para que no chocara con el resto de la plataforma.'
          },
          requirements: {
            en: ['Fit the integration into the existing layout', 'Make it look and feel familiar', 'Bring it as close to the design system as possible', 'No clashes with the rest of the platform'],
            es: ['Encajar la integración en el layout existente', 'Que se vea y se sienta familiar', 'Acoplarla al design system lo más posible', 'Que no choque con el resto de la plataforma']
          },
          figures: [
            // Antes y Después en un mismo marco, con pestañas
            { demo: 'gantt' }
          ]
        },
        {
          id: 'process-flows',
          title: { en: 'Process flow integration', es: 'Integración de flujos de proceso' },
          text: {
            en: 'Processes used to be managed through the Gantt chart, but that did not match what a process really is: it has decisions, variables, milestones and different paths. A Gantt was not enough, so a dedicated process flow manager was integrated.',
            es: 'Anteriormente los procesos se gestionaban a través del Gantt, pero eso no cumplía con la estructura de lo que es un proceso: tiene decisiones, variables, milestones y diferentes caminos. El Gantt no era suficiente, así que se integró un gestor de flujos de proceso.'
          },
          challenge: {
            en: 'Implement the integration inside the platform so that it followed the interaction rules and the visual and typography tokens of the design system, and make sure every element worked in harmony with what already existed in the Project Management module.',
            es: 'Implementar la integración en la plataforma de modo que siguiera las reglas de interacción y los tokens visuales y tipográficos del design system, y garantizar que cada elemento funcionara de forma armónica con lo que ya existía en el módulo de Project Management.'
          },
          requirements: {
            en: ['Support decisions, variables, milestones and different paths', 'Follow the interaction rules of the design system', 'Use its visual and typography tokens', 'Work in harmony with the rest of the Project Management module'],
            es: ['Permitir decisiones, variables, milestones y diferentes caminos', 'Seguir las reglas de interacción del design system', 'Usar sus tokens visuales y tipográficos', 'Funcionar en armonía con el resto del módulo de Project Management']
          },
          figures: [
            { demo: 'procesos', title: { en: 'Interactive mockup', es: 'Mockup interactivo' }, caption: { en: 'Open the execution tree, drag the diagram, zoom with the controls and toggle the minimap.', es: 'Abre el árbol de ejecución, arrastra el diagrama, acércalo con los controles y muestra u oculta el minimapa.' } }
          ]
        },
        {
          id: 'analytics',
          title: { en: 'Analytics', es: 'Analíticas' },
          text: {
            en: 'An analytics section was created to see how processes and projects perform over time, along with a snapshot of the present moment.',
            es: 'Se creó una sección de analíticas para ver el desempeño de los procesos y los proyectos a lo largo del tiempo, además de una foto del momento actual.'
          },
          sections: [
            { title: { en: 'Solution', es: 'Solución' }, text: {
              en: 'A dashboard with two views, both filterable by template and manager:',
              es: 'Un dashboard con dos vistas, ambas filtrables por template y manager:'
            }, items: {
              en: ['Current: active projects and tasks by status, projects by metadata field and by template, and schedule health per template', 'Over time: started vs completed projects, active projects, lead time, on-time delivery, right first time and phase overrun, for the period you choose'],
              es: ['Momento actual: proyectos y tareas activas por estado, proyectos por campo de metadata y por template, y salud del cronograma por template', 'En el tiempo: proyectos iniciados y completados, proyectos activos, lead time, entregas a tiempo, right first time y exceso por fase, para el periodo que se elija']
            } }
          ],
          figures: [
            { demo: 'analiticas', title: { en: 'High fidelity', es: 'Alta fidelidad' } }
          ]
        },
        {
          id: 'product-tour',
          title: { en: 'Product tour tool', es: 'Herramienta de product tour' },
          text: {
            en: 'There was no interactive way to communicate the new features being released: only an email report listing the changes.',
            es: 'No existía una forma interactiva de comunicar las nuevas features que salían: solo se enviaba un reporte por correo con los cambios.'
          },
          challenge: {
            en: 'Give people the chance to interact with what was new and learn to use it effectively, dynamically and inside the platform itself.',
            es: 'Dar a las personas la opción de interactuar con lo nuevo y aprender a usarlo de forma eficaz, de manera dinámica y dentro de la misma plataforma.'
          },
          sections: [
            { title: { en: 'Solution', es: 'Solución' }, text: {
              en: 'A dynamic product tour inside the platform:',
              es: 'Un product tour dinámico dentro de la plataforma:'
            }, items: {
              en: ['A welcome panel announces what is new in each release', 'Each new feature has its own tour, and progress shows how many are completed', 'Short tips point at the exact element, step by step', 'People learn by doing the action themselves on the screen', 'They can go back or close the tour at any moment'],
              es: ['Un panel de bienvenida anuncia las novedades de cada release', 'Cada feature nueva tiene su propio tour, y el progreso muestra cuántos se han completado', 'Ayudas cortas señalan el elemento exacto, paso a paso', 'Las personas aprenden haciendo la acción ellas mismas en la pantalla', 'Se puede volver atrás o cerrar el tour en cualquier momento']
            } }
          ],
          figures: [
            { demo: 'tour', title: { en: 'Interactive mockup', es: 'Mockup interactivo' } }
          ]
        },
        {
          id: 'activity-log',
          title: { en: 'Activity Log', es: 'Activity Log' },
          text: {
            en: 'At that time there was no way to audit the activity of all users, which meant losing traceability of both projects and information.',
            es: 'En ese momento no existía una forma de auditar la actividad de todos los usuarios, lo que llevaba a perder trazabilidad de los proyectos y de la información.'
          },
          challenge: {
            en: 'Keep track of every action users perform inside the platform.',
            es: 'Manejar la trazabilidad de todas las acciones que hacen los usuarios dentro de la plataforma.'
          },
          sections: [
            { title: { en: 'Solution', es: 'Solución' }, text: {
              en: 'An Activity Log that records the actions performed by users, so projects and information can be audited.',
              es: 'Un Activity Log donde se registran las acciones de los usuarios, para poder auditar los proyectos y la información.'
            } }
          ],
          figures: [
            { fit: true, file: '10-activity-log.png', title: { en: 'High fidelity', es: 'Alta fidelidad' }, caption: { en: 'Activity Log with filters, saved filters, export to CSV and the detail of each action.', es: 'Activity Log con filtros, filtros guardados, exportación a CSV y el detalle de cada acción.' } }
          ]
        },
        {
          id: 'shared-searches',
          title: { en: 'Shared searches', es: 'Búsquedas compartidas' },
          text: {
            en: 'An administrator can create saved searches that appear by default in the sidebar of lower-ranked users in the company, or of those belonging to a specific group.',
            es: 'Un usuario administrador puede crear búsquedas guardadas que aparecen por defecto en el sidebar de los usuarios de menor rango de la compañía, o de quienes pertenecen a un grupo específico.'
          },
          challenge: {
            en: 'Keep search criteria unified across the whole company, so people do not have to build these searches from scratch.',
            es: 'Mantener unificados los criterios de búsqueda en toda la compañía, para que las personas no tuvieran que crear estas búsquedas desde cero.'
          },
          requirements: {
            en: ['Administrators create saved searches for others', 'Share them with users of a lower rank or with a specific group', 'Shared searches appear by default in their sidebar', 'Users can still create and save their own searches'],
            es: ['El administrador crea búsquedas guardadas para otros', 'Compartirlas con usuarios de menor rango o con un grupo específico', 'Las búsquedas compartidas aparecen por defecto en su sidebar', 'Los usuarios pueden seguir creando y guardando las suyas']
          },
          sections: [
            { title: { en: 'Solution', es: 'Solución' }, text: {
              en: 'Shared searches are managed from the administration panel and reach each user\'s sidebar:',
              es: 'Las búsquedas compartidas se administran desde el panel de administración y llegan al sidebar de cada usuario:'
            }, items: {
              en: ['Create a search with a name, an icon and its search criteria', 'Choose which ones are visible by default for new users', 'Order them and separate them with dividers', 'A personal search can be converted into a shared one', 'Users can duplicate a shared search, but only the administration panel can edit or delete it'],
              es: ['Crear una búsqueda con nombre, icono y criterios', 'Elegir cuáles se ven por defecto para los usuarios nuevos', 'Ordenarlas y separarlas con divisores', 'Convertir una búsqueda propia en compartida', 'El usuario puede duplicar una compartida, pero solo desde administración se edita o se borra']
            } }
          ],
          figures: [
            { demo: 'compartidas', title: { en: 'Interactive mockup', es: 'Mockup interactivo' } }
          ]
        },
        {
          id: 'resources-library',
          title: { en: 'Resources library', es: 'Librería de recursos' },
          text: {
            en: 'Screens, automations, metadata and base schedules used to be created in different places scattered across the platform.',
            es: 'Los screens, las automatizaciones, la metadata y los schedules base se creaban en diferentes sitios regados por la plataforma.'
          },
          challenge: {
            en: 'Bring everything together and give structure to the creation of the elements that end up taking part in the creation of a project.',
            es: 'Juntar todo y darle una estructura a la creación de los elementos que en definitiva participan en la creación de un proyecto.'
          },
          sections: [
            { title: { en: 'Solution', es: 'Solución' }, text: {
              en: 'A single Resources library section with four types of resources:',
              es: 'Una sola sección, Resources library, con cuatro tipos de recursos:'
            }, items: {
              en: ['Screens used to execute project tasks', 'Automations for project workflows and notifications', 'Metadata to classify and organise assets', 'Schedules to manage the timing of project phases'],
              es: ['Screens para ejecutar las tareas de un proyecto', 'Automatizaciones para los flujos y las notificaciones', 'Metadata para clasificar y organizar los assets', 'Schedules para manejar los tiempos de las fases de un proyecto']
            } }
          ],
          figures: [
            { demo: 'libreria', title: { en: 'Interactive mockup', es: 'Mockup interactivo' } }
          ]
        },
        {
          id: 'preferences',
          title: { en: 'Preferences menu', es: 'Menú de preferencias' },
          text: {
            en: 'The preferences menu was originally handled in a modal window, which brought limitations and errors in several ways.',
            es: 'El menú de preferencias se manejaba inicialmente en una ventana modal, lo que generaba limitaciones y errores en varios aspectos.'
          },
          sections: [
            { title: { en: 'Unsaved changes', es: 'Cambios sin guardar' }, text: {
              en: 'They were a constant: about 20% of users said that at least once they had switched sections without applying their changes.',
              es: 'Eran una constante: aproximadamente el 20% de los usuarios manifestó que al menos una vez había cambiado de sección sin aplicar los cambios.'
            } },
            { title: { en: 'Modal on top of modal', es: 'Modal sobre modal' }, text: {
              en: 'Stacking one modal window over another is a pattern to avoid. Modals are widely used across the platform to perform actions, so having the preferences inside one broke that principle every time an action or a warning needed its own modal.',
              es: 'Poner una ventana modal sobre otra es algo que se evita. La modal es un recurso muy usado en la plataforma para realizar acciones, así que tener las preferencias dentro de una incumplía ese principio cada vez que una acción o una advertencia necesitaba su propia modal.'
            } },
            { title: { en: 'Solution', es: 'Solución' }, text: {
              en: 'A dedicated section for preferences, where warning modals and modals for small, specific tasks feel friendlier and fit much better.',
              es: 'Se diseñó una sección específica para las preferencias, donde las modales de advertencia y las de pequeñas tareas específicas se sienten más amigables y encajan mejor.'
            } }
          ],
          figures: [
            // Antes (modal) y Después (sección propia) en un mismo marco
            { demo: 'preferencias' }
          ]
        }
      ],
      ui: {
        text: {
          en: 'Given the number of functional and visual inconsistencies found across the system, the first step was to design a design system and apply it to the whole platform. It became the starting point for scaling new features and solutions without running into functional or visual inconsistencies.',
          es: 'Dada la cantidad de inconsistencias funcionales y visuales encontradas en el sistema, el primer paso fue diseñar un design system y aplicarlo en toda la plataforma. Se convirtió en el punto de partida para escalar los distintos features y soluciones sin problemas de inconsistencia funcional ni visual.'
        },
        // Tokens del design system (Figma "PMNG", página Components_Designer)
        tokens: {
          family: 'Inter',
          colors: [
            { title: { en: 'Semantic · Content', es: 'Semánticos · Contenido' }, items: [['Color-Content-Primary', '#334155'], ['Color-Content-Secondary', '#64748B'], ['Color-Content-Tertiary', '#94A3B8'], ['Color-Content-Dark', '#0F172A'], ['Color-Content-White', '#FFFFFF'], ['Color-Content-Brand', '#1D2E92'], ['Color-Content-Sky', '#0094DD'], ['Color-Content-Error', '#F43F5E'], ['Color-Content-Alert', '#F59E0B'], ['Color-Content-Success', '#10B981']] },
            { title: { en: 'Semantic · Background', es: 'Semánticos · Fondos' }, items: [['Color-Background-Brand-Main', '#1D2E92'], ['Color-Background-Brand-Dark', '#1A2879'], ['Color-Background-Brand-Light', '#182BB5'], ['Color-Background-Primary-Main', '#F1F5F9'], ['Color-Background-Primary-Light', '#F8FAFC'], ['Color-Background-Primary-Dark', '#E2E8F0'], ['Color-Background-White', '#FFFFFF'], ['Color-Background-Sky-Main', '#E0F2FE'], ['Color-Background-Sky-Secondary', '#B9E7FE'], ['Color-Background-Error', '#E11D3F'], ['Color-Background-Alert', '#F59E0B'], ['Color-Background-Success', '#059666'], ['Color-Background-Disabled-Primary', '#A7B7EB']] },
            { title: { en: 'Semantic · Outline', es: 'Semánticos · Bordes' }, items: [['Color-Outline-Primary', '#CBD5E1'], ['Color-Outline-Secondary', '#E2E8F0'], ['Color-Outline-Hover', '#94A3B8'], ['Color-Outline-Focus', '#0094DD'], ['Color-Outline-Error', '#F43F5E'], ['Color-Outline-Sky', '#36C0FA']] },
            { title: { en: 'Semantic · Status', es: 'Semánticos · Estados' }, items: [['Color-Content-Green-Primary', '#10B981'], ['Color-Content-Green-Secondary', '#D1FAEC'], ['Color-Content-Blue-Primary', '#0094DD'], ['Color-Content-Blue-Secondary', '#E0F2FE'], ['Color-Content-Yellow-Primary', '#F59E0B'], ['Color-Content-Yellow-Secondary', '#FEEAC7'], ['Color-Content-Gray-Primary', '#94A3B8'], ['Color-Content-Gray-Secondary', '#F1F5F9']] },
          ],
          type: [['Headline/24 bold', 24, 'auto', 600], ['Headline/24', 24, 'auto', 400], ['Headline/18 bold', 18, 'auto', 600], ['Headline/18', 18, 'auto', 400], ['Headline/16 bold', 16, 'auto', 600], ['Headline/16', 16, 'auto', 400], ['Headline/14 bold', 14, 'auto', 600], ['Headline/14', 14, 20, 400], ['Text/14', 14, 21, 400], ['Text/12 bold', 12, 'auto', 600], ['Text/12', 12, 'auto', 400], ['Text/10 bold', 10, 'auto', 600]],
          sizes: [
            { title: { en: 'Font size', es: 'Tamaño de fuente' }, items: ['Font-size/H1 · 24', 'Font-size/H2 · 20', 'Font-size/H3 · 16', 'Font-size/Body 1 · 14', 'Font-size/Body 2 · 12', 'Font-size/Button · 14'] },
            { title: { en: 'Line height and weight', es: 'Interlineado y peso' }, items: ['Line-height/0 · 28', 'Line-height/1 · 24', 'Line-height/2 · 20', 'Line-height/3 · 16', 'Font-weight/regular · 400', 'Font-weight/semibold · 600'] },
            { title: { en: 'Spacing', es: 'Espaciado' }, items: ['Spacing/0 · 0', 'Spacing/2 · 2', 'Spacing/4 · 4', 'Spacing/6 · 6', 'Spacing/8 · 8', 'Spacing/10 · 10', 'Spacing/12 · 12', 'Spacing/14 · 14', 'Spacing/16 · 16', 'Spacing/18 · 18', 'Spacing/20 · 20'] },
            { title: { en: 'Padding', es: 'Padding' }, items: ['Padding/5 · 5', 'Padding/10 · 10', 'Padding/20 · 20', 'Padding/30 · 30', 'Padding/40 · 40', 'Padding/50 · 50', 'Padding/60 · 60'] },
            { title: { en: 'Radius', es: 'Radio' }, items: ['Radius/0 · 0', 'Radius/2 · 2', 'Radius/4 · 4', 'Radius/6 · 6', 'Radius/8 · 8', 'Radius/10 · 10', 'Radius-button · 4'] },
            { title: { en: 'Button size', es: 'Tamaño de botón' }, items: ['Buttonsize-L · 40', 'Buttonsize-M · 34', 'Buttonsize-S · 30', 'Buttonsize-Xs · 24'] }
          ]
        },
        // Componentes: "files" = [archivo, ancho en px]
        componentDocs: [
          { title: { en: 'Actions', es: 'Acciones' }, items: [
            { demo: 'botones', name: { en: 'Buttons', es: 'Botones' } },
            { demo: 'toggles', name: { en: 'Toggles', es: 'Toggles' } }
          ] },
          { title: { en: 'Forms and filters', es: 'Formularios y filtros' }, items: [
            { demo: 'campos', name: { en: 'Fields', es: 'Campos' } },
            { demo: 'checkbox', name: { en: 'Checkbox and radio button', es: 'Checkbox y radio button' } },
            { demo: 'filtros', name: { en: 'Filters', es: 'Filtros' } },
            { demo: 'chips', name: { en: 'Chips and tooltip', es: 'Chips y tooltip' } }
          ] },
          { title: { en: 'Navigation', es: 'Navegación' }, items: [
            { demo: 'tabs', name: { en: 'Tabs', es: 'Tabs' } },
            { demo: 'breadcrumbs', name: { en: 'Breadcrumbs', es: 'Breadcrumbs' } }
          ] },
          { title: { en: 'Cards', es: 'Tarjetas' }, items: [
            { files: [['03-comp-tarjetas-asset.png', 877]], name: { en: 'Asset cards', es: 'Tarjetas de assets' } },
            { files: [['03-comp-tarjetas-proyecto.png', 561]], name: { en: 'Project cards', es: 'Tarjetas de proyecto' } },
            { files: [['03-comp-tarjetas-carga.png', 749]], name: { en: 'Upload asset cards', es: 'Tarjetas de carga de assets' } }
          ] },
          { title: { en: 'Feedback and status', es: 'Feedback y estados' }, items: [
            { demo: 'toasts', name: { en: 'Toasts', es: 'Toasts' } },
            { demo: 'estados', name: { en: 'Status', es: 'Estados' } },
            { demo: 'spinner', name: { en: 'Spinner', es: 'Spinner' } }
          ] },
          { title: { en: 'Identity', es: 'Identidad' }, items: [
            { demo: 'avatares', name: { en: 'Avatars', es: 'Avatares' } }
          ] }
        ]
      },
      audit: {
        text: {
          en: 'This was not a product built from scratch, so there was no initial requirements phase. The work started with my own audit of the application and of the key sections the company wanted to release quickly, together with the improvements they had already identified.',
          es: 'No se trataba de un producto creado desde cero, por lo que no hubo una fase inicial de requerimientos. El trabajo comenzó con mi propia auditoría de la aplicación y de las secciones clave que la empresa quería publicar pronto, junto con las mejoras que ya tenían identificadas.'
        },
        sections: [
          {
            title: { en: 'Interface and consistency', es: 'Interfaz y consistencia' },
            items: {
              en: ['Usability patterns that were not respected', 'Visual inconsistencies', 'Inconsistent behaviour across the interface', 'Components that were not aligned with each other'],
              es: ['Patrones de usabilidad que no se respetaban', 'Inconsistencias visuales', 'Inconsistencias de uso en la interfaz', 'Componentes sin alineación entre sí']
            }
          },
          {
            title: { en: 'Asset search', es: 'Búsqueda de assets' },
            items: {
              en: ['It was very hard to find assets because the search criteria were so limited'],
              es: ['Mucha dificultad para encontrar assets, debido a unos criterios de búsqueda muy limitados']
            }
          },
          {
            title: { en: 'Users and roles', es: 'Usuarios y roles' },
            items: {
              en: ['The system was confusing, and creating and configuring users and roles was difficult', 'As a result, permissions were granted that should not have been', 'Other users ended up with limited permissions, with no clear traceability of why'],
              es: ['El sistema generaba confusión y era difícil crear y configurar usuarios y roles', 'Como consecuencia, se asignaban permisos que no correspondían', 'O un usuario quedaba con permisos limitados, sin una trazabilidad clara del motivo']
            }
          },
          {
            title: { en: 'Projects', es: 'Proyectos' },
            items: {
              en: ['Projects were displayed with more information than necessary and no visual hierarchy', 'Technical constraint: the project management interface inside each project was an integration, so there was little room to modify it'],
              es: ['Los proyectos se mostraban con más información de la necesaria y sin ninguna jerarquía visual', 'Limitación técnica: la interfaz de project management de cada proyecto era una integración, por lo que no se podía modificar mucho']
            }
          },
          {
            title: { en: 'Account settings and preferences', es: 'Ajustes y preferencias de la cuenta' },
            items: {
              en: ['The option to save changes was hard to find, so progress was lost very easily'],
              es: ['No se encontraba la opción para guardar los cambios y el progreso se perdía muy fácilmente']
            }
          },
          {
            title: { en: 'How priorities were set', es: 'Cómo se definieron las prioridades' },
            items: {
              en: ['These findings were the starting point for what needed a priority release', 'Key sections that needed a quick release', 'Improvements the company had already identified and wanted to solve'],
              es: ['Estos hallazgos fueron el punto de partida de lo que necesitaba un release prioritario', 'Secciones clave que necesitaban publicarse pronto', 'Mejoras que la empresa ya tenía identificadas y quería resolver']
            }
          }
        ]
      },
      // Resumen: bloques de contexto (se muestran antes de "Mi rol", que
      // sale del texto de la tarjeta en ux-ui.html). Fuente: doqmind.com/about-us
      resumen: {
        sections: [
          {
            title: { en: 'The company', es: 'La compañía' },
            text: {
              en: 'DOQMIND is a software company based in Kortrijk, Belgium, founded by packaging experts who have worked at every step of the packaging development process. Its leadership team brings over 40 years of combined experience in packaging technology, and for more than 10 years it has provided artwork management solutions to some of the world\'s best-known brands. It was born from a simple observation: packaging artwork technology was stuck in the past, and outdated tools were frustrating users, so they set out to reimagine it.',
              es: 'DOQMIND es una empresa de software con sede en Kortrijk, Bélgica, fundada por expertos en packaging que han trabajado en cada paso del desarrollo de empaques. Su equipo directivo suma más de 40 años de experiencia en tecnología de packaging, y desde hace más de 10 años ofrece soluciones de gestión de artwork a algunas de las marcas más conocidas del mundo. Nació de una observación simple: la tecnología de artwork de empaques estaba anclada en el pasado y las herramientas obsoletas frustraban a los usuarios, así que decidieron reimaginarla.'
            }
          },
          {
            title: { en: 'What it does', es: 'Qué hace' },
            text: {
              en: 'It helps brands manage their entire packaging artwork process, saving time in packaging development and avoiding costly errors and recalls. It is built around the real problems of these teams: distributed teams, compliance risks, limited resources and no time to learn new systems.',
              es: 'Ayuda a las marcas a gestionar todo su proceso de artwork de empaques, ahorrando tiempo en el desarrollo y evitando errores costosos y retiradas de producto. Está pensado para los problemas reales de estos equipos: equipos distribuidos, riesgos de cumplimiento normativo, recursos limitados y poco tiempo para aprender sistemas nuevos.'
            }
          },
          {
            title: { en: 'The product', es: 'El producto' },
            text: {
              en: 'A modern, intuitive, cloud-based platform that centralizes artwork work and makes collaboration between teams seamless. It covers the process end to end through four areas: workflow management, asset management, online proofing and business intelligence.',
              es: 'Una plataforma en la nube, moderna e intuitiva, que centraliza el trabajo de artwork y facilita la colaboración entre equipos. Cubre el proceso de principio a fin con cuatro áreas: gestión de flujos de trabajo, gestión de activos, revisión online (proofing) e inteligencia de negocio.'
            }
          }
        ]
      }
    },
    images: [
      { file: '01-projects.png',                caption: 'Projects grid view' },
      { file: '02-projects-list-view.png',      caption: 'Projects list view' },
      { file: '04-tasks.png',                   caption: 'Tasks' },
      { file: '05-assets-module.png',           caption: 'Assets module' },
      { file: '06-assets-module-list-view.png', caption: 'Assets module list view' },
      { file: '07.jpg',                         caption: 'Process overview with execution tree' },
      { file: '08.jpg',                         caption: 'Process flow diagram' },
      { file: '09.jpg',                         caption: 'Project timeline and critical path' },
    ]
  },

  'doqmind-viewer': {
    folder: 'assets/projects/doqmind-viewer/',
    stages: {
      // Vista resumida (con poco texto). "etapa" = id del paso que abre la tarjeta.
      summary: {
        "cover": {
          "demo": "viewer",
          "file": "13-fondo-plano.webp",
          "alt": "DOQMIND Viewer, final version",
          "hint": { "en": "Final version. Open the side panel with the arrow and switch between its tabs.", "es": "Versión final. Abre el panel lateral con la flecha y cambia entre sus pestañas." }
        },
        "lead": {
          "en": "A collaborative online proofing tool built into the DOQMIND platform.",
          "es": "Una herramienta colaborativa de revisión en línea integrada en la plataforma DOQMIND."
        },
        "role": {
          "en": "UX/UI design",
          "es": "Diseño UX/UI"
        },
        "problemTitle": {
          "en": "The goal",
          "es": "El objetivo"
        },
        "problem": {
          "en": "Let teams open and review the files stored in the asset library without leaving the platform.",
          "es": "Que los equipos abran y revisen en línea los archivos de la librería de assets sin salir de la plataforma."
        },
        "compare": {
          "title": {
            "en": "From wireframe to release",
            "es": "Del wireframe al release"
          },
          "labels": [
            {
              "en": "Wireframe",
              "es": "Wireframe"
            },
            {
              "en": "Release",
              "es": "Release"
            }
          ],
          "before": {
            "file": "04-wireframe-layers.png",
            "alt": "Wireframe of the layers panel"
          },
          "after": {
            "file": "06-release-layers.webp",
            "alt": "First release of the layers panel"
          }
        },
        "cardsTitle": {
          "en": "Features added after the first release",
          "es": "Features sumadas después del primer release"
        },
        "cards": [
          {
            "etapa": "slider-blinking",
            "file": "07-slider-a.webp",
            "title": {
              "en": "Slider and Blinking views",
              "es": "Vistas Slider y Blinking"
            },
            "text": {
              "en": "New ways to compare, shown in any order",
              "es": "Nuevas formas de comparar, en el orden que se quiera"
            }
          },
          {
            "etapa": "barcode-reader",
            "file": "08-barcodes-lista.png",
            "title": {
              "en": "Barcode reader",
              "es": "Lector de barcodes"
            },
            "text": {
              "en": "Every detected barcode in one list",
              "es": "Todos los códigos detectados en una lista"
            }
          },
          {
            "etapa": "checklist",
            "file": "09-checklist-resultados.webp",
            "title": {
              "en": "Checklist",
              "es": "Checklist"
            },
            "text": {
              "en": "Reviewers fill in or check it in the viewer",
              "es": "Los revisores lo llenan o verifican en el viewer"
            }
          },
          {
            "etapa": "import-files",
            "file": "10-importar-sesion.webp",
            "title": {
              "en": "Importing files",
              "es": "Importar archivos"
            },
            "text": {
              "en": "Compare two different files in one session",
              "es": "Comparar dos archivos distintos en una sesión"
            }
          },
          {
            "etapa": "nested-annotations",
            "file": "11-anotaciones-hilo.webp",
            "title": {
              "en": "Nested annotations",
              "es": "Anotaciones anidadas"
            },
            "text": {
              "en": "Replies can be answered too",
              "es": "Las respuestas también se pueden responder"
            }
          },
          {
            "etapa": "drawing-annotations",
            "file": "12-dibujo-formas.webp",
            "title": {
              "en": "Drawing annotations",
              "es": "Anotaciones con dibujo"
            },
            "text": {
              "en": "Comment on areas, not only points",
              "es": "Comentar áreas, no solo puntos"
            }
          }
        ],
        "also": [
          {
            "etapa": "remove-dots-pattern",
            "title": {
              "en": "Remove dots pattern",
              "es": "Quitar el patrón de puntos"
            }
          },
          {
            "etapa": "ai-3d-generator",
            "title": {
              "en": "AI 3D generator (idea)",
              "es": "Generador 3D con IA (idea)"
            }
          }
        ],
        "takeaways": {
          "en": [
            "A viewer designed from zero, with its tools grouped by purpose",
            "A dark UI kit that keeps the attention on the document",
            "A structure that kept taking new features after the first release"
          ],
          "es": [
            "Un viewer diseñado desde cero, con las herramientas agrupadas por propósito",
            "Un UI kit oscuro que mantiene la atención en el documento",
            "Una estructura que siguió recibiendo features después del primer release"
          ]
        }
      },
      // Etapa "Recopilación de requerimientos": texto + bloques (sections).
      // Cada bloque lleva un título y una lista (en = arreglo en inglés,
      // es = arreglo en español, mismo orden y misma cantidad).
      requirements: {
        text: {
          en: 'These were the initial requirements for the viewer, gathered as the capabilities a reviewer needs when working on a document inside the platform. They are grouped here by purpose.',
          es: 'Estos fueron los requerimientos iniciales del viewer, recopilados como las capacidades que necesita quien revisa un documento dentro de la plataforma. Aquí se agrupan según su propósito.'
        },
        sections: [
          {
            title: { en: 'Document and versions', es: 'Documento y versiones' },
            items: {
              en: ['Display the loaded document along with its available versions', 'Allow the document to be downloaded', 'Compare different versions of the file'],
              es: ['Visualizar el documento cargado junto con sus versiones disponibles', 'Permitir la descarga del documento', 'Comparar distintas versiones del archivo']
            }
          },
          {
            title: { en: 'View and navigation', es: 'Vista y navegación' },
            items: {
              en: ['Pan across the open document', 'Zoom in and out', 'Adjust the view to fit the page or the width', 'Rotate the document in both directions', 'Navigate between the pages of the file'],
              es: ['Desplazarse (pan) por el documento abierto', 'Acercar y alejar la vista (zoom in y zoom out)', 'Ajustar la vista a la página (fit to page) o al ancho (fit to width)', 'Rotar el documento en ambos sentidos', 'Navegar entre las páginas del archivo']
            }
          },
          {
            title: { en: 'Inspection', es: 'Inspección' },
            items: {
              en: ['Identify the color of any individual pixel', 'Measure the distance between two points on the file', 'Read the data contained in barcodes', 'Inspect the layers of the file', 'Inspect the separations, that is, the individual colors that make up the file'],
              es: ['Identificar el color de un píxel específico', 'Medir la distancia entre dos puntos del archivo', 'Consultar la información de los códigos de barras (barcodes)', 'Inspeccionar las capas del archivo', 'Inspeccionar las separations, es decir, los colores individuales que componen el archivo']
            }
          },
          {
            title: { en: 'Collaboration', es: 'Colaboración' },
            items: {
              en: ['Create annotations on the document', 'Review the annotations left by other users', 'Reply to the comments of other users'],
              es: ['Crear anotaciones sobre el documento', 'Consultar las anotaciones de otros usuarios', 'Responder a los comentarios de otros usuarios']
            }
          }
        ]
      },
      // Etapa "Arquitectura de la información": texto + diagrama (figures).
      // "figures" muestra la imagen a todo el ancho, sin galería.
      ia: {
        text: {
          en: 'The viewer\'s interface is organized into four zones that follow the way a reviewer works: a header bar that gives context about the open document and its version; a toolbar that groups the tools by purpose (interact, inspect, view, navigate, overlays, and compare); a side panel to navigate and review the document\'s data (pages, layers, separations and annotations); and the canvas, where the file is displayed and worked on. This structure allows new tools to be added to the right group without disturbing the rest of the layout.',
          es: 'La interfaz del viewer se organiza en cuatro zonas que siguen la forma de trabajar de quien revisa: una barra superior que da contexto sobre el documento abierto y su versión; una barra de herramientas que agrupa las herramientas por propósito (interactuar, inspeccionar, vista, navegar, superposiciones y comparar); un panel lateral para navegar y revisar los datos del documento (páginas, capas, separaciones y anotaciones); y el canvas, donde se muestra el archivo y se trabaja sobre él. Esta estructura permite sumar nuevas herramientas al grupo que corresponde sin alterar el resto del layout.'
        },
        figures: [
          { file: 'arquitectura-informacion.svg', caption: { en: 'Information architecture of the viewer layout', es: 'Arquitectura de la información del layout del viewer' } }
        ]
      },
      // Resumen: contexto de la compañía (doqmind.com/about-us) y del módulo
      // (doqmind.com/online-proofing). Mi rol sale del texto de la tarjeta.
      resumen: {
        sections: [
          {
            title: { en: 'The company', es: 'La compañía' },
            text: {
              en: 'DOQMIND is a software company based in Kortrijk, Belgium, founded by packaging experts who have worked at every step of the packaging development process. Its leadership team brings over 40 years of combined experience in packaging technology, and for more than 10 years it has provided artwork management solutions to some of the world\'s best-known brands. It was born from a simple observation: packaging artwork technology was stuck in the past, and outdated tools were frustrating users, so they set out to reimagine it.',
              es: 'DOQMIND es una empresa de software con sede en Kortrijk, Bélgica, fundada por expertos en packaging que han trabajado en cada paso del desarrollo de empaques. Su equipo directivo suma más de 40 años de experiencia en tecnología de packaging, y desde hace más de 10 años ofrece soluciones de gestión de artwork a algunas de las marcas más conocidas del mundo. Nació de una observación simple: la tecnología de artwork de empaques estaba anclada en el pasado y las herramientas obsoletas frustraban a los usuarios, así que decidieron reimaginarla.'
            }
          },
          {
            title: { en: 'What it does', es: 'Qué hace' },
            text: {
              en: 'It helps brands manage their entire packaging artwork process, saving time in packaging development and avoiding costly errors and recalls. It is built around the real problems of these teams: distributed teams, compliance risks, limited resources and no time to learn new systems.',
              es: 'Ayuda a las marcas a gestionar todo su proceso de artwork de empaques, ahorrando tiempo en el desarrollo y evitando errores costosos y retiradas de producto. Está pensado para los problemas reales de estos equipos: equipos distribuidos, riesgos de cumplimiento normativo, recursos limitados y poco tiempo para aprender sistemas nuevos.'
            }
          },
          {
            title: { en: 'The product', es: 'El producto' },
            text: {
              en: 'A collaborative viewer built into the DOQMIND platform as its online proofing tool. It lets teams open and review online the files stored in the asset library, without leaving the platform. It brings together tools that help catch and correct errors in time, such as automatic error detection, compare versions side by side with full visibility of what changed, and communicate internally through annotations and comments on the document being viewed.',
              es: 'Un viewer colaborativo integrado en la plataforma de DOQMIND como su herramienta de revisión online (online proofing). Permite ver online los archivos alojados en la librería de assets, sin salir de la plataforma, y reúne herramientas que facilitan detectar y corregir errores a tiempo, como la detección automática de errores, comparar versiones lado a lado con visibilidad de lo que cambió, y comunicarse internamente mediante anotaciones y observaciones sobre el documento visualizado.'
            }
          }
        ]
      },
      // Etapa "Wireframes" (nombre propio de este proyecto; ver title)
      wireframes: {
        title: { en: 'Wireframes', es: 'Wireframes' },
        text: {
          en: 'The first wireframes set out to define a layout where all the required tools could coexist, with a clear place for each tool and each section. The side panel was explored first, with one tab for each type of information: Pages, Layers (with a visibility toggle for each layer), Separations (process and spot colors) and Annotations (comments grouped by date, with threaded replies). The layout was also explored with the side panel collapsed, to give the document more room, and in compare mode, which shows two versions of the file side by side. Once this structure was in place, the tools were incorporated directly, following the rules of the design system created for the product.',
          es: 'Los primeros wireframes buscaban definir un layout donde convivieran todas las herramientas requeridas, con un lugar claro para cada herramienta y cada sección. Primero se exploró el panel lateral, con una pestaña por cada tipo de información: Pages, Layers (con un control de visibilidad por capa), Separations (colores de proceso y colores spot) y Annotations (comentarios agrupados por fecha, con respuestas en hilo). También se exploró el layout con el panel lateral colapsado, para dar más espacio al documento, y en modo comparación, que muestra dos versiones del archivo lado a lado. Una vez definida esta estructura, las herramientas se fueron incorporando directamente, siguiendo las reglas del design system creado para el producto.'
        },
        images: [
          { file: '04-boceto-sidebar-abierto.png',    caption: 'Side panel open on the Pages tab' },
          { file: '04-wireframe-layers.png',          caption: 'Layers tab: visibility toggle for each layer' },
          { file: '04-wireframe-separations.png',     caption: 'Separations tab: process and spot colors' },
          { file: '04-wireframe-annotations.png',     caption: 'Annotations tab: comments with threaded replies' },
          { file: '04-boceto-sidebar-colapsado.png',  caption: 'Side panel collapsed' },
          { file: '04-boceto-modo-compare.png',       caption: 'Compare mode: two versions side by side' }
        ]
      },
      // Etapa "Diseño UI y sistema": tokens tomados del UI kit en Figma
      // (variables del archivo DOQMIND_Viewer 1.0): color y tipografía.
      // Etapa "Primer release" (la etapa final con otro nombre y capturas propias).
      final: {
        title: { en: 'First release', es: 'Primer release' },
        text: {
          en: 'The first release took the structure defined in the wireframes to the final interface, applying the design system of the viewer: a dark theme that keeps the attention on the document, a toolbar organized by purpose and a side panel with its four tabs (Pages, Layers, Separations and Annotations). It also includes the collapsed panel view and the compare mode, with two versions of the file side by side.',
          es: 'El primer release llevó la estructura definida en los wireframes a la interfaz final, aplicando el design system del viewer: un tema oscuro que mantiene la atención en el documento, una barra de herramientas organizada por propósito y un panel lateral con sus cuatro pestañas (Pages, Layers, Separations y Annotations). También incluye la vista con el panel colapsado y el modo comparación, con dos versiones del archivo lado a lado.'
        },
        images: [
          { file: '06-release-pages.webp', caption: 'Side panel open on the Pages tab' },
          { file: '06-release-layers.webp', caption: 'Layers tab' },
          { file: '06-release-separations.webp?v=2', caption: 'Separations tab: process and spot colors' },
          { file: '06-release-annotations.webp', caption: 'Annotations tab, with comment pins on the document' },
          { file: '06-release-panel-colapsado.webp', caption: 'Side panel collapsed' },
          { file: '06-release-modo-compare.webp', caption: 'Compare mode: two versions side by side' }
        ]
      },
      ui: {
        text: {
          en: 'The viewer has its own UI kit, designed for a dark interface that keeps the attention on the document. Color and typography are defined as variables, and every component and its states are built on them, so each new tool fits into the interface with the same visual and spatial rules.',
          es: 'El viewer cuenta con su propio UI kit, pensado para una interfaz oscura que mantiene la atención en el documento. El color y la tipografía están definidos como variables, y cada componente y sus estados se construyen sobre ellas, de modo que cada herramienta nueva entra a la interfaz con las mismas reglas visuales y espaciales.'
        },
        tokens: {
          colors: [
            { title: { en: 'Brand', es: 'Marca' }, items: [['Brand Main', '#0094DD'], ['Brand Light', '#0CA8EB'], ['Brand Dark', '#016BA3']] },
            { title: { en: 'Background', es: 'Fondos' }, items: [['Primary Main', '#272727'], ['Primary Light', '#3D3D3D'], ['Primary Dark / Hover', '#1B1B1B'], ['Secondary Main', '#5D5D5D'], ['Secondary Light', '#6D6D6D']] },
            { title: { en: 'Content', es: 'Contenido' }, items: [['Primary', '#F6F6F6'], ['Secondary', '#B0B0B0'], ['Tertiary', '#6D6D6D'], ['Dark', '#3D3D3D']] },
            { title: { en: 'Outline', es: 'Bordes' }, items: [['Primary', '#5D5D5D'], ['Hover', '#B0B0B0']] },
            { title: { en: 'States', es: 'Estados' }, items: [['Background Success', '#059666'], ['Background Error', '#E11D3F'], ['Content Success', '#10B981'], ['Content Error', '#F43F5E'], ['Content Brand', '#0CA8EB']] }
          ],
          // [nombre, tamaño, interlineado, peso]
          type: [['Heading/H1-Semibold', 24, 32, 600], ['Heading/H2-Semibold', 20, 28, 600], ['Heading/H3-Semibold', 16, 24, 600], ['Body/1-Semibold', 14, 20, 600], ['Body/1-Regular', 14, 20, 400], ['Body/2-Regular', 12, 16, 400], ['Label/Button', 14, 16, 400]],
          // Escalas de radio, padding y espaciado del sistema
          sizes: [
            { title: { en: 'Radius', es: 'Radio' }, items: ['Radius/0 · 0', 'Radius/4 · 4', 'Radius/8 · 8', 'Radius/99 · 99'] },
            { title: { en: 'Padding', es: 'Padding' }, items: ['Padding/4 · 4', 'Padding/8 · 8', 'Padding/12 · 12'] },
            { title: { en: 'Spacing', es: 'Espaciado' }, items: ['Spacing/4 · 4', 'Spacing/8 · 8', 'Spacing/12 · 12', 'Spacing/16 · 16', 'Spacing/24 · 24'] }
          ]
        },
        figures: [
          { file: '05-ui-componentes.png?v=2', width: 1081,
            title: { en: 'Components', es: 'Componentes' },
            caption: { en: 'Tools, tabs, text inputs, buttons and avatars with their states', es: 'Herramientas, tabs, campos de texto, botones y avatares con sus estados' } }
        ]
      },
      // Features nuevas: cada una es un paso de la línea de tiempo
      features: [
        {
          id: 'slider-blinking',
          title: { en: 'Slider View and Blinking View', es: 'Slider View y Blinking View' },
          text: {
            en: 'The viewer originally offered three views: A, B and delta. The addition of two new ones, Slider View and Blinking View, made it necessary to redesign how the view panels were displayed and to let the user reorder them.',
            es: 'El viewer ofrecía inicialmente tres vistas: A, B y delta. La incorporación de dos nuevas, Slider View y Blinking View, hizo necesario rediseñar la forma de mostrar los paneles de vista y permitir que el usuario pudiera reordenarlos.'
          },
          challenge: {
            en: 'Allow the user to easily turn any available view on or off.',
            es: 'Lograr que el usuario pudiera encender o apagar de forma sencilla cualquiera de las vistas disponibles.'
          },
          requirements: {
            en: ['Add Slider View and Blinking View alongside the A, B and delta views', 'Redesign the way the view panels are displayed', 'Turn any view on or off with ease', 'Reorder the view panels'],
            es: ['Sumar Slider View y Blinking View a las vistas A, B y delta', 'Rediseñar la forma de mostrar los paneles de vista', 'Encender o apagar cualquier vista con facilidad', 'Reordenar los paneles de vista']
          },
          solution: {
            en: 'Three slots that can be switched on or off and reordered among themselves. Each slot can hold any of the five available views: A, B, delta, slider or blinking.',
            es: 'Tres slots que se pueden encender o apagar y reordenar entre sí. En cada uno se puede ubicar cualquiera de las cinco vistas disponibles: A, B, delta, slider o blinking.'
          },
          images: [
            { file: '07-delta-blinking.webp?v=4', caption: 'Delta View and Blinking View side by side' },
            { file: '07-delta-b.webp?v=4', caption: 'Delta View next to version B' },
            { file: '07-slider-a.webp?v=4', caption: 'Slider View next to version A' }
          ]
        },
        {
          id: 'barcode-reader',
          title: { en: 'Barcode reader update', es: 'Cambio en el Barcode reader' },
          text: {
            en: 'Barcode detection was going to become automatic, so the user needed a way to see all the detected barcodes listed in one place.',
            es: 'La detección de barcodes pasaría a ser automática, por lo que el usuario necesitaba una forma de ver listados en un solo lugar todos los códigos detectados.'
          },
          challenge: {
            en: 'The listing called for a new section in the sidebar, which was already becoming saturated with the way its sections were originally arranged.',
            es: 'El listado pedía una nueva sección en el sidebar, que ya se estaba saturando de elementos con la forma en que se habían planteado inicialmente sus secciones.'
          },
          requirements: {
            en: ['Detect barcodes automatically', 'List all the barcodes of the document', 'Add a dedicated sidebar section for barcodes', 'Rethink how the sidebar sections are organized'],
            es: ['Detectar los barcodes de forma automática', 'Listar todos los barcodes del documento', 'Sumar una sección del sidebar dedicada a los barcodes', 'Replantear la forma de organizar las secciones del sidebar']
          },
          solution: {
            en: 'A new Barcodes section in the sidebar, with the sections now arranged vertically and identified by icons instead of horizontal tabs. This also freed up vertical space for the content of each section. The barcode reading tool was also removed from the top bar.',
            es: 'Una nueva sección de Barcodes en el sidebar, con las secciones ahora organizadas de forma vertical e identificadas con iconos en lugar de pestañas horizontales. Esto además liberó espacio vertical para el contenido de cada sección. También se retiró del top bar la función de lectura de barcodes.'
          },
          images: [
            { file: '08-barcodes-lista.png?v=5', caption: 'Barcodes section in the sidebar, with all detected codes listed' },
            { file: '08-barcodes-hover.png?v=3', caption: 'Hovering a barcode shows its value on the document' },
            { file: '08-barcodes-detalle.png?v=5', caption: 'Barcode detail, linked to the highlighted code on the document' }
          ]
        },
        {
          id: 'checklist',
          title: { en: 'Checklist', es: 'Checklist' },
          // Tercera vista del toggle: { file, caption } de cada componente nuevo
          components: [],
          demo: 'multitoggle',   // componente interactivo dibujado en la vista
          componentsText: {
            en: 'The existing buttons could not cover this need, so a new component was added to the design system: a three-option multi-toggle (correct, incorrect and not applicable) to answer each item of the checklist.',
            es: 'Los botones existentes no permitían suplir la necesidad, por lo que se sumó un componente nuevo al design system: un multi-toggle de tres opciones (bien, mal y no aplica) para responder cada punto del checklist.'
          },
          text: {
            en: 'A checklist created in the main platform had to be brought into the viewer, so that, depending on how the task was assigned, different reviewers could fill it in or check the results.',
            es: 'Se necesitaba traer al viewer una lista de chequeo creada en la plataforma principal, para que, según la asignación de la tarea, distintos reviewers pudieran diligenciarla o consultar sus resultados.'
          },
          challenge: {
            en: 'Serve two different needs with the same checklist: answering it, for whoever was assigned to it, and reviewing the answers of the people involved in the task.',
            es: 'Atender con un mismo checklist dos necesidades distintas: responderlo, para quien lo tenía asignado, y revisar las respuestas de los actores involucrados en la tarea.'
          },
          requirements: {
            en: ['Bring into the viewer the checklist created in the main platform', 'Allow different reviewers to fill it in, according to the task assignment', 'Mark each item as correct, incorrect or not applicable', 'Review the results of the people involved in the task'],
            es: ['Traer al viewer el checklist creado en la plataforma principal', 'Permitir que distintos reviewers lo diligencien según la asignación de la tarea', 'Marcar cada punto como bien, mal o no aplica', 'Revisar los resultados de los actores de la tarea']
          },
          solution: {
            en: 'A new Checklist section in the sidebar with two modes. Whoever has to complete it sees it in edit mode and records their answers; a reviewer can then see the answers of all the people involved.',
            es: 'Una nueva sección Checklist en el sidebar con dos modos. Quien debe diligenciarlo lo ve en modo edición y graba sus respuestas; después, un reviewer puede ver las respuestas de todos los actores involucrados.'
          },
          images: [
            { file: '09-checklist-respuestas.webp?v=3', caption: 'Edit mode: each item marked as correct, incorrect or not applicable' },
            { file: '09-checklist-seleccion.webp?v=3', caption: 'Review mode: choose the checklist and the actor' },
            { file: '09-checklist-resultados.webp?v=3', caption: 'Review mode: answers of the selected actor, with comments' },
            { file: '09-checklist-filtro.webp?v=3', caption: 'Filter the items by result' }
          ]
        },
        {
          id: 'import-files',
          title: { en: 'Importing files from the viewer', es: 'Importar archivos desde el viewer' },
          text: {
            en: 'Until this point, only versions of the same file could be compared. A new file could not be brought into an open session, so comparing two different files was only possible by selecting both of them beforehand in the main platform.',
            es: 'Hasta este punto solo se podían comparar versiones de un mismo archivo. No era posible traer un archivo nuevo a una sesión ya abierta, así que comparar dos archivos distintos solo se podía hacer seleccionando ambos desde el inicio en la plataforma principal.'
          },
          challenge: {
            en: 'Connect the viewer with the main platform so a new document could be brought into an open session and compared, without leaving it.',
            es: 'Conectar el viewer con la plataforma principal para traer un documento nuevo a una sesión abierta y compararlo, sin salir de ella.'
          },
          requirements: {
            en: ['Import files into an already open session', 'Browse the asset library of the main platform from the viewer', 'Choose which slot, A or B, receives the selected document', 'Compare the imported file with the one already loaded'],
            es: ['Importar archivos a una sesión ya abierta', 'Explorar la librería de assets de la plataforma principal desde el viewer', 'Elegir en qué slot, A o B, queda el documento seleccionado', 'Comparar el archivo importado con el que ya estaba cargado']
          },
          solution: {
            en: 'A new Change File button in the Compare panel. It connects the viewer with the main platform to browse the asset library and select a document for slot A or slot B.',
            es: 'Un nuevo botón Change File en el panel de Compare. Conecta el viewer con la plataforma principal para explorar la librería de assets y seleccionar un documento para el slot A o el slot B.'
          },
          images: [
            { file: '10-importar-sesion.webp', caption: 'Open session with a single file loaded' },
            { file: '10-importar-panel.png', caption: 'Compare panel with the Change File button for each slot' },
            { file: '10-importar-libreria.png', caption: 'Asset library of the main platform, opened from the viewer' },
            { file: '10-importar-seleccionado.png?v=3', caption: 'New file placed in slot B, ready to compare' },
            { file: '10-importar-comparacion.webp?v=2', caption: 'Two different files compared in slots A and B' }
          ]
        },
        {
          id: 'nested-annotations',
          title: { en: 'Nested annotations', es: 'Anotaciones anidadas' },
          text: {
            en: 'In the initial scope, users could only reply to the main comment; replies themselves could not be answered.',
            es: 'En el alcance inicial solo se podía responder al comentario principal; no era posible responder a las respuestas.'
          },
          challenge: {
            en: 'Support replies to replies while keeping it clear which message each answer is addressed to.',
            es: 'Permitir respuestas a las respuestas manteniendo claro a qué mensaje está dirigida cada una.'
          },
          requirements: {
            en: ['Reply to the main comment', 'Reply to any of its replies', 'Choose which message is being answered'],
            es: ['Responder al comentario principal', 'Responder a cualquiera de sus respuestas', 'Elegir qué mensaje se está respondiendo']
          },
          solution: {
            en: 'A nested reply system in which every message in a thread has its own Reply button, so the user can choose exactly what to answer: the main comment or one of its replies.',
            es: 'Un sistema de respuestas anidadas en el que cada mensaje del hilo tiene su propio botón de Reply, de modo que el usuario elige exactamente qué responder: el comentario principal o una de sus respuestas.'
          },
          images: [
            { file: '11-anotaciones-hilo.webp?v=3', caption: 'Threaded annotations with a Reply button on every message' },
            { file: '11-anotaciones-responder.webp?v=2', caption: 'Replying to a reply' },
            { file: '11-anotaciones-nivel.webp?v=2', caption: 'A deeper level of nested replies' }
          ]
        },
        {
          id: 'drawing-annotations',
          title: { en: 'Drawing annotations', es: 'Anotaciones con dibujo' },
          text: {
            en: 'Some users needed to comment on areas of the document rather than on single points, which meant being able to mark an area and place a comment on it, while also keeping drawings usable on their own.',
            es: 'Se identificó que algunos usuarios necesitaban comentar zonas del documento y no solo puntos, para lo cual había que poder marcar un área y ponerle un comentario, sin dejar de permitir dibujos independientes.'
          },
          challenge: {
            en: 'Make drawings and comments work both together and independently, without forcing one to depend on the other.',
            es: 'Lograr que dibujos y comentarios funcionen tanto juntos como por separado, sin que uno dependa obligatoriamente del otro.'
          },
          requirements: {
            en: ['Mark areas of the document with different shapes', 'Edit the parameters of a drawing', 'Keep a drawing on its own, without a comment', 'Add a new annotation to a drawing', 'Anchor an existing annotation to a drawing'],
            es: ['Marcar áreas del documento con diferentes formas', 'Editar los parámetros de un dibujo', 'Mantener un dibujo independiente, sin comentario', 'Asignar una anotación nueva a un dibujo', 'Anclar una anotación existente a un dibujo']
          },
          solution: {
            en: 'A new tool in the toolbar to draw different shapes (circle, rectangle, line, arrow, polygon, polyline, free draw and text callout). Once drawn, a floating panel allows editing its fill and outline color, opacity and line thickness, or deleting it, and the user decides whether it stays on its own, gets a new annotation or is anchored to an existing one.',
            es: 'Una nueva función en la barra de herramientas para dibujar diferentes formas (círculo, rectángulo, línea, flecha, polígono, polilínea, dibujo libre y text callout). Una vez dibujada, un panel flotante permite editar su color de relleno y de contorno, la opacidad y el grosor de línea, o eliminarla, y el usuario decide si queda sola, si lleva una anotación nueva o si se ancla a una existente.'
          },
          images: [
            { file: '12-dibujo-herramienta.webp?v=2', caption: 'Drawing tool active in the toolbar' },
            { file: '12-dibujo-formas.webp?v=2', caption: 'Shape menu: circle, rectangle, line, arrow, polygon, polyline, free draw and text callout' },
            { file: '12-dibujo-panel.webp?v=2', caption: 'Drawn shape with its editing panel and the options to add or anchor an annotation' },
            { file: '12-dibujo-color.webp?v=2', caption: 'Fill and outline color' },
            { file: '12-dibujo-opacidad.webp?v=2', caption: 'Opacity' },
            { file: '12-dibujo-grosor.webp?v=2', caption: 'Line thickness' },
            { file: '12-dibujo-comentario.webp?v=2', caption: 'Adding a comment to the drawing' },
            { file: '12-dibujo-comentario-texto.webp?v=2', caption: 'Comment ready to save' },
            { file: '12-dibujo-anotacion.webp?v=2', caption: 'Annotation linked to the drawing' }
          ]
        },
        {
          id: 'remove-dots-pattern',
          title: { en: 'Remove dots pattern', es: 'Remove dots pattern' },
          text: {
            en: 'A small but relevant fix: it was found that the tightly spaced dot pattern in the platform background caused dizziness in a small group of users.',
            es: 'Un ajuste pequeño pero relevante: se detectó que el patrón de puntos muy juntos del fondo de la plataforma producía mareos a un grupo reducido de usuarios.'
          },
          challenge: {
            en: 'Remove the source of discomfort and keep a comfortable background for reviewing documents.',
            es: 'Eliminar la causa de la molestia y conservar un fondo cómodo para revisar documentos.'
          },
          solution: {
            en: 'The dot pattern was removed, leaving a completely flat, single-color background.',
            es: 'Se retiró el patrón de puntos y se dejó un fondo completamente plano, de un solo color.'
          },
          images: [
            { file: '13-fondo-plano.webp', caption: 'Flat, single-color background' }
          ]
        }
      ],
      // Próximamente: lo que está planeado y aún no se ha construido
      upcoming: [
        {
          id: 'ai-3d-generator',
          title: { en: 'AI 3D generator', es: 'Generador 3D con IA' },
          text: {
            en: 'This idea did not come from a request, but from the opportunity to make something essential easier for users: seeing the packaging design at real scale, with the 2D artwork applied to a 3D object according to the file and the drawing it contains.',
            es: 'Esta idea no nació de una necesidad reportada, sino de la oportunidad de facilitar a los usuarios algo esencial: ver el diseño del empaque a escala real, con el arte en 2D aplicado sobre un objeto 3D de acuerdo con el archivo y el trazado que contiene.'
          },
          sections: [
            {
              title: { en: 'Design solution', es: 'Solución de diseño' },
              text: {
                en: 'A generative AI that takes the 2D artwork, reads its dieline and turns it into a 3D package, so the design can be seen from every angle as it would look.',
                es: 'Una IA generativa capaz de tomar el arte en 2D, leer su trazado y convertir el empaque en un modelo 3D, para ver cómo quedaría el diseño desde todos los ángulos.'
              }
            },
            {
              title: { en: 'Expected experience', es: 'Experiencia esperada' },
              items: {
                en: ['View the package at real scale', 'Manipulate the 3D model and see it from any angle', 'Preview in real time how the design would look once applied'],
                es: ['Ver el empaque a escala real', 'Manipular el modelo 3D y verlo desde cualquier ángulo', 'Previsualizar en tiempo real cómo quedaría el diseño aplicado']
              }
            }
          ],
          images: [
            { file: '13-3d-acceso.webp', caption: 'Access to the 3D view from the viewer' },
            { file: '13-3d-vista.webp', caption: 'Packaging generated in 3D from the 2D artwork' }
          ]
        }
      ]
    },
    images: [
      { file: '01-general.jpg',           caption: 'General view' },
      { file: '02-sidepanel-pages.jpg',   caption: 'Side panel pages' },
      { file: '04-separations.jpg',       caption: 'Separations' },
      { file: '11-slider-view.jpg',       caption: 'Slider view' },
      // Esta sigue en PNG: es de pocos colores y en JPEG pesaba MÁS
      { file: '12-barcodes.png',          caption: 'Barcodes' },
    ]
  },

  /* Las dos láminas van en el orden de uso de la app: inicio y registro de
     un procedimiento; luego el listado, la selección para el reporte y el menú. */
  'praxico': {
    folder: 'assets/projects/praxico/',
    // Producto en desarrollo: solo se publica la versión corta, a propósito.
    stages: {
      summary: {
        only: true,      // sin el selector "Caso completo"
        phones: true,    // las imágenes son pantallas de celular
        cover: { file: '00-portada.jpg', alt: 'Praxico on a phone' },
        lead: { en: 'A logbook for the surgical procedures that surgeons perform.', es: 'Una bitácora de los procedimientos quirúrgicos que hacen los cirujanos.' },
        role: { en: 'Own product · UX/UI design', es: 'Producto propio · Diseño UX/UI' },
        problem: {
          en: 'Surgeons are paid for each procedure, often more than two months later. With three or four surgeries a day, it is very easy to lose track and hard to be sure nothing is missing.',
          es: 'A los cirujanos les pagan cada procedimiento, muchas veces más de dos meses después. Con tres o cuatro cirugías al día, es muy fácil perder la trazabilidad y difícil estar seguros de que no falta nada.'
        },
        challenge: { en: 'Make logging a procedure quick enough to do it every day.', es: 'Que registrar un procedimiento sea tan rápido que se pueda hacer todos los días.' },
        demo: { name: 'praxicoFlujo', title: { en: 'Log a procedure', es: 'Registrar un procedimiento' } },
        cardsTitle: { en: 'Design decisions', es: 'Decisiones de diseño' },
        cards: [
          { file: '03-corto-inicio.png', title: { en: 'Start with the action', es: 'Empezar por la acción' }, text: { en: 'Logging is the first thing on the home screen', es: 'Registrar es lo primero en el inicio' } },
          { file: '04-corto-formulario.png', title: { en: 'One-tap choices', es: 'Opciones de un toque' }, text: { en: 'Date and payment type without opening menus', es: 'Fecha y tipo de pago sin abrir menús' } },
          { file: '05-corto-busqueda.png', title: { en: 'Search by CUPS', es: 'Buscar por CUPS' }, text: { en: 'Type and pick, with the official code in view', es: 'Escribir y elegir, con el código oficial a la vista' } }
        ],
        note: { en: 'Product in development. More detail available in an interview.', es: 'Producto en desarrollo. Más detalle disponible en entrevista.' }
      }
    },
    images: [
      { file: '01-mobile-inicio-nuevo-procedimiento.jpg',      caption: 'Mobile — home, new procedure form and procedure search' },
      { file: '02-mobile-mis-procedimientos-reporte-menu.jpg', caption: 'Mobile — procedures list, report selection and menu' },
    ]
  },

  'centinela-rondas': {
    folder: 'assets/projects/centinela-rondas/',
    stages: {
      summary: {
        only: true,
        phones: true,
        cover: { file: '00-portada.jpg', alt: 'A guard using Centinela Rondas on a phone' },
        lead: { en: 'An app that shows each security round really happened, from the guard\'s phone.', es: 'Una app que comprueba que cada ronda de vigilancia se hizo, desde el celular del rondero.' },
        role: { en: 'UX/UI design · field research', es: 'Diseño UX/UI · investigación de campo' },
        problemTitle: { en: 'The starting point', es: 'El punto de partida' },
        problem: {
          en: 'Security staff at residential buildings and companies walk through points set by an auditor of the security company. Each point has a QR tag the guard scans with a phone. That was the only requirement: to record that every point was visited. Nothing like it existed, so it was designed from zero.',
          es: 'El personal de seguridad de unidades residenciales y empresas recorre puntos que un auditor de la empresa de seguridad define. En cada punto hay un tag con código QR que el rondero escanea con su celular. Ese era el único requerimiento: dejar registro de que se pasó por todos. No existía nada, así que se diseñó de cero.'
        },
        found: {
          title: { en: 'What came up along the way', es: 'Lo que fue apareciendo' },
          text: { en: 'Scanning points was not enough to understand a round. As the project moved forward, needs nobody had considered showed up:', es: 'Escanear los puntos no bastaba para entender una ronda. Al avanzar el proyecto aparecieron necesidades que no se habían contemplado:' },
          items: { en: ['How long the round takes', 'Recording the route', 'Reporting incidents during the round'], es: ['Cuánto dura la ronda', 'La grabación del recorrido', 'El registro de eventualidades durante la ronda'] }
        },
        challenge: {
          en: 'Let a supervisor see the details of every round without having walked it and without having to call the guard.',
          es: 'Que un supervisor pudiera ver el detalle de cada ronda sin haberla hecho y sin tener que comunicarse con el rondero.'
        },
        demo: { name: 'rondasFlujo', title: { en: 'Walk a round', es: 'Hacer una ronda' } },
        cardsTitle: { en: 'Design decisions', es: 'Decisiones de diseño' },
        cards: [
          { file: 'app-02-verificacion.png', title: { en: 'Check before starting', es: 'Verificar antes de salir' }, text: { en: 'Location, camera and battery, plus the points ahead', es: 'Ubicación, cámara y batería, y los puntos por recorrer' } },
          { file: 'app-03-en-curso.png', title: { en: 'One main action', es: 'Una acción principal' }, text: { en: 'Scan the next tag, with time and progress in view', es: 'Escanear el siguiente tag, con tiempo y avance a la vista' } },
          { file: 'app-05-novedad.png', title: { en: 'Report on the spot', es: 'Reportar en el momento' }, text: { en: 'Type, priority and photo without leaving the round', es: 'Tipo, prioridad y foto sin salir de la ronda' } },
          { file: 'app-09-guardado.png', title: { en: 'Ready for the supervisor', es: 'Listo para el supervisor' }, text: { en: 'Duration, points, incidents and sync status', es: 'Duración, puntos, novedades y estado de sincronización' } }
        ],
        note: { en: 'The client name, brand and data shown were changed for confidentiality.', es: 'El nombre del cliente, la marca y los datos que se muestran fueron cambiados por confidencialidad.' }
      }
    },
    images: [
      { file: '01.jpg', caption: 'Mobile — home, pre-round check and round in progress' },
      { file: '02.jpg', caption: 'Mobile — station marked, incident report and tag scan' },
      { file: '03.jpg', caption: 'Mobile — incident list, finish round and saved round' },
    ]
  },

  /* El orden de esta lista es el orden del carrusel. Para reordenarlo,
     mové las líneas de lugar (no hace falta renombrar los archivos). */
  'centinela-porteria': {
    folder: 'assets/projects/centinela-porteria/',
    stages: {
      // Versión corta: lo suficiente para mostrar el proyecto (cliente con nombre ficticio)
      summary: {
        only: true,
        cover: { file: '00-portada.jpg', alt: 'Centinela Portería on a front desk screen' },
        lead: { en: 'A redesign to make the front desk of a building fast again.', es: 'Un rediseño para que la portería de un edificio vuelva a ser ágil.' },
        role: { en: 'UX/UI design · field research', es: 'Diseño UX/UI · investigación de campo' },
        problem: {
          en: 'The old web app worked and its requirements were clear, but it was not built around the doormen who used it. Registering entries, creating residents and authorising access took too long, and at peak hours people queued at the front desk.',
          es: 'La web app anterior funcionaba y sus requerimientos eran claros, pero no estaba pensada para los porteros que la usaban. Registrar ingresos, crear residentes y autorizar accesos tardaba demasiado, y en horas pico la gente hacía fila en la portería.'
        },
        challenge: {
          en: 'Make the platform easy and quick to operate, so security steps do not become a wait.',
          es: 'Que la plataforma fuera fácil y rápida de manejar, para que los pasos de seguridad no se volvieran una espera.'
        },
        cardsTitle: { en: 'Faster at the front desk', es: 'Más rápido en la portería' },
        cards: [
          { file: '10-busqueda-rapida.jpg', title: { en: 'Quick search', es: 'Búsqueda rápida' }, text: { en: 'Find a resident or a plate from any screen', es: 'Encontrar un residente o una placa desde cualquier pantalla' } },
          { file: '04-ingreso-visitante-formulario.jpg', title: { en: 'Visitor entry', es: 'Ingreso de visitantes' }, text: { en: 'A side panel with ID reader, without leaving the home screen', es: 'Un panel lateral con lectora de cédula, sin salir del inicio' } },
          { file: '06-ingreso-vehicular-manual.jpg', title: { en: 'Vehicle entry', es: 'Ingreso vehicular' }, text: { en: 'Type part of the plate and register in one tap', es: 'Escribir parte de la placa y registrar con un toque' } },
          { file: '01-menu-navegacion.jpg', title: { en: 'Everything at hand', es: 'Todo a la mano' }, text: { en: 'Frequent actions always visible in the side menu', es: 'Las acciones frecuentes siempre visibles en el menú lateral' } }
        ],
        // segundo grupo de pantallas
        moreTitle: { en: 'Control and records', es: 'Seguimiento y registro' },
        moreCards: [
          { file: '02-ingresos-salidas-visitantes.jpg', title: { en: 'Entries and exits', es: 'Ingresos y salidas' }, text: { en: 'Who is still inside, at a glance', es: 'Quién sigue adentro, a simple vista' } },
          { file: '08-correspondencia-entregada.jpg', title: { en: 'Mail and parcels', es: 'Correspondencia' }, text: { en: 'What is at the front desk and what was delivered', es: 'Lo que está en portería y lo entregado' } },
          { file: '11-minutas.jpg', title: { en: 'Logbook', es: 'Minutas' }, text: { en: 'Records of events, reviewed or pending', es: 'Novedades registradas, revisadas o pendientes' } }
        ],
        note: { en: 'The client name, brand and data shown were changed for confidentiality.', es: 'El nombre del cliente, la marca y los datos que se muestran fueron cambiados por confidencialidad.' }
      }
    },
    images: [
      { file: '01-menu-navegacion.jpg',              caption: 'Navigation menu and sections' },
      { file: '02-ingresos-salidas-visitantes.jpg',  caption: 'Entries and exits — visitors' },
      { file: '04-ingreso-visitante-formulario.jpg', caption: 'Visitor check-in form' },
      { file: '06-ingreso-vehicular-manual.jpg',     caption: 'Vehicle check-in — manual entry' },
      { file: '08-correspondencia-entregada.jpg',    caption: 'Mail record — delivered' },
      { file: '10-busqueda-rapida.jpg',              caption: 'Quick search results' },
      { file: '11-minutas.jpg',                      caption: 'Logbook' },
    ]
  },

  /* El orden sigue el relato del sitio: la portada, cómo se armó el
     protocolo, dónde se aplicó y qué se ve en el tablero. */
  'ciat-cgiar-foresight': {
    folder: 'assets/projects/ciat-cgiar-foresight/',
    stages: {
      // Versión corta
      summary: {
        only: true,
        cover: { demo: 'ciatTablero', file: 'dashboard.jpg', alt: 'Country profile dashboard',
          hint: { en: 'Switch between the three countries and pick an indicator to compare it. Illustrative data.', es: 'Cambia entre los tres países y elige un indicador para compararlo. Datos ilustrativos.' } },
        lead: { en: 'A website and a data dashboard to understand food systems at country level.', es: 'Un sitio web y un tablero de datos para entender los sistemas alimentarios de cada país.' },
        role: { en: 'UX/UI design · website and dashboard', es: 'Diseño UX/UI · sitio web y tablero' },
        problemTitle: { en: 'The goal', es: 'El objetivo' },
        problem: {
          en: 'Tell the story of the project and what it does, and show public data about the food systems of three pilot countries: Ethiopia, Honduras and Bangladesh. Both the website and the data portal were designed from zero.',
          es: 'Contar la historia del proyecto y lo que hace, y mostrar datos públicos sobre los sistemas alimentarios de tres países piloto: Etiopía, Honduras y Bangladesh. El sitio web y el portal de datos se diseñaron de cero.'
        },
        challenge: {
          en: 'Show real data in charts in a way that is understandable, dynamic and easy to use.',
          es: 'Mostrar datos reales en gráficos de una forma entendible, dinámica y fácil de usar.'
        },
        cardsTitle: { en: 'The dashboard: from overview to detail', es: 'El tablero: de lo general al detalle' },
        cards: [
          { file: 'dato-radar.png', contain: true, title: { en: 'The country at a glance', es: 'El país de un vistazo' }, text: { en: 'A radar chart with the five components of the food system', es: 'Un gráfico de radar con los cinco componentes del sistema alimentario' } },
          { file: 'dato-componentes.png', contain: true, title: { en: 'A rating per component', es: 'Una valoración por componente' }, text: { en: 'Colour and word, readable without knowing the indicators', es: 'Color y palabra, se entiende sin conocer los indicadores' } },
          { file: 'dato-indicadores.png', contain: true, title: { en: 'Every indicator, compact', es: 'Cada indicador, compacto' }, text: { en: 'Value, period and change in the same card', es: 'Valor, periodo y cambio en la misma tarjeta' } },
          { file: 'dato-comparacion.png', contain: true, title: { en: 'Compare to understand', es: 'Comparar para entender' }, text: { en: 'The country next to its neighbours, similar economies and the world', es: 'El país junto a sus vecinos, economías similares y el promedio mundial' } }
        ],
        moreTitle: { en: 'The website: telling the story', es: 'El sitio web: contar la historia' },
        moreCards: [
          { file: 'web-inicio.jpg', title: { en: 'Home', es: 'Inicio' }, text: { en: 'What the project is, in one line', es: 'Qué es el proyecto, en una frase' } },
          { file: 'web-metodologia.jpg', title: { en: 'Methodology', es: 'Metodología' }, text: { en: 'How the indicators were chosen', es: 'Cómo se eligieron los indicadores' } },
          { file: 'web-paises-piloto.jpg', title: { en: 'Pilot countries', es: 'Países piloto' }, text: { en: 'The three countries on a globe', es: 'Los tres países sobre un globo' } }
        ]
      }
    },
    images: [
      { file: 'web-inicio.jpg', caption: 'Home' },
      { file: 'web-metodologia.jpg', caption: 'Methodology' },
      { file: 'web-paises-piloto.jpg', caption: 'Pilot countries' },
      { file: 'dashboard.jpg', caption: 'Indicators dashboard' }
    ]
  },

  'le-grand-frances-bakery': {
    folder: 'assets/projects/le-grand-frances-bakery/',
    stages: {
      // Versión corta
      summary: {
        only: true,
        cover: { file: '01-home.jpg', alt: 'Le Grand Francés home page' },
        lead: { en: 'An online store for a bakery from Cali, designed from scratch.', es: 'Una tienda en línea para una panadería caleña, diseñada de cero.' },
        role: { en: 'UX/UI design · website', es: 'Diseño UX/UI · sitio web' },
        problemTitle: { en: 'The goal', es: 'El objetivo' },
        problem: {
          en: 'Design a website that shows the bakery\'s products and lets people add them to a list, then place the order and pay.',
          es: 'Diseñar un sitio web que muestre los productos de la panadería y permita agregarlos a un listado, para después hacer el pedido y pagar.'
        },
        challenge: { en: 'Make the path from choosing a bread to paying for it short and clear.', es: 'Que el camino entre elegir un pan y pagarlo fuera corto y claro.' },
        demo: { name: 'panaderiaFlujo', title: { en: 'Place an order', es: 'Hacer un pedido' } },
        cardsTitle: { en: 'The purchase journey', es: 'El recorrido de compra' },
        cards: [
          { file: '02-productos.jpg', title: { en: 'Catalogue', es: 'Catálogo' }, text: { en: 'Large photos, price in view and filters by category', es: 'Fotos grandes, precio a la vista y filtro por categoría' } },
          { file: '03-producto.jpg', title: { en: 'Product', es: 'Producto' }, text: { en: 'Delivery time, care tips and seals before adding it', es: 'Tiempo de entrega, recomendaciones y sellos antes de agregarlo' } },
          { file: '04-payment.jpg', title: { en: 'Order list', es: 'Listado del pedido' }, text: { en: 'Change quantities and see the total', es: 'Cambiar cantidades y ver el total' } },
          { file: '05-facturacion.jpg', title: { en: 'Billing and payment', es: 'Facturación y pago' }, text: { en: 'Contact and delivery data next to the order summary', es: 'Datos y envío junto al resumen de la compra' } }
        ]
      }
    },
    images: [
      { file: '01-home.jpg',         caption: 'Home' },
      { file: '02-productos.jpg',    caption: 'Product listing' },
      { file: '03-producto.jpg',     caption: 'Product detail' },
      { file: '04-payment.jpg',      caption: 'Payment' },
      { file: '05-facturacion.jpg',  caption: 'Billing' },
    ]
  },

  /* El orden sigue el recorrido del inversor: entra por los destacados,
     conoce Dubai, mira el barrio, recorre los proyectos y entra al
     detalle de una propiedad. */
  'driven-properties-latam': {
    folder: 'assets/projects/driven-properties-latam/',
    stages: {
      // Versión corta
      summary: {
        only: true,
        cover: { file: '01-destacados.jpg', alt: 'Driven Properties LATAM, featured properties' },
        lead: { en: 'A real estate website that brings properties in Dubai to Latin American clients.', es: 'El sitio de una inmobiliaria que acerca propiedades en Dubái a clientes de Latinoamérica.' },
        role: { en: 'UX/UI design · website', es: 'Diseño UX/UI · sitio web' },
        problemTitle: { en: 'The goal', es: 'El objetivo' },
        problem: {
          en: 'Present the real estate available in Dubai to clients in Latin America: new projects and resale homes, plus the service of listing your own property there for sale or rent. The website was designed from scratch.',
          es: 'Presentar a clientes de Latinoamérica las propiedades disponibles en Dubái: proyectos nuevos y casas usadas, además del servicio de publicar la propia propiedad allí en venta o en alquiler. El sitio se diseñó de cero.'
        },
        challenge: { en: 'Help someone far from Dubai get to know the city and its areas before choosing a property.', es: 'Que alguien lejos de Dubái pudiera conocer la ciudad y sus zonas antes de elegir una propiedad.' },
        demo: { name: 'dubaiFlujo', title: { en: 'Explore a property', es: 'Explorar una propiedad' } },
        cardsTitle: { en: 'From the city to the property', es: 'De la ciudad a la propiedad' },
        cards: [
          { file: '02-conoce-dubai.jpg', title: { en: 'Know the city', es: 'Conocer la ciudad' }, text: { en: 'Safety, lifestyle, language, economy and more, by topic', es: 'Seguridad, estilo de vida, idioma, economía y más, por temas' } },
          { file: '03-barrio-downtown.jpg', title: { en: 'Area by area', es: 'Zona por zona' }, text: { en: 'A page for each neighbourhood', es: 'Una página para cada barrio' } },
          { file: '01-destacados.jpg', title: { en: 'Featured of the month', es: 'Destacados del mes' }, text: { en: 'Opportunities up front, in three languages', es: 'Las oportunidades al frente, en tres idiomas' } },
          { file: '04-proyectos.jpg', title: { en: 'Compare at a glance', es: 'Comparar de un vistazo' }, text: { en: 'Type, area and price range on every card', es: 'Tipo, zona y rango de precio en cada tarjeta' } }
        ]
      }
    },
    images: [
      { file: '01-destacados.jpg',        caption: 'Featured properties' },
      { file: '02-conoce-dubai.jpg',      caption: 'Why Dubai' },
      { file: '03-barrio-downtown.jpg',   caption: 'Neighbourhood page' },
      { file: '04-proyectos.jpg',         caption: 'Projects for sale' },
      { file: '05-detalle-propiedad.jpg', caption: 'Property detail' },
    ]
  },

  /* Primero las pantallas mobile y después las de desktop. En desktop el
     orden sigue el recorrido del administrador: ve sus menús, crea uno,
     le define los horarios, entra a una categoría y agrega un producto. */
  'wonder-menu': {
    folder: 'assets/projects/wonder-menu/',
    stages: {
      // aviso al final de la línea de tiempo
      ongoing: { en: 'Work in progress: new features are being built.', es: 'En construcción: se están desarrollando nuevas features.' },
      // Vista resumida (con poco texto). "etapa" = id del paso que abre la tarjeta.
      summary: {
        "note": { en: 'Work in progress: new features are being built.', es: 'En construcción: se están desarrollando nuevas features.' },
        "cover": {
          "file": "06-release-desktop-01-mis-menus.png",
          "alt": "Wonder Menu, My menus on desktop"
        },
        "lead": {
          "en": "A mobile-first web app to set up menus, products and categories in real time.",
          "es": "Una web app mobile-first para configurar menús, productos y categorías en tiempo real."
        },
        "role": {
          "en": "Own product · UX/UI design",
          "es": "Producto propio · Diseño UX/UI"
        },
        "problemTitle": {
          "en": "The goal",
          "es": "El objetivo"
        },
        "problem": {
          "en": "Give restaurants, cafés and any food business their own QR code and direct link, with the information each one needs.",
          "es": "Dar a restaurantes, cafés y cualquier negocio de comida su propio código QR y enlace directo, con la información que cada uno necesita."
        },
        "compare": {
          "title": {
            "en": "From wireframe to release",
            "es": "Del wireframe al release"
          },
          "labels": [
            {
              "en": "Wireframe",
              "es": "Wireframe"
            },
            {
              "en": "Release",
              "es": "Release"
            }
          ],
          "before": {
            "file": "04-wire-mobile-01-mis-menus.png",
            "alt": "Wireframe of My menus on mobile"
          },
          "after": {
            "demo": "wonderFlujo",
            "file": "06-release-mobile-01-mis-menus.png",
            "alt": "My menus on mobile with the design system"
          },
          "mobile": true
        },
        "cards": [
          {
            "etapa": "ia",
            "file": "03-ia-carta-en.svg",
            "title": {
              "en": "Information architecture",
              "es": "Arquitectura de información"
            },
            "text": {
              "en": "Two areas: menu and products, and settings",
              "es": "Dos áreas: menú y productos, y ajustes"
            }
          },
          {
            "etapa": "wireframes",
            "file": "04-wire-desktop-09-productos.png",
            "title": {
              "en": "Wireframes",
              "es": "Wireframes"
            },
            "text": {
              "en": "Mobile first, for creating and configuring",
              "es": "Mobile first, para crear y configurar"
            }
          },
          {
            "etapa": "ui",
            "file": "05-comp-barra-lateral-escritorio.png", "contain": true,
            "title": {
              "en": "Design system",
              "es": "Design system"
            },
            "text": {
              "en": "Dark and light modes, plus brand themes",
              "es": "Modo oscuro y claro, y temas por marca"
            }
          },
          {
            "etapa": "final",
            "file": "06-release-desktop-17a-estilos.png",
            "title": {
              "en": "First release",
              "es": "Primer release"
            },
            "text": {
              "en": "Mobile, tablet and desktop",
              "es": "Celular, tablet y escritorio"
            }
          }
        ],
        "also": [
          {
            "etapa": "requirements",
            "title": {
              "en": "Requirements",
              "es": "Requerimientos"
            }
          }
        ],
        "takeaways": {
          "en": [
            "Designed from zero as my own product",
            "A design system in three layers, ready for each restaurant brand"
          ],
          "es": [
            "Diseñado desde cero como producto propio",
            "Un design system en tres capas, listo para la marca de cada restaurante"
          ]
        }
      },
      // Design system y documentación de componentes (Figma, página "Componentes")
      ui: {
        text: { en: 'The design system is built on variables in three layers: primitives, semantic tokens with dark and light modes, and restaurant brand themes. Every component is documented with its purpose and variants.', es: 'El design system está construido con variables en tres capas: primitivas, tokens semánticos con modo oscuro y claro, y temas de marca del restaurante. Cada componente está documentado con su propósito y sus variantes.' },
        tokens: {
          family: 'Inter',
          colors: [
            { title: { en: 'Backgrounds (dark / light)', es: 'Fondos (oscuro / claro)' }, items: [['bg/app', '#0E1626', '#FAFAFB'], ['bg/surface', '#15223A', '#FFFFFF'], ['bg/raised', '#1F4171', '#EAF0FA'], ['bg/input', '#121A2B', '#FAFAFB']] },
            { title: { en: 'Text and borders', es: 'Texto y bordes' }, items: [['text/primary', '#F3F5F8', '#1A1D24'], ['text/secondary', '#C4CDDA', '#4B5160'], ['text/tertiary', '#8A8F9B', '#8A8F9B'], ['text/accent', '#FE9BAE', '#AF4B5F'], ['border/default', '#1D2C47', '#E7E9EE'], ['border/strong', '#1F4171', '#D0D5DE']] },
            { title: { en: 'Accent', es: 'Acento' }, items: [['accent/primary', '#FF7893', '#FF7893'], ['accent/tint', '#4B2936', '#FFE4E6'], ['accent/secondary', '#5A8ED8', '#2D6AC1']] },
            { title: { en: 'Status', es: 'Estados' }, items: [['success-bg', '#056347', '#D9F4E4'], ['success-text', '#D6D9E3', '#2E7D4F'], ['neutral', '#3C5883', '#F3F5F8'], ['warning', '#F5B544', '#F5B544'], ['danger', '#FF7A7A', '#D64550']] },
            { title: { en: 'Restaurant brand themes (primary / soft)', es: 'Temas de marca del restaurante (primario / suave)' }, items: [['Claro', '#B4532A', '#FBEBE2'], ['Oscuro', '#E58F63', '#3A2418'], ['Mexicano claro', '#1B7F4B', '#E3F4EA'], ['Mexicano oscuro', '#4FC184', '#0F2B1B'], ['Peruano rojo claro', '#C62828', '#FDECEA']] }
          ],
          // [nombre, tamaño, interlineado, peso]
          type: [['Title', 20, 28, 600], ['Heading', 18, 24, 600], ['Body', 16, 22, 400], ['Body/Medium', 16, 22, 500], ['Body/Strong', 16, 22, 600], ['Button', 16, 19.4, 600], ['Small', 14, 20, 400], ['Small/Medium', 14, 20, 500], ['Small/Strong', 14, 20, 600], ['Caption', 13, 18, 400], ['Caption/Strong', 13, 18, 600], ['Badge', 12, 14.5, 600]],
          sizes: [
            { title: { en: 'Spacing', es: 'Espaciado' }, items: ['stack-xs · 4', 'stack-sm · 8', 'stack-md · 12', 'stack-lg · 16', 'stack-xl · 24', 'screen-x · 16', 'card-padding · 12', 'sheet-padding · 16'] },
            { title: { en: 'Radius', es: 'Radio' }, items: ['tag · 11', 'badge · 12', 'control · 12', 'button · 14', 'card · 16', 'chip · 18', 'sheet · 20', 'pill · 999'] },
            { title: { en: 'Sizes', es: 'Tamaños' }, items: ['touch-target · 44', 'chip-height · 36', 'tab-height · 48', 'button-height · 52', 'input-height · 52'] }
          ]
        },
        // "files": imágenes del componente como [archivo, ancho en px]
        componentDocs: [
          { title: { en: 'Navigation', es: 'Navegación' }, items: [
            { files: [['05-comp-barra-lateral-tablet.png', 248], ['05-comp-barra-lateral-compacta-tablet.png', 88], ['05-comp-barra-lateral-escritorio.png', 260], ['05-comp-barra-lateral-compacta-escritorio.png', 80]], name: { en: 'Sidebar', es: 'Barra lateral' }, desc: { en: 'Side navigation with logo, items, theme toggle and user block.', es: 'Navegación lateral con logo, ítems, toggle de tema y usuario.' }, variants: { en: 'Tablet · Compact tablet · Desktop (260 px) · Compact desktop (80 px)', es: 'Tablet · Compacta tablet · Escritorio (260 px) · Compacta escritorio (80 px)' } },
            { files: [['05-comp-header-mobile.png', 390], ['05-comp-header.png', 1180]], name: { en: 'Header', es: 'Header' }, desc: { en: 'Restaurant thumbnail and name; on mobile it adds the menu button.', es: 'Miniatura y nombre del restaurante; en mobile suma el botón de menú.' }, variants: { en: 'Mobile · Tablet and desktop', es: 'Mobile · Tablet y escritorio' } },
            { files: [['05-comp-elemento-navegacion.png', 649]], name: { en: 'Navigation item', es: 'Elemento de navegación' }, desc: { en: 'Sidebar item.', es: 'Ítem de la barra lateral.' }, variants: { en: 'Active: yes / no', es: 'Activo: sí / no' } },
            { files: [['05-comp-pestanas-formulario.svg', 438]], name: { en: 'Form tabs', es: 'Pestañas de formulario' }, desc: { en: 'Tabs of the product form.', es: 'Pestañas del formulario de producto.' }, variants: { en: 'Basics · Variations · Tags · Status', es: 'Básico · Variaciones · Etiquetas · Estado' } },
            { files: [['05-comp-hoja-inferior.png', 390]], name: { en: 'Bottom sheet header', es: 'Hoja inferior / encabezado' }, desc: { en: 'Header of bottom sheets, with title and close.', es: 'Encabezado de las hojas inferiores, con título y cerrar.' } }
          ] },
          { title: { en: 'Buttons and actions', es: 'Botones y acciones' }, items: [
            { files: [['05-comp-boton.svg', 392]], name: { en: 'Button', es: 'Botón' }, desc: { en: 'Text and width change per instance.', es: 'Cambia texto y ancho por instancia.' }, variants: { en: 'Primary · Secondary', es: 'Primario · Secundario' } },
            { files: [['05-comp-selector-estado.svg', 324]], name: { en: 'Status selector', es: 'Selector de estado' }, desc: { en: 'Sets the status of a menu; hidden by default.', es: 'Define el estado de la carta; por defecto, oculta.' }, variants: { en: 'Published · Hidden', es: 'Publicada · Oculta' } },
            { files: [['05-comp-toggle-tema.png', 228]], name: { en: 'Theme toggle', es: 'Toggle de tema' }, desc: { en: 'Segmented control in the sidebar.', es: 'Control segmentado en la barra lateral.' }, variants: { en: 'Light · Dark', es: 'Claro · Oscuro' } },
            { files: [['05-comp-buscador.png', 337]], name: { en: 'Search', es: 'Buscador' }, desc: { en: 'Always visible; its scope changes with the level: menus, categories or products.', es: 'Siempre visible; su alcance cambia según el nivel: cartas, categorías o productos.' } }
          ] },
          { title: { en: 'Forms', es: 'Formularios' }, items: [
            { files: [['05-comp-campo-texto.svg', 1170]], name: { en: 'Text field', es: 'Campo de texto' }, desc: { en: 'Single-line input.', es: 'Campo de una línea.' }, variants: { en: 'Default · Focused · Error', es: 'Normal · Enfocado · Error' } },
            { files: [['05-comp-area-texto.png', 358], ['05-comp-desplegable.png', 173], ['05-comp-campo-prefijo.png', 358]], name: { en: 'Text area, dropdown and prefix field', es: 'Área de texto, desplegable y campo con prefijo' }, desc: { en: 'Multiline description, dropdown selection and prefix (currency) for prices.', es: 'Descripción multilínea, selección desplegable y prefijo (moneda) para precios.' } },
            { files: [['05-comp-etiqueta-campo.svg', 51]], name: { en: 'Field label', es: 'Etiqueta de campo' }, desc: { en: 'Label for required fields.', es: 'Etiqueta de campo obligatorio.' } },
            { files: [['05-comp-chip.svg', 253]], name: { en: 'Chip', es: 'Chip' }, desc: { en: 'Selection of product tags.', es: 'Selección de etiquetas del producto.' }, variants: { en: 'Selected: yes / no', es: 'Seleccionado: sí / no' } },
            { files: [['05-comp-interruptor.svg', 160]], name: { en: 'Switch', es: 'Interruptor' }, desc: { en: 'Turns product variations on.', es: 'Activa las variaciones del producto.' }, variants: { en: 'Off (default) · On', es: 'Apagado (por defecto) · Encendido' } },
            { files: [['05-comp-tarjeta-opcion.png', 789]], name: { en: 'Option card', es: 'Tarjeta de opción' }, desc: { en: 'Selectable option.', es: 'Opción seleccionable.' }, variants: { en: 'Selected: yes / no', es: 'Seleccionada: sí / no' } }
          ] },
          { title: { en: 'Badges and labels', es: 'Insignias y etiquetas' }, items: [
            { files: [['05-comp-insignia-estado.svg', 235]], name: { en: 'Status badge', es: 'Insignia de estado' }, desc: { en: 'Status of a menu.', es: 'Estado de la carta.' }, variants: { en: 'Published · Hidden', es: 'Publicada · Oculta' } },
            { files: [['05-comp-etiqueta-producto.png', 264]], name: { en: 'Product label', es: 'Etiqueta de producto' }, desc: { en: 'Status of a product.', es: 'Estado del producto.' }, variants: { en: 'Sold out · Hidden', es: 'Agotado · Oculto' } },
            { files: [['05-comp-titulo-seccion.svg', 223]], name: { en: 'Section title', es: 'Título de sección' }, desc: { en: 'Groups My menus; published ones always on top.', es: 'Agrupa Mis menús; los publicados siempre arriba.' }, variants: { en: 'Published · Hidden', es: 'Publicados · Ocultos' } },
            { files: [['05-comp-chip-horario.svg', 374]], name: { en: 'Schedule chip', es: 'Chip de horario' }, desc: { en: 'Marks a menu published on a schedule; tapping it opens the schedule editor.', es: 'Marca una carta publicada según horario; al tocarla se abre el editor de horarios.' }, variants: { en: 'Full (tablet and desktop) · Compact (mobile)', es: 'Completo (tablet y escritorio) · Compacto (mobile)' } }
          ] },
          { title: { en: 'Cards', es: 'Tarjetas' }, items: [
            { files: [['05-comp-tarjeta-menu.svg', 1530]], name: { en: 'Menu card', es: 'Tarjeta de menú' }, desc: { en: 'Name, summary and status badge.', es: 'Nombre, resumen e insignia de estado.' }, variants: { en: 'Compact · Desktop', es: 'Compacta · Escritorio' } },
            { files: [['05-comp-tarjeta-categoria.svg', 1148]], name: { en: 'Category card', es: 'Tarjeta de categoría' }, desc: { en: 'Drag handle, icon, name, summary and actions menu.', es: 'Asa de arrastre, icono, nombre, resumen y menú de acciones.' }, variants: { en: 'Compact · Tablet · Desktop', es: 'Compacta · Tablet · Escritorio' } },
            { files: [['05-comp-tarjeta-producto.svg', 1124]], name: { en: 'Product card', es: 'Tarjeta de producto' }, desc: { en: 'Drag handle, image, name, description, price, status and actions.', es: 'Asa, imagen, nombre, descripción, precio, estado y acciones.' }, variants: { en: 'Desktop', es: 'Escritorio' } },
            { files: [['05-comp-grupo-opciones.svg', 382]], name: { en: 'Option group', es: 'Grupo de opciones' }, desc: { en: 'Options of a product (e.g. sauces). Groups are reordered among themselves and options only within their group.', es: 'Opciones de un producto (p. ej. salsas). Los grupos se reordenan entre sí y las opciones solo dentro de su grupo.' } }
          ] },
          { title: { en: 'Feedback and system', es: 'Feedback y sistema' }, items: [
            { files: [['05-comp-toast.png', 358]], name: { en: 'Toast', es: 'Aviso (toast)' }, desc: { en: 'Temporary confirmation with an optional action.', es: 'Confirmación temporal con acción opcional.' } },
            { files: [['05-comp-estado-vacio.svg', 320]], name: { en: 'Empty state', es: 'Estado vacío' }, desc: { en: 'Illustration, text and action for an empty screen or section.', es: 'Ilustración, texto y acción para una pantalla o sección vacía.' } },
            { files: [['05-comp-teclado-mobile.png', 390], ['05-comp-teclado-tablet.png', 820]], name: { en: 'On-screen keyboard', es: 'Teclado' }, desc: { en: 'Used to show typing states.', es: 'Para mostrar los estados de escritura.' }, variants: { en: 'Mobile · Tablet', es: 'Mobile · Tablet' } }
          ] },
          { title: { en: 'Customer menu', es: 'Carta del cliente' }, items: [
            { files: [['05-comp-cliente-encabezado.png', 390], ['05-comp-cliente-portada.png', 390], ['05-comp-cliente-barra-superior.png', 390]], name: { en: 'Restaurant header and cover', es: 'Encabezado y portada' }, desc: { en: 'Identity of the restaurant on the menu the customer sees.', es: 'Identidad del restaurante en la carta que ve el cliente.' }, variants: { en: 'Header · Cover · Top bar', es: 'Encabezado · Portada · Barra superior' } },
            { files: [['05-comp-cliente-tarjeta-menu.svg', 738]], name: { en: 'Menu card', es: 'Tarjeta de menú' }, desc: { en: 'Access to each menu.', es: 'Acceso a cada carta.' }, variants: { en: 'Available now · Scheduled', es: 'En horario · Con horario' } },
            { files: [['05-comp-cliente-aviso-horario.svg', 358]], name: { en: 'Schedule notice', es: 'Aviso de horario' }, desc: { en: 'Tells when the menu is served.', es: 'Indica cuándo se sirve la carta.' }, variants: { en: 'Scheduled · Available now', es: 'Con horario · En horario' } },
            { files: [['05-comp-cliente-tarjeta-producto.svg', 758]], name: { en: 'Product card', es: 'Tarjeta de producto' }, desc: { en: 'Product as the customer sees it.', es: 'El producto como lo ve el cliente.' }, variants: { en: 'Regular · Discount · Variations · Variations and add-ons · Sold out', es: 'Normal · Descuento · Variaciones · Variaciones y adicionales · Agotado' } },
            { files: [['05-comp-cliente-chip-categoria.svg', 244], ['05-comp-cliente-contacto.svg', 962]], name: { en: 'Category chip and contact actions', es: 'Chip de categoría y acciones de contacto' }, desc: { en: 'Category navigation and contact links.', es: 'Navegación por categorías y enlaces de contacto.' }, variants: { en: 'Hours · Contact · WhatsApp · Instagram', es: 'Horario · Contacto · WhatsApp · Instagram' } }
          ] }
        ]
      },
      // First release: las mismas pantallas con el design system aplicado
      final: {
        text: {
          en: 'The first release applies the design system to the wireframed flows: color, typography, spacing and components, on mobile, tablet and desktop.',
          es: 'El primer release aplica el design system a los flujos de los wireframes: color, tipografía, espaciado y componentes, en mobile, tablet y desktop.'
        },
        groups: [
          { title: { en: 'Creating menus', es: 'Crear cartas' }, screens: ['mis-menus', 'navegacion', 'nueva-carta', 'horarios'] },
          { title: { en: 'Creating categories', es: 'Crear categorías' }, screens: ['menu-vacio', 'nueva-categoria', 'categoria-creada'] },
          { title: { en: 'Creating products', es: 'Crear productos' }, screens: ['categoria-vacia', 'productos', 'subcategorias', 'producto-basico', 'producto-variaciones', 'producto-etiquetas', 'producto-estado'] },
          { title: { en: 'Settings', es: 'Ajustes' }, screens: ['ajustes', 'punto-de-venta', 'perfil-marca', 'estilos', 'editar-estilo', 'idiomas', 'usuarios', 'qr-enlace'] }
        ],
        devices: {
          mobile: [
            { file: '06-release-mobile-01-mis-menus.png', caption: { en: 'My menus', es: 'Mis menús' } },
            { file: '06-release-mobile-02-navegacion.png', caption: { en: 'Side navigation', es: 'Menú de navegación' } },
            { file: '06-release-mobile-03-nueva-carta.png', caption: { en: 'New menu', es: 'Nueva carta' } },
            { file: '06-release-mobile-04-horarios.png', caption: { en: 'New menu with schedule', es: 'Nueva carta con horario' } },
            { file: '06-release-mobile-05-menu-vacio.png', caption: { en: 'Empty menu: create the first category', es: 'Menú vacío: crear la primera categoría' } },
            { file: '06-release-mobile-06-nueva-categoria.png', caption: { en: 'New category', es: 'Nueva categoría' } },
            { file: '06-release-mobile-07-categoria-creada.png', caption: { en: 'Category created', es: 'Categoría creada' } },
            { file: '06-release-mobile-08-categoria-vacia.png', caption: { en: 'Empty category', es: 'Categoría sin productos' } },
            { file: '06-release-mobile-09-productos.png', caption: { en: 'Product list', es: 'Listado de productos' } },
            { file: '06-release-mobile-10-subcategorias.png', caption: { en: 'Subcategories', es: 'Subcategorías' } },
            { file: '06-release-mobile-11-producto-basico.png', caption: { en: 'New product: basics', es: 'Nuevo producto: básico' } },
            { file: '06-release-mobile-12-producto-variaciones.png', caption: { en: 'New product: variations and add-ons', es: 'Nuevo producto: variaciones y adicionales' } },
            { file: '06-release-mobile-13-producto-etiquetas.png', caption: { en: 'New product: tags', es: 'Nuevo producto: etiquetas' } },
            { file: '06-release-mobile-14-producto-estado.png', caption: { en: 'New product: availability', es: 'Nuevo producto: estado' } },
            { file: '06-release-mobile-15-ajustes.png', caption: { en: 'Settings', es: 'Ajustes' } },
            { file: '06-release-mobile-16-punto-de-venta.png', caption: { en: 'Point of sale information', es: 'Datos del punto de venta' } },
            { file: '06-release-mobile-17-perfil-marca.png', caption: { en: 'Brand profile', es: 'Perfil de marca' } },
            { file: '06-release-mobile-17a-estilos.png', caption: { en: 'Styles', es: 'Estilos' } },
            { file: '06-release-mobile-17b-editar-estilo.png', caption: { en: 'Style editor', es: 'Editar estilo' } },
            { file: '06-release-mobile-18-idiomas.png', caption: { en: 'Languages', es: 'Idiomas' } },
            { file: '06-release-mobile-19-usuarios.png', caption: { en: 'Users', es: 'Usuarios' } },
            { file: '06-release-mobile-20-qr-enlace.png', caption: { en: 'QR and link', es: 'QR y enlace' } }
          ],
          tablet: [
            { file: '06-release-tablet-01-mis-menus.png', caption: { en: 'My menus', es: 'Mis menús' } },
            { file: '06-release-tablet-02-navegacion.png', caption: { en: 'Side navigation expanded', es: 'Navegación lateral expandida' } },
            { file: '06-release-tablet-03-nueva-carta.png', caption: { en: 'New menu', es: 'Nueva carta' } },
            { file: '06-release-tablet-04-horarios.png', caption: { en: 'New menu with schedule', es: 'Nueva carta con horario' } },
            { file: '06-release-tablet-05-menu-vacio.png', caption: { en: 'Empty menu: create the first category', es: 'Menú vacío: crear la primera categoría' } },
            { file: '06-release-tablet-06-nueva-categoria.png', caption: { en: 'New category', es: 'Nueva categoría' } },
            { file: '06-release-tablet-07-categoria-creada.png', caption: { en: 'Category created', es: 'Categoría creada' } },
            { file: '06-release-tablet-08-categoria-vacia.png', caption: { en: 'Empty category', es: 'Categoría sin productos' } },
            { file: '06-release-tablet-09-productos.png', caption: { en: 'Product list', es: 'Listado de productos' } },
            { file: '06-release-tablet-10-subcategorias.png', caption: { en: 'Subcategories', es: 'Subcategorías' } },
            { file: '06-release-tablet-11-producto-basico.png', caption: { en: 'New product: basics', es: 'Nuevo producto: básico' } },
            { file: '06-release-tablet-12-producto-variaciones.png', caption: { en: 'New product: variations and add-ons', es: 'Nuevo producto: variaciones y adicionales' } },
            { file: '06-release-tablet-13-producto-etiquetas.png', caption: { en: 'New product: tags', es: 'Nuevo producto: etiquetas' } },
            { file: '06-release-tablet-14-producto-estado.png', caption: { en: 'New product: availability', es: 'Nuevo producto: estado' } },
            { file: '06-release-tablet-15-ajustes.png', caption: { en: 'Settings', es: 'Ajustes' } },
            { file: '06-release-tablet-16-punto-de-venta.png', caption: { en: 'Point of sale information', es: 'Datos del punto de venta' } },
            { file: '06-release-tablet-17-perfil-marca.png', caption: { en: 'Brand profile', es: 'Perfil de marca' } },
            { file: '06-release-tablet-17a-estilos.png', caption: { en: 'Styles', es: 'Estilos' } },
            { file: '06-release-tablet-18-idiomas.png', caption: { en: 'Languages', es: 'Idiomas' } },
            { file: '06-release-tablet-19-usuarios.png', caption: { en: 'Users', es: 'Usuarios' } },
            { file: '06-release-tablet-20-qr-enlace.png', caption: { en: 'QR and link', es: 'QR y enlace' } }
          ],
          desktop: [
            { file: '06-release-desktop-01-mis-menus.png', caption: { en: 'My menus', es: 'Mis menús' } },
            { file: '06-release-desktop-02-navegacion.png', caption: { en: 'Side navigation expanded', es: 'Navegación lateral expandida' } },
            { file: '06-release-desktop-03-nueva-carta.png', caption: { en: 'New menu', es: 'Nueva carta' } },
            { file: '06-release-desktop-04-horarios.png', caption: { en: 'New menu with schedule', es: 'Nueva carta con horario' } },
            { file: '06-release-desktop-05-menu-vacio.png', caption: { en: 'Empty menu: create the first category', es: 'Menú vacío: crear la primera categoría' } },
            { file: '06-release-desktop-06-nueva-categoria.png', caption: { en: 'New category', es: 'Nueva categoría' } },
            { file: '06-release-desktop-07-categoria-creada.png', caption: { en: 'Category created', es: 'Categoría creada' } },
            { file: '06-release-desktop-08-categoria-vacia.png', caption: { en: 'Empty category', es: 'Categoría sin productos' } },
            { file: '06-release-desktop-09-productos.png', caption: { en: 'Product list', es: 'Listado de productos' } },
            { file: '06-release-desktop-10-subcategorias.png', caption: { en: 'Subcategories', es: 'Subcategorías' } },
            { file: '06-release-desktop-11-producto-basico.png', caption: { en: 'New product: basics', es: 'Nuevo producto: básico' } },
            { file: '06-release-desktop-12-producto-variaciones.png', caption: { en: 'New product: variations and add-ons', es: 'Nuevo producto: variaciones y adicionales' } },
            { file: '06-release-desktop-13-producto-etiquetas.png', caption: { en: 'New product: tags', es: 'Nuevo producto: etiquetas' } },
            { file: '06-release-desktop-14-producto-estado.png', caption: { en: 'New product: availability', es: 'Nuevo producto: estado' } },
            { file: '06-release-desktop-15-ajustes.png', caption: { en: 'Settings', es: 'Ajustes' } },
            { file: '06-release-desktop-16-punto-de-venta.png', caption: { en: 'Point of sale information', es: 'Datos del punto de venta' } },
            { file: '06-release-desktop-17-perfil-marca.png', caption: { en: 'Brand profile', es: 'Perfil de marca' } },
            { file: '06-release-desktop-17a-estilos.png', caption: { en: 'Styles', es: 'Estilos' } },
            { file: '06-release-desktop-18-idiomas.png', caption: { en: 'Languages', es: 'Idiomas' } },
            { file: '06-release-desktop-19-usuarios.png', caption: { en: 'Users', es: 'Usuarios' } },
            { file: '06-release-desktop-20-qr-enlace.png', caption: { en: 'QR and link', es: 'QR y enlace' } }
          ]
        }
      },
      // Próximamente: cada una es un paso más (texto, sections e images).
      // Wireframes en mockups de dispositivo, con toggle (devices)
      wireframes: {
        text: {
          en: 'Mobile-first wireframes covering the creation of menus, categories and products, and the settings of the business.',
          es: 'Wireframes mobile first que cubren la creación de menús, categorías y productos, y los ajustes del negocio.'
        },
        // Secciones en que se agrupan las pantallas (en las 3 vistas). Cada
        // "screens" es el nombre del archivo sin el "04-wire-<vista>-NN-".
        groups: [
          { title: { en: 'Creating menus', es: 'Crear cartas' }, screens: ['mis-menus', 'navegacion', 'nueva-carta', 'horarios'] },
          { title: { en: 'Creating categories', es: 'Crear categorías' }, screens: ['menu-vacio', 'nueva-categoria', 'categoria-creada'] },
          { title: { en: 'Creating products', es: 'Crear productos' }, screens: ['categoria-vacia', 'productos', 'subcategorias', 'producto-basico', 'producto-variaciones', 'producto-etiquetas', 'producto-estado'] },
          { title: { en: 'Settings', es: 'Ajustes' }, screens: ['ajustes', 'punto-de-venta', 'perfil-marca', 'estilos', 'editar-estilo', 'idiomas', 'usuarios', 'qr-enlace'] }
        ],
        devices: {
          mobile: [
            { file: '04-wire-mobile-01-mis-menus.png', caption: { en: 'My menus', es: 'Mis menús' } },
            { file: '04-wire-mobile-02-navegacion.png', caption: { en: 'Side navigation', es: 'Menú de navegación' } },
            { file: '04-wire-mobile-03-nueva-carta.png', caption: { en: 'New menu', es: 'Nueva carta' } },
            { file: '04-wire-mobile-04-horarios.png', caption: { en: 'Edit schedules', es: 'Editar horarios' } },
            { file: '04-wire-mobile-05-menu-vacio.png', caption: { en: 'Empty menu: create the first category', es: 'Menú vacío: crear la primera categoría' } },
            { file: '04-wire-mobile-06-nueva-categoria.png', caption: { en: 'New category', es: 'Nueva categoría' } },
            { file: '04-wire-mobile-07-categoria-creada.png', caption: { en: 'Category created', es: 'Categoría creada' } },
            { file: '04-wire-mobile-08-categoria-vacia.png', caption: { en: 'Empty category', es: 'Categoría sin productos' } },
            { file: '04-wire-mobile-09-productos.png', caption: { en: 'Product list', es: 'Listado de productos' } },
            { file: '04-wire-mobile-10-subcategorias.png', caption: { en: 'Subcategories', es: 'Subcategorías' } },
            { file: '04-wire-mobile-11-producto-basico.png', caption: { en: 'New product: basics', es: 'Nuevo producto: básico' } },
            { file: '04-wire-mobile-12-producto-variaciones.png', caption: { en: 'New product: variations and add-ons', es: 'Nuevo producto: variaciones y adicionales' } },
            { file: '04-wire-mobile-13-producto-etiquetas.png', caption: { en: 'New product: tags', es: 'Nuevo producto: etiquetas' } },
            { file: '04-wire-mobile-14-producto-estado.png', caption: { en: 'New product: availability', es: 'Nuevo producto: estado' } },
            { file: '04-wire-mobile-15-ajustes.png', caption: { en: 'Settings', es: 'Ajustes' } },
            { file: '04-wire-mobile-16-punto-de-venta.png', caption: { en: 'Point of sale information', es: 'Datos del punto de venta' } },
            { file: '04-wire-mobile-17-perfil-marca.png', caption: { en: 'Brand profile', es: 'Perfil de marca' } },
            { file: '04-wire-mobile-17a-estilos.png', caption: { en: 'Styles', es: 'Estilos' } },
            { file: '04-wire-mobile-17b-editar-estilo.png', caption: { en: 'Style editor', es: 'Editar estilo' } },
            { file: '04-wire-mobile-18-idiomas.png', caption: { en: 'Languages', es: 'Idiomas' } },
            { file: '04-wire-mobile-19-usuarios.png', caption: { en: 'Users', es: 'Usuarios' } },
            { file: '04-wire-mobile-20-qr-enlace.png', caption: { en: 'QR and link', es: 'QR y enlace' } }
          ],
          tablet: [
            { file: '04-wire-tablet-01-mis-menus.png', caption: { en: 'My menus', es: 'Mis menús' } },
            { file: '04-wire-tablet-02-navegacion.png', caption: { en: 'Side navigation expanded', es: 'Navegación lateral expandida' } },
            { file: '04-wire-tablet-03-nueva-carta.png', caption: { en: 'New menu', es: 'Nueva carta' } },
            { file: '04-wire-tablet-04-horarios.png', caption: { en: 'Edit schedules', es: 'Editar horarios' } },
            { file: '04-wire-tablet-05-menu-vacio.png', caption: { en: 'Empty menu: create the first category', es: 'Menú vacío: crear la primera categoría' } },
            { file: '04-wire-tablet-06-nueva-categoria.png', caption: { en: 'New category', es: 'Nueva categoría' } },
            { file: '04-wire-tablet-07-categoria-creada.png', caption: { en: 'Category created', es: 'Categoría creada' } },
            { file: '04-wire-tablet-08-categoria-vacia.png', caption: { en: 'Empty category', es: 'Categoría sin productos' } },
            { file: '04-wire-tablet-09-productos.png', caption: { en: 'Product list', es: 'Listado de productos' } },
            { file: '04-wire-tablet-10-subcategorias.png', caption: { en: 'Subcategories', es: 'Subcategorías' } },
            { file: '04-wire-tablet-11-producto-basico.png', caption: { en: 'New product: basics', es: 'Nuevo producto: básico' } },
            { file: '04-wire-tablet-12-producto-variaciones.png', caption: { en: 'New product: variations and add-ons', es: 'Nuevo producto: variaciones y adicionales' } },
            { file: '04-wire-tablet-13-producto-etiquetas.png', caption: { en: 'New product: tags', es: 'Nuevo producto: etiquetas' } },
            { file: '04-wire-tablet-14-producto-estado.png', caption: { en: 'New product: availability', es: 'Nuevo producto: estado' } },
            { file: '04-wire-tablet-15-ajustes.png', caption: { en: 'Settings', es: 'Ajustes' } },
            { file: '04-wire-tablet-16-punto-de-venta.png', caption: { en: 'Point of sale information', es: 'Datos del punto de venta' } },
            { file: '04-wire-tablet-17-perfil-marca.png', caption: { en: 'Brand profile', es: 'Perfil de marca' } },
            { file: '04-wire-tablet-17a-estilos.png', caption: { en: 'Styles', es: 'Estilos' } },
            { file: '04-wire-tablet-17b-editar-estilo.png', caption: { en: 'Style editor', es: 'Editar estilo' } },
            { file: '04-wire-tablet-18-idiomas.png', caption: { en: 'Languages', es: 'Idiomas' } },
            { file: '04-wire-tablet-19-usuarios.png', caption: { en: 'Users', es: 'Usuarios' } },
            { file: '04-wire-tablet-20-qr-enlace.png', caption: { en: 'QR and link', es: 'QR y enlace' } }
          ],
          desktop: [
            { file: '04-wire-desktop-01-mis-menus.png', caption: { en: 'My menus', es: 'Mis menús' } },
            { file: '04-wire-desktop-02-navegacion.png', caption: { en: 'Side navigation expanded', es: 'Navegación lateral expandida' } },
            { file: '04-wire-desktop-03-nueva-carta.png', caption: { en: 'New menu', es: 'Nueva carta' } },
            { file: '04-wire-desktop-04-horarios.png', caption: { en: 'Edit schedules', es: 'Editar horarios' } },
            { file: '04-wire-desktop-05-menu-vacio.png', caption: { en: 'Empty menu: create the first category', es: 'Menú vacío: crear la primera categoría' } },
            { file: '04-wire-desktop-06-nueva-categoria.png', caption: { en: 'New category', es: 'Nueva categoría' } },
            { file: '04-wire-desktop-07-categoria-creada.png', caption: { en: 'Category created', es: 'Categoría creada' } },
            { file: '04-wire-desktop-08-categoria-vacia.png', caption: { en: 'Empty category', es: 'Categoría sin productos' } },
            { file: '04-wire-desktop-09-productos.png', caption: { en: 'Product list', es: 'Listado de productos' } },
            { file: '04-wire-desktop-10-subcategorias.png', caption: { en: 'Subcategories', es: 'Subcategorías' } },
            { file: '04-wire-desktop-11-producto-basico.png', caption: { en: 'New product: basics', es: 'Nuevo producto: básico' } },
            { file: '04-wire-desktop-12-producto-variaciones.png', caption: { en: 'New product: variations and add-ons', es: 'Nuevo producto: variaciones y adicionales' } },
            { file: '04-wire-desktop-13-producto-etiquetas.png', caption: { en: 'New product: tags', es: 'Nuevo producto: etiquetas' } },
            { file: '04-wire-desktop-14-producto-estado.png', caption: { en: 'New product: availability', es: 'Nuevo producto: estado' } },
            { file: '04-wire-desktop-15-ajustes.png', caption: { en: 'Settings', es: 'Ajustes' } },
            { file: '04-wire-desktop-16-punto-de-venta.png', caption: { en: 'Point of sale information', es: 'Datos del punto de venta' } },
            { file: '04-wire-desktop-17-perfil-marca.png', caption: { en: 'Brand profile', es: 'Perfil de marca' } },
            { file: '04-wire-desktop-17a-estilos.png', caption: { en: 'Styles', es: 'Estilos' } },
            { file: '04-wire-desktop-17b-editar-estilo.png', caption: { en: 'Style editor', es: 'Editar estilo' } },
            { file: '04-wire-desktop-18-idiomas.png', caption: { en: 'Languages', es: 'Idiomas' } },
            { file: '04-wire-desktop-19-usuarios.png', caption: { en: 'Users', es: 'Usuarios' } },
            { file: '04-wire-desktop-20-qr-enlace.png', caption: { en: 'QR and link', es: 'QR y enlace' } }
          ],
        }
      },
      ia: {
        text: {
          en: 'The architecture is organized around two areas. The menu and products area covers the cover section and the menu administration: categories, subcategories and each product with its cataloguing, price, tags and availability. The settings area gathers the point of sale information, the link and QR code, the brand profile, styles, languages and users.',
          es: 'La arquitectura se organiza en dos grandes áreas. La de carta y productos reúne la portada y la administración de la carta: categorías, subcategorías y cada producto con su catalogación, precio, etiquetas y disponibilidad. La de ajustes agrupa los datos del punto de venta, el enlace y el código QR, el perfil de marca, los estilos, los idiomas y los usuarios.'
        },
        figures: [
          { file: '03-ia-carta-en.svg', fileEs: '03-ia-carta-es.svg', title: { en: 'Menu and products', es: 'Carta y productos' } },
          { file: '03-ia-sistema-en.svg?v=2', fileEs: '03-ia-sistema-es.svg?v=2', width: 950, title: { en: 'Settings', es: 'Ajustes' } }
        ]
      },
      requirements: {
        text: {
          en: 'The requirements define what a business needs to build, manage and share its digital menu. They are grouped here by purpose.',
          es: 'Los requerimientos definen lo que un negocio necesita para construir, administrar y compartir su carta digital. Aquí se agrupan según su propósito.'
        },
        sections: [
          {
            title: { en: 'Menus and categories', es: 'Menús y categorías' },
            items: {
              en: ['Create menus and set their schedules', 'Publish menus or keep them hidden', 'Organize each menu into categories', 'Reorder published menus and the categories within them', 'Group content inside categories as products and product groups'],
              es: ['Crear menús y definir sus horarios', 'Publicar los menús o mantenerlos ocultos', 'Organizar cada menú en categorías', 'Reordenar los menús publicados y sus categorías', 'Incluir dentro de las categorías productos y grupos de productos']
            }
          },
          {
            title: { en: 'Products', es: 'Productos' },
            items: {
              en: ['Edit name, price and description', 'Define variations and add-ons', 'Assign product tags', 'Indicate allergens, spiciness and whether it is unsuitable for certain audiences', 'Mark each product as available or hidden'],
              es: ['Editar nombre, precio y descripción', 'Definir variaciones y adicionales', 'Asignar etiquetas al producto', 'Indicar alérgenos, si es picante y si no es apto para algún público', 'Marcar cada producto como disponible u oculto']
            }
          },
          {
            title: { en: 'Business and brand', es: 'Negocio y marca' },
            items: {
              en: ['Edit the point of sale information', 'Edit the brand profile', 'Create and edit menu styles from the web app', 'Add the languages in which the menu will be available'],
              es: ['Editar los datos del punto de venta', 'Editar el perfil de la marca', 'Crear y editar estilos para las cartas desde la web app', 'Añadir los idiomas en los que estará disponible la carta']
            }
          },
          {
            title: { en: 'Team, sharing and preview', es: 'Equipo, difusión y vista previa' },
            items: {
              en: ['Assign user roles that limit each team member’s functions', 'Export a link and a QR code for the business', 'Preview the menu while building it'],
              es: ['Asignar roles de usuario que limiten las funciones de cada persona del equipo', 'Exportar un enlace y un código QR para el negocio', 'Previsualizar la carta mientras se construye']
            }
          }
        ]
      },
      // Resumen: contexto; "Mi rol" sale del texto de la tarjeta (ux-ui.html)
      resumen: {
        sections: [
          {
            title: { en: 'The company', es: 'La compañía' },
            text: {
              en: 'Wonder Menu is my own product, which I have been working on since September 2026. It is a mobile-first web app to configure, in real time, the menus, products and categories of a food service business.',
              es: 'Wonder Menu es mi propio producto, en el que trabajo desde septiembre de 2026. Es una web app mobile first para configurar en tiempo real los menús, productos y categorías de un establecimiento gastronómico.'
            }
          },
          {
            title: { en: 'What it does', es: 'Qué hace' },
            text: {
              en: 'It helps restaurants, cafés and any food service business have their own QR code and direct link to a hub that shows different kinds of information, according to the needs of each business. Each client decides which modules to add. The MVP is designed to display product menus, along with location, contact details and social media.',
              es: 'Ayuda a restaurantes, cafeterías y cualquier establecimiento del sector gastronómico a tener su propio código QR y enlace directo a un hub donde se puede consultar distinta información, según las necesidades de cada negocio. Cada cliente decide qué módulos incluir. El MVP está pensado para mostrar menús de productos, además de la ubicación, el contacto y las redes sociales.'
            }
          }
        ]
      }
    },
    images: [
      { file: '01-mobile-menus-producto-nuevo-menu.jpg',   caption: 'Mobile — menus list, new product and new menu' },
      { file: '02-mobile-categorias-menu-etiquetas.jpg',   caption: 'Mobile — categories, menu detail and product tags' },
      { file: '03-mobile-estilo.jpg',                      caption: 'Mobile — style editor: colors, cover and shapes' },
      { file: '05-desktop-mis-menus.png',                  caption: 'My menus' },
      { file: '04-desktop-menu-creado.png',                caption: 'Menu created' },
      { file: '07-desktop-editar-horarios.png',            caption: 'Edit schedules' },
      { file: '06-desktop-categoria-cocteles.png',         caption: 'Category and products list' },
      { file: '08-desktop-nuevo-producto.png',             caption: 'New product with live preview' },
    ]
  },

  /* ============================================================
     BRANDING — VISUAL COMMUNICATION DESIGN
     ============================================================ */
  'johanna-borrero-pediatria': {
    folder: 'assets/projects/johanna-borrero-pediatria/',
    images: [
      { file: '01.jpg', caption: 'Cover — brand manual' },
      { file: '02.jpg', caption: 'Contents' },
      { file: '03.jpg', caption: 'Section 01 — The brand' },
      { file: '04.jpg', caption: 'Brand essence — the elephant symbol' },
      { file: '05.jpg', caption: 'Voice and tone' },
      { file: '06.jpg', caption: 'Section 02 — The logo' },
      { file: '07.jpg', caption: 'Anatomy of the brand' },
      { file: '08.jpg', caption: 'Authorized logo versions' },
      { file: '09.jpg', caption: 'Clear space and minimum sizes' },
      { file: '10.jpg', caption: 'Isotype in reduced spaces' },
      { file: '11.jpg', caption: 'Section 03 — Color and typography' },
      { file: '12.jpg', caption: 'Color palette' },
      { file: '13.jpg', caption: 'Typography' },
      { file: '14.jpg', caption: 'Section 04 — Applications' },
      { file: '15.jpg', caption: 'Stationery' },
      { file: '16.jpg', caption: 'Embroidery on coats and uniforms' },
      { file: '17.jpg', caption: 'Office and signage' },
      { file: '18.jpg', caption: 'Digital media' },
      { file: '19.jpg', caption: 'Materials for patients' },
      { file: '20.jpg', caption: 'Section 05 — Incorrect uses' },
      { file: '21.jpg', caption: 'Things never to do' },
      { file: '22.jpg', caption: 'Contact and files' },
    ]
  },

  'eme-al-cubo': {
    folder: 'assets/projects/eme-al-cubo/',
    images: [
      { file: '01.jpg', caption: 'Cover — brand manual' },
      { file: '02.jpg', caption: 'Brand essence — the M-cubed symbol' },
      { file: '03.jpg', caption: 'Logo composition — horizontal and vertical lockups' },
      { file: '04.jpg', caption: 'Authorized color versions' },
      { file: '05.jpg', caption: 'Clear space and minimum sizes' },
      { file: '06.jpg', caption: 'Color palette' },
      { file: '07.jpg', caption: 'Typography' },
      { file: '08.jpg', caption: 'Incorrect uses' },
      { file: '09.jpg', caption: 'Business cards' },
      { file: '10.jpg', caption: 'Brochure' },
      { file: '11.jpg', caption: 'Web and digital' },
      { file: '12.jpg', caption: 'Files and approval' },
    ]
  },

  'st-dukes-distillery': {
    folder: 'assets/projects/st-dukes-distillery/',
    images: [
      { file: '01.jpg', caption: 'Cover — brand manual' },
      { file: '02.jpg', caption: 'The brand — from grass to glass' },
      { file: '03.jpg', caption: 'Lockups — primary, horizontal and symbol only' },
      { file: '04.jpg', caption: 'Approved color versions' },
      { file: '05.jpg', caption: 'Clear space and minimum sizes' },
      { file: '06.jpg', caption: 'Colour palette' },
      { file: '07.jpg', caption: 'Typography' },
      { file: '08.jpg', caption: 'Bottle labels' },
      { file: '09.jpg', caption: 'Glassware, plates and napkins' },
      { file: '10.jpg', caption: 'Venue and bar' },
      { file: '11.jpg', caption: 'Business cards and stationery' },
      { file: '12.jpg', caption: 'Misuse' },
    ]
  },

  'the-tech-guys': {
    folder: 'assets/projects/the-tech-guys/',
    images: [
      { file: '01.jpg', caption: 'Cover — brand manual' },
      { file: '02.jpg', caption: 'The brand — your identity is the key' },
      { file: '03.jpg', caption: 'Lockups — primary, stacked and icon' },
      { file: '04.jpg', caption: 'Approved color versions' },
      { file: '05.jpg', caption: 'Clear space and minimum sizes' },
      { file: '06.jpg', caption: 'Colour palette' },
      { file: '07.jpg', caption: 'Typography' },
      { file: '08.jpg', caption: 'Website' },
      { file: '09.jpg', caption: 'Social banners' },
      { file: '10.jpg', caption: 'Brochure' },
      { file: '11.jpg', caption: 'Business cards and stationery' },
      { file: '12.jpg', caption: 'Misuse' },
    ]
  },

  'jesus-i-know-but-who-are-you': {
    folder: 'assets/projects/jesus-i-know-but-who-are-you/',
    images: [
      { file: '01.jpg', caption: 'Front cover' },
      { file: '02.jpg', caption: 'Front and back cover mockup' },
      { file: '03.jpg', caption: 'Title page and foreword spread' },
    ]
  },

  'mastering-your-ocd': {
    folder: 'assets/projects/mastering-your-ocd/',
    images: [
      { file: '01.jpg', caption: 'Front cover' },
      { file: '02.jpg', caption: 'Title page and table of contents spread' },
      { file: '03.jpg', caption: 'Back cover' },
    ]
  },

  /* ============================================================
     3D — BOOTH DESIGN
     Antes eran proyectos separados, uno por cliente. Ahora son un solo
     proyecto ("Bigjonan Studio") con todos los renders en un mismo
     carrusel. El caption de cada imagen es el nombre del cliente: son
     renders únicos, no hay una secuencia de pantallas que describir.
     ============================================================ */
  'bigjonan-studio': {
    folder: 'assets/projects/booth-design/',
    images: [
      { file: 'aht-fehgra.png', caption: 'AHT & FEHGRA' },
      { file: 'bellizzi.png', caption: 'Bellizzi' },
      { file: 'crexell-01.png', caption: 'Crexell' },
      { file: 'crexell-02.png', caption: 'Crexell' },
      { file: 'desbravador.png', caption: 'Desbravador' },
      { file: 'dosivac.png', caption: 'Dosivac' },
      { file: 'eco-cubiertas.png', caption: 'Eco Cubiertas' },
      { file: 'equipel.png', caption: 'Equipel' },
      { file: 'flexseal.png', caption: 'Flexseal' },
      { file: 'full-assistance.png', caption: 'Full Assistance' },
      { file: 'full-lock.png', caption: 'Full Lock' },
      { file: 'hoteles-mas-verdes.png', caption: 'Hoteles más Verdes' },
      { file: 'izajes.png', caption: 'Izajes' },
      { file: 'mirbla.png', caption: 'Mirbla' },
      { file: 'nutrien.png', caption: 'Nutrien' },
      { file: 'proilde.png', caption: 'Proilde' },
      { file: 'rodizio-campo.png', caption: 'Rodizio Campo' },
      { file: 'salto-grande.png', caption: 'Salto Grande' },
      { file: 'uruguay-natural.png', caption: 'Uruguay Natural' },
      { file: 'vaca-valiente.png', caption: 'Vaca Valiente' },
      { file: 'yamana-gold.png', caption: 'Yamana Gold' },
      { file: 'gallery-1.png', caption: 'Gallery 1' },
      { file: 'gallery-2.png', caption: 'Gallery 2' },
    ]
  },

  /* ============================================================
     3D — PRODUCT MODELING
     ============================================================ */
  'amin-by-idraet': {
    folder: 'assets/projects/product-modeling/',
    images: [
      { file: 'amin-by-idraet-01.png', caption: '' },
      { file: 'amin-by-idraet-02.png', caption: '' },
      { file: 'amin-by-idraet-03.png', caption: '' },
      { file: 'amin-by-idraet-04.png', caption: '' },
    ]
  },
  'idraet-argentina': {
    folder: 'assets/projects/product-modeling/',
    images: [
      { file: 'idraet-argentina-01.png', caption: '' },
      { file: 'idraet-argentina-02.png', caption: '' },
      { file: 'idraet-argentina-03.png', caption: '' },
      { file: 'idraet-argentina-04.png', caption: '' },
      { file: 'idraet-argentina-05.png', caption: '' },
      { file: 'idraet-argentina-06.png', caption: '' },
      { file: 'idraet-argentina-07.png', caption: '' },
      { file: 'idraet-argentina-08.png', caption: '' },
      { file: 'idraet-argentina-09.png', caption: '' },
      { file: 'idraet-argentina-10.png', caption: '' },
      { file: 'idraet-argentina-11.png', caption: '' },
      { file: 'idraet-argentina-12.png', caption: '' },
      { file: 'idraet-argentina-13.png', caption: '' },
      { file: 'idraet-argentina-14.png', caption: '' },
      { file: 'idraet-argentina-15.png', caption: '' },
    ]
  }

};
