const capsulaGestion = {
    id: 6,
    titulo: "Introducción a la Administración de Proyectos TIC",
    area: "Gestión, innovación y administración tecnológica",
    duracion: "7 min",
    nivel: "Inicial",
    formato: "Quiz",
    tags: ["Gestión", "PMBOK", "Scrum"],
    explicacion: "Conoce los fundamentos para planificar, ejecutar y controlar proyectos tecnológicos combinando metodologías predictivas y ágiles.",
    recursoHtml: `<div class="bg-slate-100 p-6 rounded-xl border border-slate-300 text-center">
        <i class="fas fa-chart-line text-5xl text-slate-700 mb-3"></i>
        <h4 class="font-bold text-slate-800 text-base">Ciclo de Vida del Proyecto</h4>
        <p class="text-xs text-slate-600 mt-2">Inicio, Planificación, Ejecución, Monitoreo y Cierre.</p>
    </div>`,
    ejercicioPregunta: "¿Qué metodología ágil utiliza Sprints y tableros Kanban?",
    opciones: ["Scrum", "Cascada (Waterfall)", "PMBOK Tradicional", "Modelo en V"],
    respuestaCorrecta: 0
};

const capsulaTripleRestriccion = {
    "id": 203,
    "titulo": "La triple restricción: alcance, tiempo y costo",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "7 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Administración de proyectos",
        "Alcance",
        "Tiempo",
        "Costo"
    ],
    "explicacion": "Todo proyecto trabaja con límites. Cuánto se va a entregar (alcance), en cuánto tiempo y con qué presupuesto (costo) son tres variables conectadas: si una cambia, casi siempre afecta al menos a otra. A esa relación se le llama triple restricción.\n\nLa cápsula explica cada restricción y por qué no se pueden mover de forma independiente. Por ejemplo, adelantar la fecha de entrega sin recortar alcance suele exigir más recursos y, por tanto, más costo. Incluye un simulador para ver qué pasa cuando el tiempo no alcanza.\n\nTermina con un ejercicio de arrastrar y soltar. Corresponde a Administración de Proyectos y da el vocabulario para negociar cambios con clientes y equipos.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_gestion/triplerestriccion.png\" alt=\"Infografía sobre la triple restricción de un proyecto\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "¿Cuáles son las tres restricciones de un proyecto?",
    "opciones": [
        "Alcance, tiempo y costo",
        "Calidad, riesgo y clientes",
        "Equipo, oficina y herramientas",
        "Planeación, ejecución y cierre"
    ],
    "respuestaCorrecta": 0,
    "imagenPortada": "recursos-visuales/portadas/portada-triple-restriccion.png",
    "imagenAlt": "Triángulo con los tres límites de un proyecto: alcance, tiempo y costo",
    "practicaUrl": "recursos-visuales/visuales_caps_gestion/triple-restriccion.html",
    "referencias": [
        "Farag, A. (2021). <i>1.4 Aspects of project management</i>. En <i>Essentials of project management</i>. eCampusOntario Pressbooks. <a href=\"https://ecampusontario.pressbooks.pub/essentialsofprojectmanagement/chapter/1-4-aspects-of-project-management/\" target=\"_blank\" rel=\"noopener\">https://ecampusontario.pressbooks.pub/essentialsofprojectmanagement/chapter/1-4-aspects-of-project-management/</a>",
        "Moreno Monsalve, N. A., Sánchez Ayala, L. M. y Velosa García, J. D. (2018). <i>Introducción a la gerencia de proyectos: conceptos y aplicación</i>. Ediciones EAN. <a href=\"https://campusvirtual.icap.ac.cr/pluginfile.php/217841/mod_resource/content/4/Introduccion-a-la-gerencia-de-proyectos-conceptos-y-aplicacion-ean.pdf\" target=\"_blank\" rel=\"noopener\">https://campusvirtual.icap.ac.cr/pluginfile.php/217841/mod_resource/content/4/Introduccion-a-la-gerencia-de-proyectos-conceptos-y-aplicacion-ean.pdf</a>",
        "Quirós Espinoza, P. (2024). <i>Contenido temático Gerencia de Ejecución de Proyectos</i> [Material de curso, Maestría en Gerencia de Proyectos para el Desarrollo, VI Promoción]. Instituto Centroamericano de Administración Pública. <a href=\"https://campusvirtual.icap.ac.cr/pluginfile.php/224939/mod_resource/content/1/Modulo%201%20complementando%20la%20Triple%20Restricci%C3%B3n.pdf\" target=\"_blank\" rel=\"noopener\">https://campusvirtual.icap.ac.cr/pluginfile.php/224939/mod_resource/content/1/Modulo%201%20complementando%20la%20Triple%20Restricci%C3%B3n.pdf</a>"
    ]
};

const capsulaModelosIngresos = {
    "id": 204,
    "titulo": "¿Cómo gana dinero una app? Modelos de ingresos digitales",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "9 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Economía digital",
        "Modelos de ingresos",
        "Freemium",
        "Aplicaciones"
    ],
    "explicacion": "Una app puede ser gratuita para quien la descarga y aun así ser un negocio. La diferencia está en su modelo de ingresos, es decir, en la forma en que la empresa obtiene dinero con su producto o servicio.\n\nLa cápsula describe cinco modelos: suscripción, freemium, publicidad, comisión y pago único. Cada uno se explica con ejemplos de apps conocidas. Incluye un cálculo de ingresos con un modelo freemium y una actividad para clasificar apps reales.\n\nCierra con un ejercicio de arrastrar y soltar. Se relaciona con Economía Digital y con Aplicaciones y su Impacto Comercial, y ayuda a analizar cómo se sostiene económicamente un producto digital.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_gestion/modelosingresos.png\" alt=\"Infografía sobre los modelos de ingresos digitales\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "¿Qué modelo cobra una cuota recurrente por seguir usando el servicio?",
    "opciones": [
        "Publicidad",
        "Suscripción",
        "Comisión",
        "Pago único"
    ],
    "respuestaCorrecta": 1,
    "imagenPortada": "recursos-visuales/portadas/portada-modelos-ingresos.png",
    "imagenAlt": "Teléfono junto a cinco modelos de ingresos: suscripción, freemium, publicidad, comisión y pago único",
    "practicaUrl": "recursos-visuales/visuales_caps_gestion/modelos-ingresos.html",
    "referencias": [
        "Raisinghani, M. S. (2025). <i>Foundations of information systems</i>. OpenStax. <a href=\"https://openstax.org/books/foundations-information-systems/pages/2-3-digital-business-models\" target=\"_blank\" rel=\"noopener\">https://openstax.org/books/foundations-information-systems/pages/2-3-digital-business-models</a>",
        "Shopify en español. (2025, 3 de diciembre). <i>Modelos de ingresos: cómo elegir el mejor para tu negocio</i>. Shopify. <a href=\"https://www.shopify.com/es/blog/modelos-de-ingresos\" target=\"_blank\" rel=\"noopener\">https://www.shopify.com/es/blog/modelos-de-ingresos</a>"
    ]
};

const capsulaMatrizEisenhower = {
    "id": 205,
    "titulo": "Matriz de Eisenhower: priorizar lo urgente y lo importante",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "9 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Administración del tiempo",
        "Priorización",
        "Productividad"
    ],
    "explicacion": "Cuando todo parece urgente, es difícil decidir por dónde empezar. La matriz de Eisenhower ayuda a ordenar las tareas con dos preguntas: ¿es urgente? y ¿es importante?\n\nLas respuestas dejan cuatro cuadrantes: lo urgente e importante se hace primero; lo importante pero no urgente se programa; lo urgente pero poco importante se delega; y lo que no es urgente ni importante se elimina. La cápsula muestra cada cuadrante con ejemplos de la vida académica y laboral.\n\nIncluye un ejercicio de arrastrar y soltar y una actividad para armar tu propia matriz. Corresponde a Habilidades Gerenciales y sirve para organizar entregas, proyectos y tiempo personal.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_gestion/matrizeisenhower.png\" alt=\"Infografía de la matriz de Eisenhower\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "¿Qué hacer con una tarea urgente e importante?",
    "opciones": [
        "Programarla para después",
        "Hacerla primero",
        "Eliminarla",
        "Delegarla siempre"
    ],
    "respuestaCorrecta": 1,
    "imagenPortada": "recursos-visuales/portadas/portada-matriz-eisenhower.png",
    "imagenAlt": "Matriz de dos por dos con los cuadrantes hacer, programar, delegar y eliminar",
    "practicaUrl": "recursos-visuales/visuales_caps_gestion/matriz-eisenhower.html",
    "referencias": [
        "TechTarget. (s. f.). <i>Eisenhower matrix</i>. <a href=\"https://www.techtarget.com/whatis/definition/Eisenhower-Matrix\" target=\"_blank\" rel=\"noopener\">https://www.techtarget.com/whatis/definition/Eisenhower-Matrix</a>",
        "Tronier, R. (2026, 9 de julio). <i>The Eisenhower matrix: How to prioritize your to-do list [2026]</i>. Asana. <a href=\"https://asana.com/resources/eisenhower-matrix\" target=\"_blank\" rel=\"noopener\">https://asana.com/resources/eisenhower-matrix</a>"
    ]
};

const capsulaRutaCritica = {
    "id": 208,
    "titulo": "Ruta crítica: qué actividades fijan la fecha final",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Ruta crítica",
        "CPM",
        "Holgura",
        "Administración de proyectos",
        "Gestión"
    ],
    "explicacion": "Toda persona que coordina un proyecto necesita saber cuáles actividades pueden esperar y cuáles no. La ruta crítica responde esa pregunta: es la secuencia más larga de actividades que dependen unas de otras, y su duración es el tiempo mínimo en que el proyecto puede terminar.\n\nEsta cápsula explica el método con un ejemplo de cuatro actividades. Se calcula la duración de cada camino, se elige el más largo y se identifican las actividades con holgura, es decir, las que pueden retrasarse sin afectar la entrega. Las actividades de la ruta crítica no tienen holgura, por lo que cualquier atraso en ellas mueve la fecha final.\n\nDespués del contenido hay un ejercicio de arrastrar y soltar con cuatro descripciones y seis fichas, dos de ellas distractores. Está pensada para la materia de Administración de Proyectos y sirve como base para planear cronogramas y priorizar el trabajo del equipo.",
    "imagenPortada": "recursos-visuales/portadas/portada-ruta-critica.png",
    "imagenAlt": "Diagrama de red de cuatro actividades con la ruta crítica resaltada en dorado",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_gestion/ruta-critica-infografia.png\" alt=\"Infografía: Ruta crítica: qué actividades fijan la fecha final\" class=\"w-full rounded-xl border border-slate-200\">",
    "practicaUrl": "recursos-visuales/visuales_caps_gestion/ruta-critica.html",
    "ejercicioPregunta": "Secuencia más larga de actividades dependientes; fija la duración mínima del proyecto.",
    "opciones": [
        "Holgura total",
        "Ruta crítica",
        "Dependencia",
        "Termina 2 días tarde"
    ],
    "respuestaCorrecta": 1,
    "referencias": [
        "Low, G. (2026, 9 de junio). <i>Método de la ruta crítica: Cálculos, ejemplos y pasos</i>. The Digital Project Manager. <a href=\"https://thedigitalprojectmanager.com/es/sin-categorizar/metodo-ruta-critica/\" target=\"_blank\" rel=\"noopener\">https://thedigitalprojectmanager.com/es/sin-categorizar/metodo-ruta-critica/</a>",
        "Team Asana. (2026, 21 de julio). <i>Cómo utilizar el método de la ruta crítica en la gestión de proyectos</i>. Asana. <a href=\"https://asana.com/es/resources/critical-path-method\" target=\"_blank\" rel=\"noopener\">https://asana.com/es/resources/critical-path-method</a>"
    ]
};

const capsulaGobiernoTI = {
    "id": 209,
    "titulo": "Gobierno de TI: quién decide sobre la tecnología",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Gobierno de TI",
        "COBIT",
        "ITIL",
        "Alineación estratégica",
        "Gestión"
    ],
    "explicacion": "Una organización puede comprar mucha tecnología y aun así no obtener beneficios si nadie define quién decide, con qué criterios y quién responde por los resultados. El gobierno de TI resuelve ese problema: es el sistema que asigna decisiones y responsabilidades para que la tecnología apoye los objetivos del negocio.\n\nLa cápsula distingue entre gobierno (dirigir y supervisar) y gestión (ejecutar y operar), y presenta tres marcos de referencia: COBIT, de ISACA, que alinea los objetivos de TI con los del negocio; ITIL, enfocado en servicios; e ISO/IEC 38500, un estándar de gobierno. Incluye un ejemplo de una decisión de inversión en un sistema nuevo.\n\nAl final hay un ejercicio de arrastrar y soltar con cuatro descripciones y seis fichas, dos de ellas distractores. Corresponde al Seminario de Gobierno de Tecnologías de la Información y da el vocabulario básico para leer documentos de políticas y auditorías de TI.",
    "imagenPortada": "recursos-visuales/portadas/portada-gobierno-de-ti.png",
    "imagenAlt": "Esquema con el gobierno de TI y la gestión de TI conectados con los objetivos del negocio",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_gestion/gobierno-de-ti-infografia.png\" alt=\"Infografía: Gobierno de TI: quién decide sobre la tecnología\" class=\"w-full rounded-xl border border-slate-200\">",
    "practicaUrl": "recursos-visuales/visuales_caps_gestion/gobierno-de-ti.html",
    "ejercicioPregunta": "Define quién toma las decisiones tecnológicas y quién responde por ellas.",
    "opciones": [
        "COBIT",
        "Gestión de TI",
        "ITIL",
        "Gobierno de TI"
    ],
    "respuestaCorrecta": 3,
    "referencias": [
        "Atlassian. (s. f.). <i>¿Qué es la gobernanza de TI? Principios clave y cómo funciona</i>. <a href=\"https://www.atlassian.com/es/itsm/it-governance\" target=\"_blank\" rel=\"noopener\">https://www.atlassian.com/es/itsm/it-governance</a>",
        "White, S. K. (2023, 12 de junio). <i>COBIT, un marco para la alineación y la gobernanza</i>. CIO. <a href=\"https://www.cio.com/article/1314368/cobit-un-marco-para-la-alineacion-y-la-gobernanza.html\" target=\"_blank\" rel=\"noopener\">https://www.cio.com/article/1314368/cobit-un-marco-para-la-alineacion-y-la-gobernanza.html</a>"
    ]
};

const capsulaInnovacion = {
    "id": 210,
    "titulo": "Innovación disruptiva vs. incremental",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Innovación",
        "Disruptiva",
        "Incremental",
        "Christensen",
        "Gestión"
    ],
    "explicacion": "Cuando se habla de innovación, casi todo se llama «disruptivo». Sin embargo, la teoría de Clayton Christensen distingue entre dos caminos muy distintos: la innovación sostenida, que mejora lo que ya existe para los clientes principales, y la disruptiva, que empieza en segmentos desatendidos con algo más simple y barato.\n\nLa cápsula explica cada una, ofrece una pregunta práctica para distinguirlas (dónde empieza la innovación) y la ilustra con Netflix, que desplazó a Blockbuster, y con Uber, que según Christensen no es disruptivo. También advierte que el término suele usarse de forma incorrecta.\n\nEl ejercicio final es de arrastrar y soltar: cuatro descripciones y seis fichas, dos de ellas distractores. Se vincula con la materia de Gestión e Innovación Tecnológica y ayuda a analizar con criterio las estrategias de empresas de tecnología.",
    "imagenPortada": "recursos-visuales/portadas/portada-innovacion-disruptiva.png",
    "imagenAlt": "Gráfica con una línea de innovación sostenida y una disruptiva que sube hasta alcanzar el mercado principal",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_gestion/innovacion-disruptiva-infografia.png\" alt=\"Infografía: Innovación disruptiva vs. incremental\" class=\"w-full rounded-xl border border-slate-200\">",
    "practicaUrl": "recursos-visuales/visuales_caps_gestion/innovacion-disruptiva.html",
    "ejercicioPregunta": "Mejora de un producto existente para los clientes más rentables.",
    "opciones": [
        "Netflix",
        "Innovación disruptiva",
        "Innovación sostenida",
        "Uber"
    ],
    "respuestaCorrecta": 2,
    "referencias": [
        "Christensen, C. M., Raynor, M. E. y McDonald, R. (2015). What is disruptive innovation? <i>Harvard Business Review, 93</i>(12), 44-53. <a href=\"https://hbr.org/2015/12/what-is-disruptive-innovation\" target=\"_blank\" rel=\"noopener\">https://hbr.org/2015/12/what-is-disruptive-innovation</a>",
        "Hutt, R. (2016, 25 de junio). <i>What is disruptive innovation?</i> World Economic Forum. <a href=\"https://www.weforum.org/stories/2016/06/what-is-disruptive-innovation/\" target=\"_blank\" rel=\"noopener\">https://www.weforum.org/stories/2016/06/what-is-disruptive-innovation/</a>"
    ]
};

