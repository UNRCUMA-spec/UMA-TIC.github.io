const capsulaProgramacion = {
    id: 2,
    titulo: "Introducción a Arreglos Unidimensionales (Vectores) en C++",
    area: "Programación y desarrollo de software",
    duracion: "7 min",
    nivel: "Intermedio",
    formato: "Video",
    tags: ["C++", "Estructuras de Datos", "Programación"],
    explicacion: "Los arreglos permiten almacenar múltiples elementos del mismo tipo de forma contigua en memoria. Aprende su sintaxis, declaración e iteración básica con bucles for.",
    recursoHtml: `<div class="bg-slate-900 text-slate-100 p-6 rounded-xl shadow-inner font-mono text-xs">
        <div class="flex items-center justify-between pb-3 border-b border-slate-700 mb-3 text-slate-400">
            <span>ejemplo_vector.cpp</span>
            <span>C++17</span>
        </div>
        <pre class="overflow-x-auto text-emerald-400"><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int numeros[5] = {10, 20, 30, 40, 50};
    for(int i = 0; i &lt; 5; i++) {
        cout &lt;&lt; numeros[i] &lt;&lt; endl;
    }
    return 0;
}</code></pre>
    </div>`,
    ejercicioPregunta: "¿Cuál es el índice del primer elemento en un arreglo en C++?",
    opciones: ["1", "-1", "0", "Depende del tamaño"],
    respuestaCorrecta: 2
};
const capsulaQuéesVisualStudioCode= {
    id: 8,
    titulo: "¿Qué es Visual Studio Code?",
    area: "Programación y desarrollo de software",
    duracion: "5 min",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["VSCode", "Programacion", "EditorDeCodigo", "Extensiones",           "DesarrolloSoftware"],
    explicacion: `Visual Studio Code (VS Code) es un editor de código gratuito y multiplataforma de Microsoft, disponible para Windows, macOS y Linux. A diferencia de un entorno que incluye obligatoriamente todas las herramientas de compilación, VS Code se amplía con extensiones y con las herramientas instaladas para cada lenguaje. Por eso puede usarse en proyectos de Python, C++, JavaScript y muchos otros sin quedar limitado a uno solo.

<br><br><strong>Elementos de la interfaz:</strong> El Explorador permite recorrer los archivos de la carpeta abierta; el editor muestra y modifica el código; la terminal integrada ejecuta comandos; y la vista de Control de código fuente facilita revisar cambios de Git. La paleta de comandos permite buscar acciones sin recordar en qué menú se encuentran.

<br><strong>Extensiones e IntelliSense:</strong> Las extensiones agregan funciones para un lenguaje o tarea, como resaltado de sintaxis, autocompletado, formato y depuración. IntelliSense ofrece sugerencias y ayuda contextual mientras escribes, pero no sustituye la comprensión del código ni instala necesariamente todas las herramientas externas que requiere el proyecto.

<br><strong>Python y sus entornos:</strong> Instala Python en el equipo, agrega la extensión de Python en VS Code y selecciona el intérprete correcto para la carpeta del proyecto. Un entorno virtual mantiene las dependencias de ese proyecto separadas de las de otros. Si aparece <code>ModuleNotFoundError</code> aunque instalaste un paquete, verifica que el intérprete activo sea el mismo entorno donde se instaló.

<br><strong>Depuración:</strong> Un punto de interrupción (breakpoint) pausa el programa en una línea. Desde Ejecutar y depurar puedes avanzar paso a paso, observar los valores de variables y localizar dónde cambia el estado del programa. La terminal, en cambio, muestra la salida y los errores de ejecución.`,
    ejemploResuelto: {
        titulo: "Ejecuta y depura un programa pequeño",
        pasos: [
            "Abre en VS Code la carpeta del proyecto para que el editor detecte sus archivos y configuración.",
            "Instala la extensión de Python y selecciona el intérprete instalado o el entorno virtual del proyecto.",
            "Crea main.py y escribe el ejemplo de código.",
            "Ejecuta el archivo en la terminal integrada. Después, coloca un breakpoint en la línea de impresión e inicia Ejecutar y depurar."
        ],
        codigo: 'mensaje = "Hola, mundo"\nprint(mensaje)',
        resultado: "La terminal muestra Hola, mundo. Al depurar, el programa se pausa en el breakpoint y puedes inspeccionar el valor de mensaje."
    },
    ideasClave: [
        "VS Code es un editor ampliable; las extensiones agregan soporte y herramientas para cada lenguaje.",
        "El intérprete seleccionado debe coincidir con el entorno donde instalaste las dependencias.",
        "Los breakpoints pausan la ejecución para revisar variables y avanzar paso a paso."
    ],
    retoAplicacion: {
        pregunta: "Instalaste un paquete de Python, pero el programa aún muestra ModuleNotFoundError. ¿Qué revisarías antes de reinstalarlo?",
        respuesta: "Comprueba qué intérprete está seleccionado en VS Code y si corresponde al entorno donde instalaste el paquete. También verifica que el paquete esté instalado en ese entorno."
    },
    descripcionRecurso: "Interfaz de VS Code con el Explorador a la izquierda, el editor de código al centro y la terminal integrada en la parte inferior.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/1.2.2.-interfaz-vscode-imagen.png"
         alt="Interfaz de VS Code con explorador de archivos, editor de código y terminal integrada">`,
    videoId: "TbzrOz8HbFM",
    videoTitulo: "Curso de Visual Studio Code desde CERO (Completo) — Soy Dalto",
    ejercicioPregunta: 
        "¿Cuál de las siguientes opciones describe mejor la ventaja operativa de Visual Studio Code frente a editores de texto básicos como el Bloc de Notas?",
    opciones: [
        "A) Está atado a un único lenguaje de programación propietario e incompatible con otras plataformas",
        "B) Solo funciona en computadoras con hardware muy avanzado y requiere una licencia de pago corporativa.", 
        "C) Su capacidad de potenciar el flujo de trabajo mediante extensiones, autocompletado inteligente (IntelliSense) y una terminal integrada.", 
        "D) Es un sistema operativo diseñado exclusivamente para la creación de bases de datos."
        ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "¡Correcto! VS Code va más allá del texto plano; su arquitectura basada en extensiones permite adaptar el editor a cualquier lenguaje, mientras que herramientas integradas como la terminal y el autocompletado lo convierten en un entorno escalable y productivo, manteniendo un rendimiento ligero, gratuito y multiplataforma.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo. Piensa en las herramientas que VS Code ofrece además de editar texto.",
    quiz: [
        {
            pregunta: "En un proyecto Python, necesitas ejecutar `main.py` y depurar errores sin salir del editor. ¿Qué flujo de trabajo es el más adecuado en VS Code?",
            opciones: [
                "A) Instalar la extensión de Python, seleccionar el intérprete del proyecto y ejecutar o depurar el archivo.",
                "B) Cambiar la extensión del archivo a .html.",
                "C) Instalar una extensión de formato para CSS.",
                "D) Abrir el archivo como texto sin formato."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La extensión de Python y el intérprete seleccionado permiten ejecutar y depurar el proyecto con el entorno que realmente utiliza.",
            retroalimentacionIncorrecta: "Revisa cómo VS Code configura el soporte del lenguaje y el intérprete del proyecto."
        },
        {
            pregunta: "Al ejecutar el proyecto, aparece `ModuleNotFoundError`, aunque instalaste el paquete requerido. ¿Qué deberías revisar primero?",
            opciones: [
                "A) Si VS Code tiene seleccionado el mismo intérprete o entorno virtual donde instalaste el paquete.",
                "B) Si el nombre de la carpeta del proyecto está en mayúsculas.",
                "C) Si el archivo tiene un tema de color instalado.",
                "D) Si el paquete aparece en la lista de extensiones de temas."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! El paquete puede estar instalado en otro entorno; selecciona en VS Code el intérprete asociado al proyecto.",
            retroalimentacionIncorrecta: "Comprueba qué intérprete está activo y en qué entorno instalaste el paquete."
        },
        {
            pregunta: "Quieres detener el programa en una línea específica y revisar el valor de una variable. ¿Qué herramienta de VS Code debes usar?",
            opciones: [
                "A) El formato automático del documento.",
                "B) El minimapa del editor.",
                "C) Un punto de interrupción (breakpoint) y la vista Ejecutar y depurar.",
                "D) El cambio de tema de color."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! Un breakpoint pausa la ejecución y permite inspeccionar variables desde la vista de depuración.",
            retroalimentacionIncorrecta: "Busca la herramienta que pausa la ejecución para inspeccionar el estado del programa."
        }
    ],
    referencias: [
        {
            titulo: "Microsoft. Documentación de Visual Studio Code.",
            url: "https://code.visualstudio.com/docs"
        },
        {
            titulo: "Soy Dalto. Curso de Visual Studio Code desde CERO (video en español).",
            url: "https://www.youtube.com/watch?v=TbzrOz8HbFM"
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Prepara y depura un proyecto Python",
        instrucciones: "Ordena el flujo de trabajo para abrir un proyecto, ejecutarlo y depurarlo en VS Code.",
        items: [
            { id: "run", texto: "Ejecuta main.py y revisa la salida en la terminal." },
            { id: "select-interpreter", texto: "Selecciona el intérprete de Python del proyecto." },
            { id: "create-file", texto: "Crea main.py y escribe el programa." },
            { id: "debug", texto: "Coloca un breakpoint e inicia la depuración." },
            { id: "open-folder", texto: "Abre la carpeta del proyecto en VS Code." }
        ],
        respuestaCorrecta: ["open-folder", "select-interpreter", "create-file", "run", "debug"]
    },
    actividadInteractiva: {
        instrucciones: "Crea un archivo llamado saludo.py en un proyecto de prueba, escribe un programa que imprima Hola, mundo, ejecútalo desde VS Code y coloca un punto de interrupción en la línea de impresión.",
        solucion: "Selecciona el intérprete de Python del proyecto, usa Ejecutar archivo de Python en terminal y después inicia la depuración con el breakpoint para inspeccionar la ejecución."
    }
};
 
const capsulaCondicionales = {
    "id": 201,
    "titulo": "Condicionales (if / else)",
    "area": "Programación y desarrollo de software",
    "duracion": "8 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Python",
        "Condicionales",
        "Programación"
    ],
    "explicacion": "Un programa necesita tomar decisiones: mostrar un mensaje u otro, aprobar o rechazar un dato, elegir un camino según lo que escribe la persona. Los condicionales hacen eso posible: ejecutan un bloque de código solo cuando se cumple una condición y otro cuando no se cumple.\n\nLa cápsula presenta la sintaxis de if, elif y else en Python y los operadores de comparación, como == para comprobar igualdad. Se apoya en ejemplos cortos para ver qué bloque se ejecuta en cada caso.\n\nDespués del contenido hay un ejercicio de arrastrar y soltar para relacionar cada situación con su respuesta. Es un tema base para cualquier materia de programación, porque casi todos los programas toman decisiones.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_programacion/condicionales.png\" alt=\"Infografía sobre condicionales if y else\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "¿Qué operador se usa para comprobar si dos valores son iguales?",
    "opciones": [
        "=",
        "==",
        "!=",
        "=>"
    ],
    "respuestaCorrecta": 1,
    "imagenPortada": "recursos-visuales/portadas/portada-condicionales.png",
    "imagenAlt": "Diagrama de una decisión: si se cumple la condición se ejecuta if; si no, else",
    "practicaUrl": "recursos-visuales/visuales_caps_programacion/condicionales.html",
    "referencias": [
        "González Villa, J. y Lázaro Urrutia, D. (s. f.). <i>Tema 3. Ramificación e iteración</i> [Material de clase, asignatura Programación G1962]. OCW Universidad de Cantabria. <a href=\"https://ocw.unican.es/pluginfile.php/3551/course/section/3178/3_RamificacionIteracion.pdf\" target=\"_blank\" rel=\"noopener\">https://ocw.unican.es/pluginfile.php/3551/course/section/3178/3_RamificacionIteracion.pdf</a>",
        "Python Software Foundation. (s. f.). <i>4. More control flow tools</i>. En <i>The Python tutorial</i> (Python 3.15.2 documentation). <a href=\"https://docs.python.org/3/tutorial/controlflow.html\" target=\"_blank\" rel=\"noopener\">https://docs.python.org/3/tutorial/controlflow.html</a>"
    ]
};
const capsulaTiposDatos = {
    "id": 206,
    "titulo": "Variables y tipos de datos",
    "area": "Programación y desarrollo de software",
    "duracion": "7 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Python",
        "Variables",
        "Tipos de datos",
        "Programación"
    ],
    "explicacion": "Cada dato que usa un programa tiene un tipo, y ese tipo determina qué se puede hacer con él. No es lo mismo sumar dos números que unir dos textos. Una variable es un nombre que guarda un dato para poder usarlo después.\n\nLa cápsula presenta los cuatro tipos básicos en Python: texto (cadena), entero, decimal (flotante) y booleano (verdadero o falso), cada uno con ejemplos. Muestra cómo reconocer el tipo de un valor a partir de cómo se escribe.\n\nAl final hay un ejercicio de arrastrar y soltar: se relaciona cada tipo con su ejemplo. Es un tema inicial para programación, útil antes de ver operaciones, condicionales o funciones.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_programacion/tiposdedatos.png\" alt=\"Infografía sobre variables y tipos de datos\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "¿Qué tipo de dato representa 3.14?",
    "opciones": [
        "Texto (String)",
        "Entero (Integer)",
        "Decimal (Float)",
        "Booleano (Boolean)"
    ],
    "respuestaCorrecta": 2,
    "imagenPortada": "recursos-visuales/portadas/portada-tipos-de-datos.png",
    "imagenAlt": "Cuatro cajas con ejemplos de texto, entero, decimal y booleano",
    "practicaUrl": "recursos-visuales/visuales_caps_programacion/tipos-de-datos.html",
    "referencias": [
        "Python Software Foundation. (s. f.). <i>3. An informal introduction to Python</i>. En <i>The Python tutorial</i> (Python 3.15.2 documentation). <a href=\"https://docs.python.org/3/tutorial/introduction.html\" target=\"_blank\" rel=\"noopener\">https://docs.python.org/3/tutorial/introduction.html</a>",
        "van Rossum, G. (2002). <i>PEP 285 – Adding a bool type</i>. Python Software Foundation. <a href=\"https://peps.python.org/pep-0285/\" target=\"_blank\" rel=\"noopener\">https://peps.python.org/pep-0285/</a>"
    ]
};

const capsulaGitGithub = {
    id: 301,
    titulo: "Git y GitHub: Control de Versiones",
    area: "Programación y desarrollo de software",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "GitHub", "ControlDeVersiones", "TrabajoColaborativo", "Repositorios"],
    explicacion: `Cuando un proyecto cambia con el tiempo, es importante saber qué se modificó, cuándo y por quién, y poder recuperar una versión anterior. Git registra ese historial y ayuda a que varias personas trabajen sin tener que intercambiar copias manuales de todos los archivos.

<br><br>Aunque suelen confundirse, Git y GitHub cumplen funciones complementarias en el ciclo de vida del desarrollo de software:

<br><strong>¿Qué es Git?</strong> Es un sistema de control de versiones distribuido que se instala en tu computadora. Un repositorio Git contiene los archivos del proyecto y su historial de commits. Cada commit registra una versión y un mensaje que resume los cambios; el historial se guarda localmente y no requiere conexión a GitHub.

<br><strong>¿Qué es GitHub?</strong> Es una plataforma en la nube que aloja repositorios Git remotos. Permite compartir el proyecto, revisar contribuciones mediante Pull Requests, informar problemas y coordinar el trabajo; GitHub no reemplaza a Git, sino que ofrece servicios alrededor de los repositorios.

<br><strong>Flujo básico de trabajo:</strong> Primero editas archivos en tu carpeta de trabajo. <code>git status</code> muestra qué cambió; <code>git add archivo</code> selecciona los cambios para el siguiente commit; <code>git commit -m "mensaje"</code> guarda esa selección en el historial local; y <code>git push</code> envía los commits a un repositorio remoto, por ejemplo, en GitHub. <code>git add</code> por sí solo no guarda un commit ni sube archivos a la nube.

<br><strong>Obtener cambios y colaborar:</strong> <code>git clone URL</code> crea una copia local de un repositorio remoto. Después, <code>git pull</code> trae e integra cambios del remoto en la rama actual. Antes de trabajar en equipo conviene actualizar la rama y revisar el estado para no confundir cambios locales con los recibidos.

<br><strong>Ramificaciones (branches):</strong> Una rama es una línea de trabajo independiente. Puedes crear una para una mejora, hacer commits allí y, cuando esté lista, integrarla a la rama principal. Esto reduce el riesgo de modificar directamente una versión estable. Los commits, ramas y mensajes claros también facilitan revisar o deshacer cambios de manera controlada.`,
    ejemploResuelto: {
        titulo: "Publica un cambio de README en GitHub",
        pasos: [
            "Desde la carpeta del repositorio, revisa qué archivos cambiaron y confirma que estás en la rama que quieres publicar.",
            "Agrega solo README.md al área de preparación.",
            "Crea un commit con un mensaje breve y descriptivo.",
            "Envía el commit a la misma rama del remoto."
        ],
        codigo: 'git status\n' +
            'git add README.md\n' +
            'git commit -m "Actualiza README"\n' +
            'git push origin mi-rama',
        resultado: "El commit queda guardado en el historial local y git push lo comparte en la rama mi-rama del remoto origin. Cambia ese nombre si tu rama tiene otro nombre."
    },
    ideasClave: [
        "Git registra versiones en el repositorio local; GitHub aloja una copia remota para colaborar.",
        "git add prepara cambios, git commit los guarda localmente y git push los publica en el remoto.",
        "Las ramas aíslan el trabajo para no modificar directamente la versión principal."
    ],
    retoAplicacion: {
        pregunta: "Creaste un commit, pero tu equipo todavía no lo ve en GitHub. ¿Qué parte del flujo falta y qué revisarías antes?",
        respuesta: "El commit solo se guardó localmente. Revisa la rama actual y el remoto con git status y git remote -v; después publica esa rama con git push."
    },
    descripcionRecurso: "Flujo de un archivo desde el directorio de trabajo, al área de preparación, al repositorio local y finalmente al remoto de GitHub.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/flujo-git-github.png"
         alt="Flujo de trabajo de Git: directorio, área de preparación, commit local y repositorio remoto">`,
    videoId: "jGehuhFhtnE",
    videoTitulo: "¿Qué es Git y cómo funciona? — EDteam",
    ejercicioPregunta: "Guardaste tus cambios con git commit y quieres compartirlos en GitHub. ¿Qué comando debes usar?",
    opciones: [
        "A) git clone",
        "B) git pull",
        "C) git push",
        "D) git init"
    ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "¡Correcto! git push envía los commits locales al repositorio remoto para compartirlos con el equipo.",
    retroalimentacionIncorrecta: "git clone descarga un repositorio y git pull recibe cambios; para enviar tus commits usa git push.",
    quiz: [
        {
            pregunta: "Guardaste tus cambios con git commit y quieres compartirlos en GitHub. ¿Qué comando debes usar?",
            opciones: [
                "A) git clone",
                "B) git pull",
                "C) git push",
                "D) git init"
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! git push envía los commits locales al repositorio remoto para compartirlos con el equipo.",
            retroalimentacionIncorrecta: "git clone descarga un repositorio y git pull recibe cambios; para enviar tus commits usa git push."
        },
        {
            pregunta: "¿Cuál es la diferencia principal entre Git y GitHub?",
            opciones: [
                "A) Git es una plataforma web y GitHub es un editor de código.",
                "B) Git controla versiones localmente y GitHub aloja repositorios Git para colaborar en la nube.",
                "C) Git y GitHub son dos nombres del mismo comando.",
                "D) GitHub reemplaza la necesidad de guardar cambios con Git."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Git registra el historial de versiones; GitHub aloja repositorios Git y facilita la colaboración remota.",
            retroalimentacionIncorrecta: "Recuerda: Git es el sistema de control de versiones; GitHub es una plataforma que hospeda repositorios."
        },
        {
            pregunta: "¿Qué hace git add README.md antes de crear un commit?",
            opciones: [
                "A) Prepara el archivo para incluirlo en el siguiente commit.",
                "B) Envía el archivo directamente a GitHub.",
                "C) Borra el historial del repositorio.",
                "D) Descarga la última versión del repositorio remoto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! git add coloca los cambios seleccionados en el área de preparación para el siguiente commit.",
            retroalimentacionIncorrecta: "git add prepara cambios localmente; no los envía al remoto ni los confirma por sí solo."
        },
        {
            pregunta: "Después de preparar los cambios con git add, ¿qué comando guarda una nueva versión en el historial local?",
            opciones: [
                "A) git push",
                "B) git commit",
                "C) git clone",
                "D) git fetch"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! git commit registra los cambios preparados en el historial local.",
            retroalimentacionIncorrecta: "El comando que crea una entrada en el historial local es git commit."
        },
        {
            pregunta: "Quieres desarrollar una mejora sin alterar directamente la rama principal. ¿Qué recurso de Git te ayuda?",
            opciones: [
                "A) El archivo README.",
                "B) Una rama (branch) independiente.",
                "C) El comando git push --force.",
                "D) Una copia del historial en un documento de texto."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Una rama permite trabajar de forma aislada y después integrar los cambios cuando estén listos.",
            retroalimentacionIncorrecta: "Crea una rama para trabajar en la mejora sin modificar directamente la rama principal."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Ordena el flujo básico de Git",
        instrucciones: "Acomoda los pasos para revisar cambios, guardarlos localmente y compartirlos en GitHub.",
        items: [
            { id: "push", texto: "Envía el commit al remoto con git push." },
            { id: "status", texto: "Revisa los cambios con git status." },
            { id: "commit", texto: "Guarda una versión local con git commit." },
            { id: "add", texto: "Prepara los archivos con git add." }
        ],
        respuestaCorrecta: ["status", "add", "commit", "push"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica que ya tenga un remoto configurado, cambia una línea del README. Revisa el estado, prepara solo ese archivo, crea un commit y compártelo con el equipo.",
        solucion: "Ejecuta git status, git add README.md y git commit -m \"Update README\". Para compartir el commit, usa git push origin main si estás trabajando en main; si estás en otra rama, reemplaza main por su nombre."
    },
    referencias: [
        {
            titulo: "W3Schools. Git Tutorial.",
            url: "https://www.w3schools.com/git/"
        },
        {
            titulo: "Git. Getting Started - About Version Control.",
            url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control"
        },
        {
            titulo: "EDteam. ¿Qué es Git y cómo funciona? (video en español).",
            url: "https://www.youtube.com/watch?v=jGehuhFhtnE"
        }
    ]
};

const Otros_datos_Git_GitHub = {
    id: 10,
    titulo: "Colaboración y herramientas avanzadas de Git y GitHub",
    area: "Programación y desarrollo de software",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "GitHub", "ControlDeVersiones", "TrabajoColaborativo", "Repositorios"],
    explicacion: `Cuando varias personas contribuyen al mismo repositorio, conviene aislar cada mejora, publicarla para revisión e integrarla solo después de comprobarla. Git aporta las operaciones de historial y ramas; GitHub añade herramientas web para compartir y revisar esas contribuciones.

<br><br>Para colaborar efectivamente en proyectos de software reales, es necesario utilizar herramientas más avanzadas de control de versiones:

<br><strong>Clonación (git clone):</strong> <code>git clone URL</code> descarga el repositorio y su historial a tu equipo, y configura el remoto de origen normalmente con el nombre <code>origin</code>. Así puedes consultar ramas y sincronizar cambios con el proyecto compartido.

<br><strong>Ramas (branches):</strong> Son líneas de desarrollo independientes que apuntan a commits. Usa <code>git switch -c feature/busqueda</code> para crear una rama y cambiarte a ella, o <code>git switch nombre-rama</code> para cambiar a una existente. Al trabajar en una rama de función, los commits no modifican directamente <code>main</code>.

<br><strong>Publicación y fusión:</strong> Después de guardar commits en la rama, <code>git push -u origin feature/busqueda</code> la publica en el remoto y establece su seguimiento. <code>git merge</code> integra los cambios de una rama en otra. Si dos cambios incompatibles afectan la misma parte de un archivo, puede surgir un conflicto: hay que revisar las versiones, resolverlo, probar el resultado y completar la fusión.

<br><strong>Pull Requests (PR):</strong> En GitHub, un Pull Request propone integrar una rama en otra, por ejemplo, una rama de función en <code>main</code>. El equipo puede revisar diferencias, comentar, solicitar ajustes y ejecutar comprobaciones automáticas. Un PR no es lo mismo que <code>git merge</code>: es el espacio de colaboración y revisión previo a la integración.

<br><strong>El archivo .gitignore:</strong> Contiene patrones de archivos o carpetas que Git debe ignorar cuando todavía no están bajo seguimiento, como dependencias generadas o configuraciones locales. Agregar un archivo a <code>.gitignore</code> no borra una copia que ya está versionada ni elimina su historial. Nunca guardes contraseñas, tokens o claves privadas en el repositorio; si un secreto se publicó, revócalo o cámbialo de inmediato y sigue el procedimiento de limpieza del repositorio indicado por el equipo.`,
    ejemploResuelto: {
        titulo: "Prepara una mejora para revisión",
        pasos: [
            "Crea una rama para trabajar sin modificar directamente main.",
            "Edita el archivo de la función y revisa el estado para confirmar qué vas a incluir.",
            "Prepara solo el archivo necesario, crea un commit y publica la rama.",
            "Abre un Pull Request hacia main, atiende los comentarios y fusiona el cambio cuando esté aprobado."
        ],
        codigo: 'git switch -c feature/busqueda\n' +
            'git status\n' +
            'git add src/busqueda.py\n' +
            'git commit -m "Agrega búsqueda"\n' +
            'git push -u origin feature/busqueda',
        resultado: "La rama remota queda disponible para crear un Pull Request. GitHub muestra los cambios para revisarlos antes de integrarlos; la revisión no sustituye las pruebas del proyecto."
    },
    ideasClave: [
        "Una rama permite desarrollar una función aislada de main.",
        "El Pull Request sirve para revisar, comentar y aprobar cambios antes de fusionarlos.",
        ".gitignore evita agregar archivos no rastreados, pero no elimina secretos ya publicados."
    ],
    retoAplicacion: {
        pregunta: "Descubres que una clave privada ya se incluyó en un commit. ¿Basta con agregar el archivo a .gitignore?",
        respuesta: "No. Debes revocar o cambiar la clave de inmediato; .gitignore no borra commits anteriores. Después sigue el proceso del equipo para retirar el secreto del historial y verifica que no haya sido reutilizado."
    },
    descripcionRecurso: "Diagrama de una rama feature que parte de main, recibe commits y se propone mediante Pull Request antes de integrar los cambios.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/git-ramas-merge-imagen.jpg"
         alt="Diagrama de una rama de función y sus commits antes de la revisión y fusión en Git">`,
    videoId: "dSE-9ThG320",
    videoTitulo: "Git Flow Explicado Fácil: Ramas, Pull Request y Merge — ryudevcode",
    ejercicioPregunta: "Estás a punto de subir tu código a GitHub, pero te das cuenta de que hay un archivo con contraseñas locales que no debe hacerse público. ¿Qué elemento de Git debes utilizar para evitar que este archivo se suba al repositorio remoto?",
    opciones: [
        "A) Crear una nueva rama con git branch.",
        "B) Eliminar el archivo permanentemente de tu computadora.",
        "C) Registrar el nombre del archivo dentro de .gitignore.",
        "D) Usar el comando git clone."
    ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "¡Correcto! La opción C es correcta porque .gitignore le indica a Git qué archivos debe excluir del control de versiones. Esto evita que se agreguen archivos locales o privados por accidente, siempre que Git aún no los esté siguiendo. Nunca guardes contraseñas en el repositorio.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "Antes de compartir un repositorio, detectas que `config.local` contiene datos privados y todavía no está bajo seguimiento de Git. ¿Qué haces para excluirlo?",
            opciones: [
                "A) Añadir `config.local` a `.gitignore` antes de agregarlo al repositorio.",
                "B) Crear una rama con el mismo nombre que el archivo.",
                "C) Ejecutar `git clone` sobre el repositorio.",
                "D) Renombrar el archivo después de subirlo."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! `.gitignore` evita que Git agregue archivos no rastreados que coincidan con sus reglas. No elimina archivos que ya estén en el historial.",
            retroalimentacionIncorrecta: "Usa `.gitignore` antes de agregar el archivo. Si ya fue rastreado, ignorarlo no lo quita del historial."
        },
        {
            pregunta: "Vas a desarrollar una función nueva sin modificar `main`. ¿Qué comando crea y cambia a una rama independiente llamada `feature/busqueda`?",
            opciones: [
                "A) `git pull feature/busqueda`",
                "B) `git switch -c feature/busqueda`",
                "C) `git init feature/busqueda`",
                "D) `git merge main`"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! `git switch -c` crea la rama y te cambia a ella para trabajar de forma aislada.",
            retroalimentacionIncorrecta: "Elige el comando que crea una rama nueva y cambia a ella."
        },
        {
            pregunta: "Terminaste la rama `feature/busqueda` y quieres que el equipo revise tus commits antes de integrarlos a `main`. ¿Qué flujo corresponde?",
            opciones: [
                "A) Borrar la rama antes de compartirla.",
                "B) Ejecutar `git init` y reemplazar el repositorio remoto.",
                "C) Enviar la rama al remoto con `git push` y abrir un Pull Request en GitHub.",
                "D) Ejecutar `git clone` sobre tu copia local."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! El push publica la rama y el Pull Request permite revisar los cambios antes de fusionarlos.",
            retroalimentacionIncorrecta: "Primero publica tu rama en el remoto; después abre el Pull Request para revisión."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Prepara una contribución para revisión",
        instrucciones: "Ordena las acciones para desarrollar una mejora en una rama y proponerla al equipo sin modificar main directamente.",
        items: [
            { id: "pull-request", texto: "Abre un Pull Request hacia main." },
            { id: "create-branch", texto: "Crea y cambia a una rama feature/busqueda." },
            { id: "push-branch", texto: "Publica la rama con git push." },
            { id: "review", texto: "El equipo revisa el cambio y solicita ajustes si hacen falta." },
            { id: "edit-commit", texto: "Modifica el proyecto y guarda un commit." },
            { id: "merge", texto: "Integra los cambios aprobados mediante merge." }
        ],
        respuestaCorrecta: ["create-branch", "edit-commit", "push-branch", "pull-request", "review", "merge"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica, crea una rama feature/busqueda, modifica el README, guarda un commit y prepara el cambio para revisión. No incluyas archivos privados.",
        solucion: "Prueba el comando git switch -c feature/busqueda, realiza el cambio, ejecuta git add README.md y git commit -m \"Add search feature\". Luego publica la rama con git push -u origin feature/busqueda y abre un Pull Request hacia main."
    },
    referencias: [
        {
            titulo: "W3Schools. Git Tutorial.",
            url: "https://www.w3schools.com/git/"
        },
        {
            titulo: "W3Schools. Git Branches.",
            url: "https://www.w3schools.com/git/git_branch.asp"
        },
        {
            titulo: "GitHub Docs. About pull requests.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
        },
        {
            titulo: "ryudevcode. Git Flow Explicado Fácil: Ramas, Pull Request y Merge (video en español).",
            url: "https://www.youtube.com/watch?v=dSE-9ThG320"
        }
    ]
};
