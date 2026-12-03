const capsulaRedes = {
    id: 4,
    titulo: "Fundamentos de Direccionamiento IP y Subredes",
    area: "Infraestructura, arquitectura, redes y ciberseguridad",
    duracion: "6 min",
    nivel: "Intermedio",
    formato: "Infografía",
    tags: ["Redes", "IP", "Ciberseguridad"],
    explicacion: "Comprende la estructura de direcciones IPv4, clases de red y el cálculo básico de subredes para la interconexión segura de dispositivos.",
    recursoHtml: `<div class="bg-indigo-50 p-6 rounded-xl border border-indigo-200 text-center">
        <i class="fas fa-network-wired text-5xl text-indigo-700 mb-3"></i>
        <h4 class="font-bold text-slate-800 text-base">Estructura IPv4 /24</h4>
        <p class="text-xs text-slate-600 mt-2 font-mono">Red: 192.168.1.0 | Máscara: 255.255.255.0</p>
    </div>`,
    ejercicioPregunta: "¿Qué máscara de subred corresponde a un prefijo barra /24?",
    opciones: ["255.255.255.0", "255.255.0.0", "255.0.0.0", "255.255.255.255"],
    respuestaCorrecta: 0
};

<div class="p-6 rounded-2xl border-2 text-center shadow-sm" style="background: linear-gradient(135deg, #f3f0ff 0%, #e9e4ff 100%); border-color: #4B3FE2;">
            <p class="text-xs font-bold uppercase tracking-wider" style="color: #4B3FE2;">Infografía · Canva</p>
            <h4 class="font-bold text-base mt-1" style="color: #2E1E8A;">Arquitectura Von Neumann, Ciclo Fetch-Decode-Execute y Memoria</h4>
            <p class="text-xs text-slate-700 mt-2">Bloques de CPU (UC, ALU, Registros), buses del sistema y pirámide de jerarquía de memoria.</p>
            <a href="https://canva.link/d6n57377g5b5wc0" target="_blank" rel="noopener noreferrer"
               class="inline-block mt-3 px-4 py-2 rounded-lg text-xs font-bold text-white" style="background-color: #4B3FE2;">
                Abrir infografía en Canva
            </a>
        </div>`,
    ejercicioPregunta: "En la arquitectura de Von Neumann, ¿dónde se almacenan tanto las instrucciones como los datos en ejecución?",
    opciones: [
        "A) Exclusivamente en la impresora.",
        "B) En la memoria principal.",
        "C) Únicamente en el cable de red."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "💾 ¡Así es! Instrucciones y datos comparten la memoria principal en el modelo Von Neumann.",
    retroalimentacionIncorrecta: "🖨️ ¡Ni la impresora ni el cable! Buscan su lugar en la memoria principal. ¡Inténtalo de nuevo!",
    quiz: [
        {
            pregunta: "En la arquitectura de Von Neumann, ¿dónde se almacenan tanto las instrucciones como los datos en ejecución?",
            opciones: [
                "A) Exclusivamente en la impresora.",
                "B) En la memoria principal.",
                "C) Únicamente en el cable de red."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "💾 ¡Así es! Instrucciones y datos comparten la memoria principal en el modelo Von Neumann.",
            retroalimentacionIncorrecta: "🖨️ ¡Ni la impresora ni el cable! Buscan su lugar en la memoria principal. ¡Inténtalo de nuevo!"
        },
        {
            pregunta: "¿Qué componente dentro de la CPU realiza las operaciones matemáticas y comparaciones lógicas?",
            opciones: [
                "A) La fuente de alimentación.",
                "B) El ventilador del gabinete.",
                "C) La Unidad Aritmético-Lógica (ALU)."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "🧮 ¡Matemática pura! La ALU es la calculadora y juez lógico de la CPU.",
            retroalimentacionIncorrecta: "🌀 El ventilador solo refresca; quien calcula y compara es la ALU. ¡Dale otra oportunidad!"
        },
        {
            pregunta: "¿Cuál es la secuencia básica del ciclo de instrucción en un procesador?",
            opciones: [
                "A) Imprimir, Apagar y Formatear.",
                "B) Buscar (Fetch), Decodificar (Decode) y Ejecutar (Execute).",
                "C) Compilar, Descargar y Borrar."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "⚙️ ¡Ritmo de procesador! Buscar, decodificar y ejecutar: ese es el compás del CPU.",
            retroalimentacionIncorrecta: "🛑 ¡Cuidado, no formatees nada! El ciclo clásico es Fetch, Decode y Execute. ¡Inténtalo de nuevo!"
        },
        {
            pregunta: "¿Qué función cumplen los buses del sistema (datos, direcciones y control)?",
            opciones: [
                "A) Enfriar el procesador mediante líquido.",
                "B) Comunicar y transferir información, ubicaciones y señales entre CPU, memoria y E/S.",
                "C) Traducir nombres de dominio en internet."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "🚌 ¡Todos a bordo! Los buses son las carreteras internas por donde viajan datos, direcciones y señales.",
            retroalimentacionIncorrecta: "🛣️ Los buses transportan señales y datos entre componentes internos. ¡Inténtalo otra vez!"
        },
        {
            pregunta: "En la jerarquía de memoria, ¿qué nivel ofrece mayor velocidad de acceso para el procesador?",
            opciones: [
                "A) Los registros internos y la memoria caché.",
                "B) El disco duro mecánico externo.",
                "C) Una memoria USB."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "🚀 ¡Velocidad luz! Registros y caché están pegaditos al núcleo para responder al instante.",
            retroalimentacionIncorrecta: "💿 Los discos y USB son más lentos que registros y caché. ¡Inténtalo de nuevo!"
        }
    ],
    referencias: [
        {
            titulo: "Stallings, W. (2018). Organización y arquitectura de computadores (10.ª ed.). Pearson Educación.",
            url: "https://www.pearsoneducacion.net/mexico/tienda-online/organizacion-arquitectura-computadores-stallings-7ed-ebook1"
        },
        {
            titulo: "Hennessy, J. L., & Patterson, D. A. (2025). Arquitectura de computadores (7.ª ed.). Morgan Kaufmann.",
            url: "https://shop.elsevier.com/books/computer-architecture/hennessy/978-0-443-15406-5"
        },
        {
            titulo: "Tanenbaum, A. S., & Austin, T. (2022). Organización de computadoras (6.ª ed.). Pearson.",
            url: "https://www.pearson.com/en-us/subject-catalog/p/structured-computer-organization/P200000003183/9780137618446"
        }
    ]
};

const capsulaIntroduccionTIC = {
    id: 21,
    titulo: "Introducción a las TIC: Componentes, Servicios e Impacto Digital",
    area: "Infraestructura, arquitectura, redes y ciberseguridad",
    duracion: "3 a 5 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["TIC", "Hardware", "Software", "Redes", "Datos"],
    explicacion: `Las Tecnologías de la Información y la Comunicación (TIC) integran recursos, herramientas, equipos, programas informáticos, aplicaciones y redes que permiten compilar, procesar, almacenar y transmitir información en múltiples formatos (voz, datos, texto e imágenes).

<br><br><strong>Los cuatro pilares de un ecosistema TIC:</strong> Para que una solución TIC opere de forma integral intervienen el <em>hardware</em> (infraestructura física y dispositivos), el <em>software</em> (sistemas operativos y aplicaciones), las <em>redes de comunicación</em> (conectividad local y global) y los <em>datos</em> (insumo central para generar información y conocimiento). Para estudiantes de primeros semestres, esta visión sistémica ordena las áreas de la carrera; para semestres avanzados, sirve como marco de referencia al diseñar o evaluar soluciones tecnológicas organizacionales.`,
    recursoHtml: `
        <div class="p-6 rounded-2xl border
