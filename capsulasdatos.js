const capsulaDatos = {
    id: 5,
    titulo: "Normalización de Bases de Datos Relacionales",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "10 min",
    nivel: "Avanzado",
    formato: "Video",
    tags: ["Bases de Datos", "SQL", "IA"],
    explicacion: "Aprende las formas normales (1FN, 2FN, 3FN) para evitar redundancias y asegurar la consistencia de los datos en sistemas de información.",
    recursoHtml: `<div class="bg-purple-50 p-6 rounded-xl border border-purple-200 text-center">
        <i class="fas fa-database text-5xl text-purple-700 mb-3"></i>
        <h4 class="font-bold text-slate-800 text-base">Modelado Entidad-Relación</h4>
        <p class="text-xs text-slate-600 mt-2">Eliminación de dependencias transitivas y optimización de consultas.</p>
    </div>`,
    ejercicioPregunta: "¿Qué busca principalmente la Tercera Forma Normal (3FN)?",
    opciones: ["Eliminar dependencias transitivas", "Duplicar registros", "Crear índices", "Borrar claves primarias"],
    respuestaCorrecta: 0
};

const capsulaModeloRelacional = {
    id: 11,
    titulo: "Fundamentos de Bases de Datos: El Modelo Relacional",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["BasesDeDatos", "ModeloRelacional", "SGBD", "LlavePrimaria", "LlaveForanea"],
    explicacion: `El modelo relacional organiza los datos en relaciones que se representan como tablas. Su esquema define las columnas, los tipos de datos y las restricciones que deben cumplir los registros; cada fila representa una instancia y cada columna una propiedad. Esta organización permite consultar datos relacionados sin guardar repetidamente la misma información.

<br><br>Un Sistema Gestor de Bases de Datos (SGBD) como PostgreSQL, MySQL o SQL Server permite definir esas estructuras, almacenar y consultar los datos, atender accesos simultáneos y aplicar controles de integridad y permisos. También media entre las aplicaciones y los archivos donde se conserva la información.

<br><strong>Entidades, tablas y atributos:</strong> Una tabla representa un concepto, como Clientes, Pedidos o Productos. Sus columnas describen atributos (correo, fecha, precio) y sus filas contienen valores para una instancia concreta. Las restricciones, como <code>NOT NULL</code>, <code>UNIQUE</code> y <code>CHECK</code>, ayudan a impedir valores incompletos, duplicados o fuera de las reglas del dominio.

<br><strong>Llave Primaria (Primary Key - PK):</strong> Una columna o combinación de columnas única y no nula que identifica una fila. Puede ser una clave natural —por ejemplo, una matrícula si se garantiza que no se repite ni cambia— o un identificador creado para la tabla, como <code>id_cliente</code>. Una PK permite buscar y actualizar el registro correcto.

<br><strong>Llave Foránea (Foreign Key - FK):</strong> Una columna que referencia la PK de otra tabla. Si cada cliente puede tener varios pedidos, <code>Pedidos.cliente_id</code> apunta a <code>Clientes.id_cliente</code>; el SGBD puede rechazar referencias a clientes inexistentes y así mantener la integridad referencial. Para una relación de muchos a muchos, como estudiantes y cursos, se usa una tabla intermedia (por ejemplo, Inscripciones) con las llaves de ambas tablas.

<br><strong>Idea central:</strong> Las llaves conectan tablas sin copiar todos los datos relacionados en cada fila. Por ejemplo, un pedido conserva el identificador del cliente; el nombre y el correo se consultan en Clientes cuando hacen falta.`,
    ejemploResuelto: {
        titulo: "Relaciona clientes con sus pedidos",
        pasos: [
            "Crea una tabla Clientes e identifica cada fila con id_cliente como llave primaria.",
            "Crea Pedidos con su propia llave primaria y agrega cliente_id como llave foránea.",
            "Referencia Clientes.id_cliente desde Pedidos.cliente_id para que cada pedido apunte a un cliente existente."
        ],
        codigo: `CREATE TABLE Clientes (
    id_cliente INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE Pedidos (
    id_pedido INT PRIMARY KEY,
    fecha DATE NOT NULL,
    cliente_id INT NOT NULL,
    FOREIGN KEY (cliente_id) REFERENCES Clientes(id_cliente)
);`,
        resultado: "Un cliente puede tener varios pedidos. Cada pedido guarda el identificador del cliente, no una copia de su nombre; la llave foránea ayuda a evitar pedidos asociados a clientes inexistentes."
    },
    ideasClave: [
        "Las tablas representan entidades; sus columnas son atributos y sus filas son registros.",
        "La llave primaria identifica una fila con un valor único y no nulo.",
        "La llave foránea conecta tablas y puede hacer cumplir la integridad referencial."
    ],
    retoAplicacion: {
        pregunta: "Si una persona puede inscribirse a varios cursos y cada curso tiene muchas personas, ¿cómo representarías la relación?",
        respuesta: "Usa una tabla intermedia, por ejemplo Inscripciones, con estudiante_id y curso_id como llaves foráneas. La combinación de ambas puede ser la llave primaria si cada estudiante solo puede inscribirse una vez al mismo curso."
    },
    descripcionRecurso: "Relación de uno a muchos: la llave primaria de Clientes se referencia como llave foránea en Pedidos.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/modelo-clientes-pedidos.svg"
         alt="Tablas Clientes y Pedidos relacionadas por la llave primaria id_cliente y la llave foránea cliente_id">`,
    videoId: "ZZQhNYlN9QU",
    videoTitulo: "Modelo Entidad-Relación y llaves primarias y foráneas — J. Alberto Bernal",
    ejercicioPregunta: "¿Cuál es la función principal de una Llave Primaria (Primary Key) dentro de una tabla relacional?",
    opciones: [
        "A) Permitir que existan registros duplicados para agilizar las búsquedas.",
        "B) Identificar de forma única e irrepetible cada registro dentro de una tabla.",
        "C) Conectar automáticamente la base de datos con una interfaz web.",
        "D) Almacenar únicamente archivos multimedia de gran tamaño."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! La opción B es correcta porque la Llave Primaria garantiza la unicidad de cada fila, evitando ambigüedades al consultar, actualizar o relacionar registros.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿Cuál es la función principal de una Llave Primaria (Primary Key) dentro de una tabla relacional?",
            opciones: [
                "A) Permitir que existan registros duplicados para agilizar las búsquedas.",
                "B) Identificar de forma única e irrepetible cada registro dentro de una tabla.",
                "C) Conectar automáticamente la base de datos con una interfaz web.",
                "D) Almacenar únicamente archivos multimedia de gran tamaño."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! La Llave Primaria garantiza la unicidad de cada fila, evitando ambigüedades al consultar, actualizar o relacionar registros.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Si necesitas vincular la tabla \"Pedidos\" con la tabla \"Clientes\" para saber quién realizó cada compra, ¿qué elemento debes incluir en la tabla \"Pedidos\"?",
            opciones: [
                "A) Una Llave Foránea (Foreign Key) que apunte a la llave primaria de \"Clientes\".",
                "B) Una copia completa de todas las columnas de la tabla \"Clientes\".",
                "C) Un índice alfabético sin relación entre tablas.",
                "D) Un archivo de texto plano externo."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La Llave Foránea crea el puente referencial entre ambas tablas sin necesidad de duplicar toda la información del cliente en cada pedido.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué software actúa como intermediario entre los usuarios, las aplicaciones y los archivos físicos de la base de datos para garantizar su integridad y consulta?",
            opciones: [
                "A) El compilador del lenguaje de programación.",
                "B) El Sistema Gestor de Bases de Datos (SGBD).",
                "C) El sistema de control de versiones Git.",
                "D) El navegador web."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! El SGBD (como MySQL o PostgreSQL) gestiona el almacenamiento, la concurrencia, la seguridad y la ejecución de consultas sobre los datos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Estás importando alumnos que pueden compartir nombre, pero cada uno tiene una matrícula única. ¿Qué campo conviene usar como llave primaria?",
            opciones: [
                "A) El nombre, porque es fácil de leer.",
                "B) La matrícula, porque identifica de forma única a cada alumno.",
                "C) La carrera, porque agrupa alumnos.",
                "D) La fecha de inscripción, porque cambia cada ciclo."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! La matrícula puede funcionar como llave primaria si cada valor es único y no nulo.",
            retroalimentacionIncorrecta: "Elige un campo único por alumno, no uno que pueda repetirse como el nombre o la carrera."
        },
        {
            pregunta: "Al registrar un pedido para el cliente 42, el sistema debe impedir que se use un cliente inexistente. ¿Cómo modelas esa relación?",
            opciones: [
                "A) `Pedidos.cliente_id` como llave foránea que referencia `Clientes.id_cliente`.",
                "B) Copiar todas las columnas de Clientes dentro de Pedidos.",
                "C) Usar el nombre del cliente como llave primaria de Pedidos.",
                "D) Guardar el cliente en un archivo de texto separado."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La llave foránea conecta el pedido con un cliente existente y ayuda a mantener la integridad referencial.",
            retroalimentacionIncorrecta: "Usa una llave foránea que apunte a la llave primaria de Clientes."
        }
    ],
    referencias: [
        {
            titulo: "W3Schools. SQL PRIMARY KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_primarykey.asp"
        },
        {
            titulo: "W3Schools. SQL FOREIGN KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_foreignkey.asp"
        },
        {
            titulo: "J. Alberto Bernal. Modelo Entidad-Relación y llaves primarias y foráneas (video en español).",
            url: "https://www.youtube.com/watch?v=ZZQhNYlN9QU"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Modela clientes y pedidos con llaves",
        instrucciones: "Escribe SQL para crear las tablas Clientes y Pedidos. Define una llave primaria en cada tabla y una llave foránea en Pedidos que referencie Clientes.id_cliente.",
        placeholder: "CREATE TABLE Clientes (...);\nCREATE TABLE Pedidos (...);",
        requeridas: ["CREATE TABLE CLIENTES", "CREATE TABLE PEDIDOS", "PRIMARY KEY", "FOREIGN KEY", "REFERENCES CLIENTES"]
    },
    actividadInteractiva: {
        instrucciones: "Diseña las tablas Clientes y Pedidos para registrar varias compras por cliente. Define la llave primaria de cada tabla y el campo que las relaciona.",
        solucion: "Una solución posible es Clientes(id_cliente PK, nombre, correo) y Pedidos(id_pedido PK, fecha, cliente_id FK que referencia Clientes.id_cliente). Así cada pedido apunta a un cliente existente."
    }
};

const capsulaNormalizacionBD = {
    id: 12,
    titulo: "Normalización de Bases de Datos: Evitando la Redundancia",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Normalizacion", "BasesDeDatos", "FormasNormales", "IntegridadDatos", "DisenoBD"],
    explicacion: `La normalización organiza los datos y sus dependencias para reducir duplicaciones innecesarias y evitar anomalías. Si una tabla de pedidos repite el nombre y el correo del cliente en cada compra, cambiar el correo exige corregir muchas filas: si alguna queda sin actualizar, la base contiene versiones contradictorias. También se dificulta registrar un cliente antes de que tenga pedidos o borrar un pedido sin perder los datos del cliente.

<br><br>Las formas normales se aplican progresivamente: para llegar a 2FN, la tabla ya debe cumplir 1FN; para llegar a 3FN, debe cumplir 2FN. El objetivo no es dividir tablas sin criterio, sino que cada dato se guarde en el lugar que corresponde según lo que representa y de qué depende.

<br><strong>Primera Forma Normal (1FN):</strong> Cada celda contiene un solo valor atómico y no hay grupos repetidos de columnas. En vez de guardar <code>5512345678, 5587654321</code> en una celda de Teléfonos, cada teléfono se registra como un valor individual —por ejemplo, en una tabla Teléfonos relacionada con el contacto—. Esto permite buscar, validar o modificar un número de forma independiente.

<br><strong>Segunda Forma Normal (2FN):</strong> La tabla cumple 1FN y cada atributo no clave depende de toda la llave primaria, no solo de una parte. Esta regla es relevante cuando la llave es compuesta. Si Inscripciones usa <code>(estudiante_id, curso_id)</code>, el nombre del estudiante depende únicamente de <code>estudiante_id</code>, mientras que la calificación podría depender de la combinación completa; por eso el nombre corresponde a Estudiantes.

<br><strong>Tercera Forma Normal (3FN):</strong> La tabla cumple 2FN y evita dependencias transitivas entre atributos no clave. Por ejemplo, si <code>departamento_id</code> determina <code>departamento_nombre</code>, ese nombre pertenece a Departamentos y no debe repetirse en cada registro de Empleados.

<br><strong>Resultado y criterio:</strong> Separar Clientes, Pedidos y DetallePedido reduce anomalías y conserva las relaciones mediante llaves foráneas. Después se pueden reunir los datos necesarios con consultas y uniones (<code>JOIN</code>). En algunos sistemas se acepta duplicación deliberada para mejorar lecturas, pero debe ser una decisión consciente con reglas para mantener consistencia, no un efecto accidental del diseño.`,
    ejemploResuelto: {
        titulo: "Normaliza las inscripciones de un curso",
        pasos: [
            "En Inscripciones, deja una fila por estudiante y curso y un valor por celda: así cumples 1FN.",
            "Con la llave compuesta (estudiante_id, curso_id), mueve estudiante_nombre a Estudiantes y curso_nombre a Cursos; cada nombre depende de una parte de la llave, no de la combinación completa. La calificación sí puede depender de ambas.",
            "Si el nombre del departamento depende de departamento_id y este se guarda en Cursos, crea Departamentos y conserva en Cursos solo la llave foránea. Así quitas esa dependencia transitiva y avanzas a 3FN."
        ],
        codigo: `Estudiantes(estudiante_id PK, estudiante_nombre)
Cursos(curso_id PK, curso_nombre, departamento_id FK)
Departamentos(departamento_id PK, departamento_nombre)
Inscripciones(estudiante_id FK, curso_id FK, calificacion,
              PK(estudiante_id, curso_id))`,
        resultado: "El nombre del estudiante y del curso se guarda una vez en sus tablas; Inscripciones conserva la relación y la calificación. Si cambia un nombre, se actualiza en un solo lugar."
    },
    ideasClave: [
        "1FN requiere valores atómicos y sin grupos repetidos.",
        "2FN elimina dependencias de atributos no clave respecto de solo una parte de una llave compuesta.",
        "3FN elimina dependencias transitivas entre atributos no clave; normalizar reduce anomalías, aunque las consultas pueden necesitar JOIN."
    ],
    retoAplicacion: {
        pregunta: "En una tabla con llave (estudiante_id, curso_id), estudiante_nombre depende solo de estudiante_id. ¿Qué cambio harías y qué forma normal se incumple?",
        respuesta: "Hay una dependencia parcial que incumple 2FN. Mueve estudiante_nombre a Estudiantes y conserva en Inscripciones estudiante_id como llave foránea."
    },
    descripcionRecurso: "Comparación de un registro de pedido con datos repetidos y su separación en Clientes, Pedidos, DetallePedido y Productos, con llaves para reconstruir las relaciones.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/normalizacion-pedidos.svg"
         alt="Esquema antes y después de normalizar: Clientes, Pedidos, DetallePedido y Productos relacionados por llaves">`,
    videoId: "kvt2wE-q-yY",
    videoTitulo: "Normalización en bases de datos con ejercicio — TodoCode",
    ejercicioPregunta: "¿Cuál es el objetivo principal de aplicar la normalización en el diseño de una base de datos relacional?",
    opciones: [
        "A) Aumentar la duplicidad de datos para tener respaldos en cada tabla.",
        "B) Minimizar la redundancia de datos y evitar anomalías de inserción, actualización y eliminación.",
        "C) Convertir todas las tablas en un único archivo de texto plano.",
        "D) Eliminar el uso de llaves primarias y foráneas."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! La normalización organiza los atributos en tablas cohesivas para evitar que un mismo dato se repita innecesariamente y genere inconsistencias al modificarse.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿Cuál es el objetivo principal de aplicar la normalización en el diseño de una base de datos relacional?",
            opciones: [
                "A) Aumentar la duplicidad de datos para tener respaldos en cada tabla.",
                "B) Minimizar la redundancia de datos y evitar anomalías de inserción, actualización y eliminación.",
                "C) Convertir todas las tablas en un único archivo de texto plano.",
                "D) Eliminar el uso de llaves primarias y foráneas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! La normalización organiza los atributos en tablas cohesivas para evitar que un mismo dato se repita innecesariamente y genere inconsistencias al modificarse.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "En una tabla de contactos, la columna \"Teléfonos\" almacena dos números separados por coma en una misma celda (ej. \"5512345678, 5587654321\"). ¿Qué forma normal se está incumpliendo?",
            opciones: [
                "A) Primera Forma Normal (1FN).",
                "B) Tercera Forma Normal (3FN).",
                "C) Forma Normal de Boyce-Codd (FNBC).",
                "D) Ninguna, ya que se permite cualquier cantidad de valores por celda."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La 1FN establece el principio de atomicidad: cada celda debe contener un solo valor indivisible.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué condición adicional exige la Tercera Forma Normal (3FN) respecto a la Segunda Forma Normal (2FN)?",
            opciones: [
                "A) Que todas las columnas sean de tipo numérico.",
                "B) Que se eliminen las dependencias transitivas entre columnas que no son llave primaria.",
                "C) Que la tabla tenga exactamente tres columnas.",
                "D) Que no existan relaciones entre tablas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! En 3FN ningún atributo no clave debe depender de otro atributo no clave; todos deben depender únicamente de la llave primaria.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Una tabla Pedidos repite el nombre y la dirección del cliente en cada compra. ¿Qué cambio reduce esa redundancia sin perder la relación?",
            opciones: [
                "A) Guardar los datos del cliente en cada columna de producto.",
                "B) Crear Clientes con su propia llave primaria y guardar esa llave como foránea en Pedidos.",
                "C) Eliminar la llave primaria de Pedidos.",
                "D) Unir todos los pedidos en una sola celda."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Separar Clientes y relacionar Pedidos mediante una llave foránea evita repetir los datos del cliente en cada pedido.",
            retroalimentacionIncorrecta: "Separa la información del cliente en su propia tabla y conserva la relación mediante una llave."
        },
        {
            pregunta: "En Inscripciones, la llave primaria es `(estudiante_id, curso_id)`, pero `estudiante_nombre` depende solo de `estudiante_id`. ¿Qué problema de diseño se presenta?",
            opciones: [
                "A) Una dependencia parcial que se corrige al separar los datos de Estudiantes; esto incumple 2FN.",
                "B) Una dependencia transitiva que se resuelve eliminando todas las llaves.",
                "C) Una violación de 1FN porque los nombres son texto.",
                "D) Ninguna: todo atributo debe depender de una sola parte de la llave compuesta."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! Con una llave compuesta, los atributos no clave deben depender de toda la llave; `estudiante_nombre` depende solo de una parte.",
            retroalimentacionIncorrecta: "Compara el atributo con la llave compuesta completa: depende solo de `estudiante_id`, por lo que hay una dependencia parcial."
        }
    ],
    referencias: [
        {
            titulo: "Microsoft Learn. Database normalization description.",
            url: "https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description"
        },
        {
            titulo: "W3Schools. SQL PRIMARY KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_primarykey.asp"
        },
        {
            titulo: "W3Schools. SQL FOREIGN KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_foreignkey.asp"
        },
        {
            titulo: "TodoCode. Normalización en bases de datos con ejercicio (video en español).",
            url: "https://www.youtube.com/watch?v=kvt2wE-q-yY"
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Aplica las formas normales paso a paso",
        instrucciones: "Ordena las mejoras de diseño desde la Primera hasta la Tercera Forma Normal.",
        items: [
            { id: "third-normal-form", texto: "Eliminar dependencias transitivas entre atributos que no son llave (3FN)." },
            { id: "first-normal-form", texto: "Separar valores múltiples para que cada celda tenga un valor atómico (1FN)." },
            { id: "second-normal-form", texto: "Mover atributos que dependen solo de parte de una llave compuesta (2FN)." }
        ],
        respuestaCorrecta: ["first-normal-form", "second-normal-form", "third-normal-form"]
    },
    actividadInteractiva: {
        instrucciones: "Una tabla Pedidos repite nombre_cliente, correo_cliente y producto cada vez que hay una compra. Propón una separación que reduzca duplicados y permita varios productos por pedido.",
        solucion: "Separa Clientes(id_cliente PK, nombre, correo), Pedidos(id_pedido PK, fecha, cliente_id FK) y DetallePedido(id_pedido FK, producto_id FK, cantidad). Los datos del cliente se guardan una vez y el detalle resuelve los productos de cada pedido."
    }
};

const capsulaLenguajeSQL = {
    id: 13,
    titulo: "Lenguaje SQL: Comandos Esenciales DDL y DML",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "ConsultasSQL", "DDL", "DML", "BasesDeDatosRelacionales"],
    explicacion: `SQL (Structured Query Language) permite definir estructuras y consultar o modificar datos en bases relacionales. Una sentencia indica la operación y la tabla sobre la que se realiza; las cláusulas seleccionan columnas, aportan valores o limitan qué filas se afectan. Conviene distinguir las operaciones sobre el esquema de las operaciones sobre los registros.

<br><br><strong>DDL (Data Definition Language):</strong> Define o cambia los objetos y la estructura de la base de datos. <code>CREATE TABLE</code> crea una tabla, <code>ALTER TABLE</code> modifica su estructura y <code>DROP TABLE</code> elimina la tabla. Estas operaciones no son equivalentes a borrar una fila: <code>DROP</code> elimina el objeto y puede afectar todos sus datos, por lo que debe ejecutarse con cuidado.

<br><strong>DML (Data Manipulation Language):</strong> Trabaja con los registros. <code>INSERT INTO alumnos (id, nombre, semestre) VALUES (10, 'Ana', 7);</code> agrega una fila. <code>SELECT nombre, correo FROM alumnos WHERE semestre = 7;</code> consulta columnas específicas y filtra filas. <code>UPDATE alumnos SET correo = 'ana@ejemplo.com' WHERE id = 10;</code> modifica un registro filtrado. <code>DELETE FROM alumnos WHERE id = 10;</code> elimina la fila indicada. En algunas clasificaciones, <code>SELECT</code> se separa de DML y se llama DQL (lenguaje de consulta); aquí se agrupa con las operaciones de manipulación para facilitar el aprendizaje de CRUD.

<br><strong>La función de WHERE:</strong> Esta cláusula establece una condición para seleccionar filas. En un <code>SELECT</code> determina qué resultados se muestran; en un <code>UPDATE</code> o <code>DELETE</code> limita qué filas se modifican o eliminan. Sin <code>WHERE</code>, el <code>UPDATE</code> cambia todas las filas y el <code>DELETE</code> elimina todas las filas de la tabla.

<br><strong>Antes de ejecutar cambios:</strong> Revisa la condición con un <code>SELECT</code> equivalente, confirma que identifica exactamente las filas esperadas y, en un sistema real, considera respaldos y transacciones para poder revisar o revertir la operación cuando el motor lo permita.`,
    ejemploResuelto: {
        titulo: "Actualiza un correo sin modificar otras filas",
        pasos: [
            "Consulta primero la fila con id 10 para comprobar que corresponde a Ana.",
            "Usa UPDATE con SET para asignar el correo y WHERE id = 10 para acotar la modificación.",
            "Vuelve a consultar la fila para confirmar el resultado."
        ],
        codigo: `SELECT id, nombre, correo FROM alumnos WHERE id = 10;

UPDATE alumnos
SET correo = 'ana@ejemplo.com'
WHERE id = 10;

SELECT id, nombre, correo FROM alumnos WHERE id = 10;`,
        resultado: "Solo se actualiza la fila cuyo id es 10. Si se omite WHERE, se modificaría el correo de todas las filas; por eso se verifica el filtro antes de ejecutar."
    },
    ideasClave: [
        "DDL cambia objetos y estructuras; DML consulta o modifica registros.",
        "WHERE delimita las filas de SELECT, UPDATE y DELETE.",
        "Comprueba el filtro con SELECT antes de actualizar o borrar datos."
    ],
    retoAplicacion: {
        pregunta: "¿Qué efecto tendría ejecutar UPDATE alumnos SET semestre = 8; sin WHERE y cómo limitarías el cambio a una sola alumna?",
        respuesta: "Se cambiaría el semestre de todas las filas. Agrega una condición que identifique a la alumna, por ejemplo WHERE id = 10, y verifica primero la fila con SELECT."
    },
    descripcionRecurso: "Infografía que distingue DDL para definir estructuras de DML para consultar, insertar, actualizar y eliminar registros.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/comandossql.jpg"
         alt="Comparación visual entre comandos DDL y DML y sintaxis básica de SELECT">`,
    videoId: "YpTK1_hA43Q",
    videoTitulo: "Tipos de comandos SQL: DDL, DML, DCL y TCL — Ingenioteka",
    ejercicioPregunta: "¿A qué sublenguaje de SQL pertenecen los comandos CREATE, ALTER y DROP?",
    opciones: [
        "A) DML (Lenguaje de Manipulación de Datos).",
        "B) DDL (Lenguaje de Definición de Datos).",
        "C) DCL (Lenguaje de Control de Datos).",
        "D) HTML (Lenguaje de Marcado de Hipertexto)."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! Los comandos DDL se encargan de crear, alterar o eliminar la estructura de tablas, vistas y esquemas en la base de datos.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿A qué sublenguaje de SQL pertenecen los comandos CREATE, ALTER y DROP?",
            opciones: [
                "A) DML (Lenguaje de Manipulación de Datos).",
                "B) DDL (Lenguaje de Definición de Datos).",
                "C) DCL (Lenguaje de Control de Datos).",
                "D) HTML (Lenguaje de Marcado de Hipertexto)."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Los comandos DDL se encargan de crear, alterar o eliminar la estructura de tablas, vistas y esquemas en la base de datos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué sucede si ejecutas la instrucción \"DELETE FROM usuarios;\" omitiendo la cláusula WHERE?",
            opciones: [
                "A) El sistema marca un error de sintaxis y no ejecuta nada.",
                "B) Se elimina únicamente el último registro ingresado.",
                "C) Se eliminan absolutamente todos los registros contenidos en la tabla \"usuarios\".",
                "D) Se borra únicamente la estructura de las columnas pero se conservan los datos."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! Sin la cláusula WHERE para filtrar filas específicas, DELETE actúa sobre la totalidad de los registros de la tabla.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué instrucción SQL permite obtener el nombre y correo de los alumnos inscritos en el séptimo semestre?",
            opciones: [
                "A) SELECT nombre, correo FROM alumnos WHERE semestre = 7;",
                "B) INSERT INTO alumnos (nombre, correo) VALUES (7);",
                "C) UPDATE alumnos SET semestre = 7;",
                "D) ALTER TABLE alumnos ADD semestre 7;"
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! SELECT especifica las columnas a mostrar, FROM indica la tabla de origen y WHERE filtra los registros del semestre 7.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Necesitas agregar a Ana, con id 10 y semestre 7, a la tabla alumnos. ¿Qué consulta inserta un registro nuevo?",
            opciones: [
                "A) `UPDATE alumnos SET id = 10;`",
                "B) `INSERT INTO alumnos (id, nombre, semestre) VALUES (10, 'Ana', 7);`",
                "C) `DELETE FROM alumnos WHERE id = 10;`",
                "D) `ALTER TABLE alumnos ADD Ana;`"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! `INSERT INTO` agrega una fila y `VALUES` proporciona los valores de sus columnas.",
            retroalimentacionIncorrecta: "Busca el comando DML que agrega una fila nueva."
        },
        {
            pregunta: "Debes cambiar el correo de la alumna con id 10 sin modificar a los demás. ¿Qué consulta es segura?",
            opciones: [
                "A) `UPDATE alumnos SET correo = 'ana@ejemplo.com';`",
                "B) `DELETE FROM alumnos WHERE id = 10;`",
                "C) `UPDATE alumnos SET correo = 'ana@ejemplo.com' WHERE id = 10;`",
                "D) `ALTER TABLE alumnos ADD correo;`"
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! `WHERE id = 10` limita la actualización a la fila objetivo.",
            retroalimentacionIncorrecta: "Una actualización sin WHERE puede modificar todas las filas; filtra por el identificador de la alumna."
        }
    ],
    referencias: [
        {
            titulo: "W3Schools. SQL Tutorial.",
            url: "https://www.w3schools.com/sql/"
        },
        {
            titulo: "W3Schools. SQL INSERT INTO Statement.",
            url: "https://www.w3schools.com/sql/sql_insert.asp"
        },
        {
            titulo: "W3Schools. SQL UPDATE Statement.",
            url: "https://www.w3schools.com/sql/sql_update.asp"
        },
        {
            titulo: "Ingenioteka. Tipos de comandos SQL: DDL, DML, DCL y TCL (video en español).",
            url: "https://www.youtube.com/watch?v=YpTK1_hA43Q"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Escribe una consulta SQL segura",
        instrucciones: "Consulta el nombre y correo de los alumnos del semestre 7. Escribe una sentencia SELECT con el filtro correspondiente.",
        placeholder: "SELECT nombre, correo\nFROM alumnos\nWHERE semestre = 7;",
        requeridas: ["SELECT NOMBRE, CORREO", "FROM ALUMNOS", "WHERE", "SEMESTRE = 7"]
    },
    actividadInteractiva: {
        instrucciones: "En una tabla alumnos(id, nombre, correo, semestre), escribe una consulta para listar nombre y correo de quienes cursan el semestre 7. Después actualiza el correo de la alumna con id 10 sin afectar a otras filas.",
        solucion: "Consulta: SELECT nombre, correo FROM alumnos WHERE semestre = 7;. Actualización: UPDATE alumnos SET correo = 'ana@ejemplo.com' WHERE id = 10;. El filtro WHERE limita el cambio al registro indicado."
    }
};

const capsulaSQLvsNoSQL = {
    id: 14,
    titulo: "Bases de Datos SQL vs. NoSQL: Criterios de Selección",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["NoSQL", "SQL", "MongoDB", "ArquitecturaSoftware", "Escalabilidad"],
    explicacion: `SQL y NoSQL describen familias de modelos y motores para organizar y consultar datos. NoSQL significa “Not Only SQL” y no quiere decir que la base carezca de consultas o estructura. La decisión debe partir de los datos, las operaciones y las garantías que necesita la aplicación; no existe una opción que sea la mejor para todos los proyectos.

<br><br><strong>Modelo relacional (SQL):</strong> Los datos se organizan en tablas con columnas definidas, llaves y relaciones explícitas. Las restricciones pueden impedir, por ejemplo, un pedido que apunte a un cliente inexistente. Este modelo suele ser conveniente para información estructurada y consultas que relacionan entidades, como clientes, pedidos, productos e inventario.

<br><strong>Modelos NoSQL:</strong> NoSQL incluye más de un diseño: documentos (MongoDB almacena documentos BSON, similares a JSON), clave-valor (Redis), familias de columnas y grafos. En una base documental puede ser práctico guardar productos con atributos distintos —talla para ropa, capacidad para un disco— sin forzar las mismas columnas a todos. “Esquema flexible” no significa “sin reglas”: la aplicación o el motor pueden validar campos y tipos, y las consultas siguen siendo posibles.

<br><strong>Escalabilidad:</strong> Escalar verticalmente es aumentar CPU, memoria o almacenamiento de un servidor; escalar horizontalmente es repartir datos o carga entre varios servidores. Varias soluciones NoSQL están diseñadas para distribuir carga con facilidad, pero la escalabilidad horizontal no es exclusiva de NoSQL: algunos sistemas SQL también la ofrecen. La dificultad y las garantías dependen del motor, la arquitectura y la operación.

<br><strong>Transacciones y consistencia:</strong> ACID describe propiedades transaccionales: Atomicidad (todo o nada), Consistencia (se conservan las reglas), Aislamiento (las operaciones concurrentes no se interfieren indebidamente) y Durabilidad (los cambios confirmados persisten). Muchos motores relacionales las ofrecen, y algunos NoSQL también cuentan con transacciones; hay que verificar el alcance y las garantías concretas del producto.

<br><strong>Cómo elegir:</strong> Para transferencias bancarias, relaciones entre pedidos y clientes, o restricciones de integridad, una base SQL suele ser una opción natural. Para documentos con campos variables o cargas distribuidas, una base NoSQL documental puede ajustarse mejor. Compara consultas reales, consistencia requerida, volumen, costos de operación y experiencia del equipo antes de decidir; también es posible combinar modelos, aunque aumenta la complejidad.`,
    ejemploResuelto: {
        titulo: "Elige un modelo para dos necesidades distintas",
        pasos: [
            "Para transferencias bancarias, identifica la necesidad de actualizar saldos de forma consistente y mantener referencias válidas entre cuentas y movimientos.",
            "Para un catálogo de productos, observa que ropa, libros y dispositivos pueden tener atributos diferentes y que el equipo necesita evolucionar esos campos.",
            "Compara transacciones, consultas, validación y escalabilidad disponibles en los motores concretos; no decidas solo por la etiqueta SQL o NoSQL."
        ],
        resultado: "Una base relacional SQL suele ser un punto de partida natural para las transferencias por sus relaciones y transacciones. Una base documental NoSQL puede encajar con el catálogo variable, siempre que se definan validaciones y consultas adecuadas."
    },
    ideasClave: [
        "NoSQL incluye modelos distintos; una base documental puede guardar documentos con campos variables.",
        "Escalabilidad horizontal es repartir datos o carga entre varios servidores; no es exclusiva de NoSQL.",
        "Las garantías ACID y las opciones de escalado dependen del motor y su configuración."
    ],
    retoAplicacion: {
        pregunta: "Una aplicación debe procesar transferencias y además guardar perfiles de productos con atributos variables. ¿Tienes que usar el mismo modelo para ambos casos?",
        respuesta: "No necesariamente. SQL puede ser adecuado para las transferencias y una base documental para el catálogo. Considera requisitos de consistencia, integración, operación y costos antes de combinar motores."
    },
    descripcionRecurso: "Comparación equilibrada entre tablas relacionales y modelos NoSQL, con una nota de que escalabilidad y transacciones dependen del motor.",
    recursoHtml: `
        <img src="recursos-visuales/visuales_caps_programacion/sql-vs-nosql.svg"
         alt="Comparación entre modelo relacional SQL y varios modelos NoSQL; ambos pueden escalar y admitir transacciones según el motor">`,
    videoId: "8K1PKSqHFRQ",
    videoTitulo: "¿SQL o NoSQL? ¿Cuál base de datos es mejor? — EDteam",
    ejercicioPregunta: "¿Cuál es una característica distintiva de las bases de datos NoSQL orientadas a documentos como MongoDB?",
    opciones: [
        "A) Obligan a definir todas las columnas y tipos de datos antes de insertar el primer registro.",
        "B) Almacenan información en estructuras flexibles similares a JSON, permitiendo que los registros tengan distintos campos.",
        "C) Solo funcionan en computadoras sin conexión a internet.",
        "D) No permiten realizar búsquedas ni filtros sobre los datos almacenados."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! Las bases de datos documentales manejan esquemas dinámicos en formato JSON/BSON, facilitando la evolución rápida de los modelos de datos.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿Cuál es una característica distintiva de las bases de datos NoSQL orientadas a documentos como MongoDB?",
            opciones: [
                "A) Obligan a definir todas las columnas y tipos de datos antes de insertar el primer registro.",
                "B) Almacenan información en estructuras flexibles similares a JSON, permitiendo que los registros tengan distintos campos.",
                "C) Solo funcionan en computadoras sin conexión a internet.",
                "D) No permiten realizar búsquedas ni filtros sobre los datos almacenados."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Las bases de datos documentales manejan esquemas dinámicos en formato JSON/BSON, facilitando la evolución rápida de los modelos de datos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿En qué escenario resulta más recomendable elegir una base de datos relacional (SQL) con propiedades ACID?",
            opciones: [
                "A) Un sistema bancario de transferencias financieras donde cada transacción requiere consistencia estricta.",
                "B) Un sistema de caché temporal de sesiones de usuario en memoria RAM.",
                "C) El almacenamiento de millones de registros de sensores IoT con formatos variables cada segundo.",
                "D) Una red social enfocada exclusivamente en recomendaciones de grafos en tiempo real."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! Las operaciones financieras exigen integridad transaccional estricta (ACID) para garantizar que el dinero no se duplique ni se pierda ante fallos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué significa que una base de datos NoSQL favorezca la \"escalabilidad horizontal\"?",
            opciones: [
                "A) Que solo puede crecer aumentando la memoria RAM de un único servidor central.",
                "B) Que permite distribuir la carga y el almacenamiento añadiendo más servidores económicos en paralelo (clúster).",
                "C) Que las tablas solo pueden crecer en número de columnas pero no de filas.",
                "D) Que reduce automáticamente el tamaño de las imágenes almacenadas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! El escalamiento horizontal distribuye los datos entre múltiples nodos o servidores, permitiendo soportar tráfico masivo y alta disponibilidad.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Una plataforma recibe lecturas JSON de sensores con campos que varían según el dispositivo y necesita distribuir la carga entre varios servidores. ¿Qué opción encaja mejor con esos requisitos?",
            opciones: [
                "A) Una hoja de cálculo compartida como base principal.",
                "B) Una base documental NoSQL como MongoDB, evaluando el esquema y la estrategia de escalado.",
                "C) Un único archivo de texto plano sin índices.",
                "D) Una tabla relacional sin identificadores ni restricciones."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Una base documental permite almacenar documentos con campos variables y MongoDB ofrece opciones de escalado horizontal.",
            retroalimentacionIncorrecta: "Considera un modelo documental para datos JSON variables y evalúa cómo distribuir la carga."
        },
        {
            pregunta: "Un sistema de pedidos necesita relacionar clientes, productos e inventario, y aplicar restricciones para evitar referencias inválidas. ¿Qué modelo es una opción natural?",
            opciones: [
                "A) Una base relacional SQL con llaves y restricciones adecuadas.",
                "B) Archivos de texto independientes sin identificadores.",
                "C) Una base clave-valor sin modelar las relaciones.",
                "D) Una carpeta con un archivo por cada pedido."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! El modelo relacional permite expresar relaciones mediante llaves y aplicar restricciones de integridad.",
            retroalimentacionIncorrecta: "Elige el modelo que represente relaciones y restricciones referenciales de forma explícita."
        }
    ],
    referencias: [
        {
            titulo: "W3Schools. SQL Tutorial.",
            url: "https://www.w3schools.com/sql/"
        },
        {
            titulo: "W3Schools. MongoDB Tutorial.",
            url: "https://www.w3schools.com/mongodb/"
        },
        {
            titulo: "MongoDB Manual. What is MongoDB?",
            url: "https://www.mongodb.com/docs/manual/"
        },
        {
            titulo: "EDteam. ¿SQL o NoSQL? ¿Cuál base de datos es mejor? (video en español).",
            url: "https://www.youtube.com/watch?v=8K1PKSqHFRQ"
        }
    ],
    retoPractico: {
        tipo: "clasificar",
        titulo: "Elige el modelo de datos adecuado",
        instrucciones: "Clasifica cada escenario según el modelo que mejor encaja con sus requisitos. Arrastra una tarjeta a SQL o NoSQL; también puedes seleccionarla y tocar la categoría.",
        categorias: [
            { id: "sql", nombre: "SQL · Relacional" },
            { id: "nosql", nombre: "NoSQL · Flexible o distribuido" }
        ],
        items: [
            { id: "bank-transfers", texto: "Transferencias bancarias que requieren transacciones ACID.", categoria: "sql" },
            { id: "dynamic-catalog", texto: "Catálogo de productos con campos distintos según su categoría.", categoria: "nosql" },
            { id: "orders-relations", texto: "Pedidos que deben referenciar clientes y productos existentes.", categoria: "sql" },
            { id: "sensor-events", texto: "Eventos de sensores con campos variables y carga distribuida.", categoria: "nosql" }
        ]
    },
    actividadInteractiva: {
        instrucciones: "Elige un tipo de base de datos para cada caso y explica tu decisión: (1) transferencias bancarias que requieren consistencia transaccional; (2) catálogo de productos con atributos distintos según su categoría.",
        solucion: "Para las transferencias, SQL es una opción natural por sus transacciones ACID y relaciones explícitas. Para el catálogo variable, una base documental NoSQL puede facilitar documentos con campos distintos. La elección final también depende de requisitos de consistencia, consultas y operación."
    }
};

const capsulaSQLJoins = {
    id: 15,
    titulo: "Consultas SQL con JOIN: relacionar tablas",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "JOIN", "LlavesForaneas", "Consultas", "BasesDeDatos"],
    explicacion: `Cuando los datos se distribuyen en tablas relacionadas —como Estudiantes, Inscripciones y Cursos—, una consulta suele necesitar información de más de una tabla. <code>JOIN</code> combina filas mediante una condición que compara las llaves relacionadas; esa condición se escribe en <code>ON</code>.

<br><br><strong>INNER JOIN:</strong> devuelve solo las filas que encuentran coincidencia en ambas tablas. Si un estudiante no tiene una inscripción, no aparecerá en el resultado de un <code>INNER JOIN</code> entre Estudiantes e Inscripciones.

<br><strong>LEFT JOIN:</strong> conserva todas las filas de la tabla escrita a la izquierda. Cuando no existe una coincidencia en la tabla derecha, sus columnas aparecen como <code>NULL</code>. Sirve, por ejemplo, para detectar estudiantes sin inscripciones con un filtro como <code>WHERE i.estudiante_id IS NULL</code>.

<br><strong>Cómo construir una unión:</strong> identifica qué columnas representan la relación, escribe cada unión con su propia condición <code>ON</code> y selecciona únicamente los campos necesarios. Si omites la condición o comparas columnas incorrectas, puedes obtener combinaciones sin sentido o muchas más filas de las esperadas.

<br><strong>Lectura del resultado:</strong> una fila de Inscripciones representa una relación entre un estudiante y un curso. Si un estudiante cursa tres materias, aparecerá tres veces en el resultado detallado: no es necesariamente una duplicación incorrecta, sino una fila por cada inscripción.`,
    ejemploResuelto: {
        titulo: "Lista estudiantes, cursos y calificaciones",
        pasos: [
            "Estudiantes se relaciona con Inscripciones mediante id_estudiante y estudiante_id.",
            "Inscripciones se relaciona con Cursos mediante curso_id e id_curso.",
            "Usa INNER JOIN para incluir solo inscripciones existentes y filtra las calificaciones desde WHERE."
        ],
        codigo: `SELECT e.nombre, c.nombre_curso, i.calificacion
FROM Estudiantes AS e
INNER JOIN Inscripciones AS i
    ON i.estudiante_id = e.id_estudiante
INNER JOIN Cursos AS c
    ON c.id_curso = i.curso_id
WHERE i.calificacion >= 8;`,
        resultado: "Se muestra una fila por cada inscripción con calificación de 8 o más, incluyendo el nombre del estudiante y el curso correspondiente."
    },
    ideasClave: [
        "JOIN combina filas de tablas relacionadas mediante una condición ON.",
        "INNER JOIN conserva coincidencias; LEFT JOIN conserva todas las filas de la tabla izquierda.",
        "Una fila por inscripción puede repetir el nombre del estudiante porque representa una relación distinta."
    ],
    retoAplicacion: {
        pregunta: "Quieres encontrar estudiantes que todavía no tienen ninguna inscripción. ¿Qué unión y condición usarías?",
        respuesta: "Usa Estudiantes LEFT JOIN Inscripciones ON Inscripciones.estudiante_id = Estudiantes.id_estudiante y filtra con WHERE Inscripciones.estudiante_id IS NULL."
    },
    descripcionRecurso: "Esquema de las llaves que conectan Estudiantes, Inscripciones y Cursos para construir una consulta con dos JOIN.",
    recursoHtml: `
        <div class="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center" aria-label="Relación entre estudiantes, inscripciones y cursos">
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <h3 class="font-bold text-blue-950">Estudiantes</h3>
                <p class="mt-2 text-sm text-slate-700"><code>id_estudiante</code> · PK</p>
                <p class="text-sm text-slate-700"><code>nombre</code></p>
            </div>
            <span class="text-center font-bold text-vino-800" aria-hidden="true">1 → N</span>
            <div class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h3 class="font-bold text-violet-950">Inscripciones</h3>
                <p class="mt-2 text-sm text-slate-700"><code>estudiante_id</code> · FK</p>
                <p class="text-sm text-slate-700"><code>curso_id</code> · FK</p>
                <p class="text-sm text-slate-700"><code>calificacion</code></p>
            </div>
            <span class="text-center font-bold text-vino-800" aria-hidden="true">N → 1</span>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <h3 class="font-bold text-emerald-950">Cursos</h3>
                <p class="mt-2 text-sm text-slate-700"><code>id_curso</code> · PK</p>
                <p class="text-sm text-slate-700"><code>nombre_curso</code></p>
            </div>
        </div>`,
    videoId: "Kdzx3RKM658",
    videoTitulo: "JOIN en SQL: INNER JOIN, LEFT JOIN y cuándo usar cada uno — DataBoosters",
    quiz: [
        {
            pregunta: "¿Qué parte de la consulta especifica cómo se relacionan dos tablas en un JOIN?",
            opciones: [
                "A) ORDER BY",
                "B) ON",
                "C) DISTINCT",
                "D) LIMIT"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: ON compara las columnas relacionadas, como una llave foránea con la llave primaria correspondiente.",
            retroalimentacionIncorrecta: "Busca la cláusula que expresa la condición de coincidencia entre las columnas de ambas tablas."
        },
        {
            pregunta: "¿Qué resultado conserva un LEFT JOIN entre Estudiantes e Inscripciones?",
            opciones: [
                "A) Solo estudiantes que ya tienen una inscripción.",
                "B) Todos los estudiantes; las columnas de inscripción quedan en NULL si no hay coincidencia.",
                "C) Solo inscripciones cuyos estudiantes fueron eliminados.",
                "D) Una fila por cada combinación posible de ambas tablas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Así es: LEFT JOIN conserva todas las filas de la tabla izquierda y completa con NULL cuando no encuentra pareja.",
            retroalimentacionIncorrecta: "LEFT JOIN conserva la tabla ubicada a su izquierda, incluso cuando no hay coincidencia a la derecha."
        },
        {
            pregunta: "Una estudiante aparece tres veces en un resultado unido con Inscripciones y cursa tres materias. ¿Qué explicación es la más probable?",
            opciones: [
                "A) El JOIN siempre duplica datos por un error.",
                "B) Cada fila representa una inscripción distinta de esa estudiante.",
                "C) La llave primaria se convirtió automáticamente en NULL.",
                "D) SQL repitió filas porque faltó ORDER BY."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: una fila por inscripción es el resultado esperado cuando una estudiante se relaciona con varios cursos.",
            retroalimentacionIncorrecta: "Revisa la cardinalidad: una estudiante puede tener varias filas relacionadas en Inscripciones."
        }
    ],
    referencias: [
        {
            titulo: "PostgreSQL Documentation. Table Expressions — Joins Between Tables.",
            url: "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
        },
        {
            titulo: "W3Schools. SQL JOIN.",
            url: "https://www.w3schools.com/sql/sql_join.asp"
        },
        {
            titulo: "DataBoosters. JOIN en SQL: INNER JOIN, LEFT JOIN y cuándo usar cada uno (video en español).",
            url: "https://www.youtube.com/watch?v=Kdzx3RKM658"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Consulta las calificaciones relacionadas",
        instrucciones: "Escribe una consulta que muestre nombre del estudiante, nombre del curso y calificación para las inscripciones con calificación de al menos 8. Relaciona las tres tablas con sus llaves.",
        placeholder: "SELECT e.nombre, c.nombre_curso, i.calificacion\nFROM Estudiantes e\nJOIN Inscripciones i ON i.estudiante_id = e.id_estudiante\nJOIN Cursos c ON c.id_curso = i.curso_id\nWHERE i.calificacion >= 8;",
        requeridas: ["SELECT", "FROM ESTUDIANTES", "JOIN INSCRIPCIONES", "ON", "JOIN CURSOS", "CALIFICACION > = 8"]
    },
    actividadInteractiva: {
        instrucciones: "Explica por qué una consulta con INNER JOIN no muestra a estudiantes sin inscripciones y cómo cambiarías el enfoque para encontrarlos.",
        solucion: "INNER JOIN solo devuelve coincidencias. Para encontrar quienes no tienen inscripción, conserva todos los estudiantes con LEFT JOIN y filtra las filas donde la llave de Inscripciones sea NULL."
    }
};

const capsulaSQLAgrupaciones = {
    id: 16,
    titulo: "SQL: agrupar y resumir datos con GROUP BY y HAVING",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "GROUPBY", "HAVING", "Agregaciones", "BasesDeDatos"],
    explicacion: `Las funciones de agregación resumen varias filas y producen un resultado, por ejemplo, cuántas inscripciones hay o cuál es el promedio de calificaciones. Las más comunes son <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> y <code>MAX</code>.

<br><br><strong>GROUP BY:</strong> reúne las filas que comparten un valor, como todas las inscripciones de un mismo curso. La consulta calcula las agregaciones por cada grupo. Si seleccionas una columna que no está agregada, normalmente debe aparecer en <code>GROUP BY</code>.

<br><strong>WHERE y HAVING no son intercambiables:</strong> <code>WHERE</code> filtra filas antes de formar grupos; <code>HAVING</code> filtra los grupos ya calculados y permite condiciones sobre agregaciones, como <code>HAVING AVG(calificacion) &gt;= 8</code>.

<br><strong>Orden mental para resolver:</strong> primero identifica la población de filas con <code>FROM</code> y, si hace falta, <code>JOIN</code>; aplica filtros de fila con <code>WHERE</code>; define grupos con <code>GROUP BY</code>; calcula métricas; y finalmente filtra grupos con <code>HAVING</code>. <code>ORDER BY</code> sirve para ordenar el resultado final.

<br><strong>Errores comunes:</strong> intentar escribir <code>WHERE AVG(...)</code>, olvidar una columna no agregada en <code>GROUP BY</code>, o contar filas después de una unión que multiplica registros. Define qué significa cada fila antes de elegir <code>COUNT(*)</code> o una columna concreta.`,
    ejemploResuelto: {
        titulo: "Encuentra cursos con promedio de 8 o más",
        pasos: [
            "Parte de Inscripciones, donde cada fila representa a una persona inscrita en un curso.",
            "Agrupa por curso y calcula cuántas calificaciones hay y su promedio.",
            "Usa HAVING para conservar únicamente los grupos cuyo promedio alcanza 8."
        ],
        codigo: `SELECT curso_id,
       COUNT(*) AS total_inscripciones,
       AVG(calificacion) AS promedio
FROM Inscripciones
GROUP BY curso_id
HAVING AVG(calificacion) >= 8
ORDER BY promedio DESC;`,
        resultado: "La consulta devuelve una fila por curso, con el total de inscripciones y su promedio, ordenada desde el promedio más alto."
    },
    ideasClave: [
        "COUNT, SUM, AVG, MIN y MAX resumen valores de varias filas.",
        "GROUP BY define qué filas forman cada grupo.",
        "WHERE filtra filas antes de agrupar; HAVING filtra grupos después de agregar."
    ],
    retoAplicacion: {
        pregunta: "Quieres calcular el promedio por curso solo con calificaciones aprobatorias y mostrar únicamente cursos con al menos cinco aprobados. ¿Qué cláusula filtra cada condición?",
        respuesta: "Usa WHERE para filtrar las filas con calificación aprobatoria antes de agrupar; después usa GROUP BY curso_id y HAVING COUNT(*) >= 5 para filtrar los grupos."
    },
    descripcionRecurso: "Flujo de una consulta de resumen: filtrar filas, agruparlas, calcular métricas y filtrar los grupos resultantes.",
    recursoHtml: `
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Orden lógico para filtrar y agrupar datos">
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p class="text-xs font-bold uppercase text-blue-800">1 · Filas</p>
                <p class="mt-2 text-sm text-slate-700"><code>FROM</code> reúne los registros de origen.</p>
            </div>
            <div class="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p class="text-xs font-bold uppercase text-amber-800">2 · Filtro previo</p>
                <p class="mt-2 text-sm text-slate-700"><code>WHERE</code> descarta filas antes de agrupar.</p>
            </div>
            <div class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <p class="text-xs font-bold uppercase text-violet-800">3 · Grupos</p>
                <p class="mt-2 text-sm text-slate-700"><code>GROUP BY</code> reúne filas con la misma clave.</p>
            </div>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p class="text-xs font-bold uppercase text-emerald-800">4 · Resumen</p>
                <p class="mt-2 text-sm text-slate-700"><code>COUNT</code> y <code>AVG</code> calculan por grupo.</p>
            </div>
            <div class="rounded-xl border border-rose-200 bg-rose-50 p-4 sm:col-span-2 lg:col-span-1">
                <p class="text-xs font-bold uppercase text-rose-800">5 · Grupos</p>
                <p class="mt-2 text-sm text-slate-700"><code>HAVING</code> conserva grupos que cumplen la agregación.</p>
            </div>
        </div>`,
    videoId: "qBaK3sA-5rY",
    videoTitulo: "APRENDE SQL! GROUP BY y HAVING: 5 ejercicios resueltos — Ctrl Profe",
    quiz: [
        {
            pregunta: "¿Qué cláusula permite conservar solo grupos cuyo promedio es mayor o igual a 8?",
            opciones: [
                "A) WHERE AVG(calificacion) >= 8",
                "B) HAVING AVG(calificacion) >= 8",
                "C) ORDER BY AVG(calificacion) >= 8",
                "D) DISTINCT AVG(calificacion) >= 8"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: HAVING se aplica a los grupos y puede evaluar el resultado de una función de agregación.",
            retroalimentacionIncorrecta: "La condición depende de AVG después de agrupar; usa la cláusula que filtra grupos."
        },
        {
            pregunta: "¿Cuál es la diferencia entre WHERE y HAVING en una consulta agrupada?",
            opciones: [
                "A) WHERE filtra filas antes de agrupar y HAVING filtra grupos después.",
                "B) WHERE ordena grupos y HAVING ordena filas.",
                "C) Son sinónimos y siempre producen el mismo resultado.",
                "D) HAVING solo puede filtrar texto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Así es: WHERE actúa sobre filas individuales; HAVING actúa sobre los grupos ya formados.",
            retroalimentacionIncorrecta: "Recuerda la secuencia: primero se filtran filas, después se crean grupos y al final se filtran esos grupos."
        },
        {
            pregunta: "En un resumen por curso, ¿qué significa GROUP BY curso_id?",
            opciones: [
                "A) Ordena las filas por curso_id sin calcular grupos.",
                "B) Reúne las filas que comparten curso_id para calcular agregaciones por curso.",
                "C) Elimina todos los cursos repetidos de la tabla original.",
                "D) Filtra las calificaciones menores a cierto valor."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: GROUP BY forma un grupo por cada valor distinto de curso_id para resumir sus filas.",
            retroalimentacionIncorrecta: "GROUP BY define grupos para las agregaciones; ordenar resultados corresponde a ORDER BY."
        }
    ],
    referencias: [
        {
            titulo: "PostgreSQL Documentation. GROUP BY and HAVING.",
            url: "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP"
        },
        {
            titulo: "W3Schools. SQL GROUP BY.",
            url: "https://www.w3schools.com/sql/sql_groupby.asp"
        },
        {
            titulo: "Ctrl Profe. GROUP BY y HAVING: ejercicios resueltos (video en español).",
            url: "https://www.youtube.com/watch?v=qBaK3sA-5rY"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Resume las calificaciones por curso",
        instrucciones: "Escribe una consulta que cuente las inscripciones y calcule el promedio por curso. Muestra solo cursos con promedio de al menos 8 y ordena del promedio más alto al más bajo.",
        placeholder: "SELECT curso_id, COUNT(*) AS total, AVG(calificacion) AS promedio\nFROM Inscripciones\nGROUP BY curso_id\nHAVING AVG(calificacion) >= 8\nORDER BY promedio DESC;",
        requeridas: ["SELECT", "COUNT(*)", "AVG(CALIFICACION)", "FROM INSCRIPCIONES", "GROUP BY CURSO_ID", "HAVING AVG(CALIFICACION) > = 8", "ORDER BY"]
    },
    actividadInteractiva: {
        instrucciones: "Una compañera escribió WHERE AVG(calificacion) >= 8 en una consulta agrupada por curso. ¿Por qué falla la idea y qué cláusula debería usar?",
        solucion: "WHERE se evalúa antes de calcular los grupos, así que no puede filtrar el promedio agregado. La condición debe escribirse en HAVING, por ejemplo HAVING AVG(calificacion) >= 8."
    }
};

const capsulaSQLSubconsultas = {
    id: 17,
    titulo: "Subconsultas SQL: consultas dentro de consultas",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "8 minutos",
    nivel: "Avanzado",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "Subconsultas", "EXISTS", "IN", "BasesDeDatos"],
    explicacion: `Una subconsulta es una consulta anidada dentro de otra. Se utiliza cuando el resultado de una consulta ayuda a definir qué filas necesita la consulta principal. Para resolverla, pregúntate primero qué información debe obtener la consulta interna y luego cómo usará ese resultado la consulta externa.

<br><br><strong>Subconsulta escalar:</strong> devuelve un solo valor, por ejemplo el promedio general de calificaciones. La consulta externa puede compararlo con cada calificación. Si la subconsulta devuelve varias filas donde se espera un único valor, el motor genera un error.

<br><strong>IN y EXISTS:</strong> <code>IN</code> comprueba si un valor pertenece al conjunto devuelto por la subconsulta; <code>EXISTS</code> comprueba si la subconsulta encuentra al menos una fila. Suelen ser útiles para expresar pertenencia o existencia sin construir manualmente una unión para cada caso.

<br><strong>Subconsulta correlacionada:</strong> hace referencia a una columna de la consulta externa y se evalúa en relación con cada fila candidata. Por ejemplo, <code>NOT EXISTS</code> puede encontrar estudiantes para quienes no existe una inscripción relacionada.

<br><strong>Cuidado con NULL:</strong> <code>NOT IN</code> puede producir resultados inesperados si el conjunto incluye un valor <code>NULL</code>, porque la comparación queda como desconocida. Cuando se quiere comprobar ausencia de filas relacionadas, <code>NOT EXISTS</code> suele expresar la intención con más claridad. Evita anidar por costumbre: para cada subconsulta, identifica qué valor o conjunto retorna y revisa cómo se compara.`,
    ejemploResuelto: {
        titulo: "Compara cada calificación con el promedio general",
        pasos: [
            "La consulta interna calcula un único promedio con AVG(calificacion).",
            "La consulta externa recorre las inscripciones y compara cada calificación con ese promedio.",
            "El operador > conserva las calificaciones estrictamente mayores que el promedio."
        ],
        codigo: `SELECT estudiante_id, curso_id, calificacion
FROM Inscripciones
WHERE calificacion > (
    SELECT AVG(calificacion)
    FROM Inscripciones
);`,
        resultado: "Se obtienen las inscripciones con calificación superior al promedio general. La subconsulta devuelve un solo valor, por lo que puede usarse en la comparación."
    },
    ideasClave: [
        "Una subconsulta puede devolver un valor, una lista de valores o filas cuya existencia se comprueba.",
        "IN compara contra un conjunto; EXISTS y NOT EXISTS comprueban si hay filas relacionadas.",
        "En una subconsulta correlacionada, la consulta interna usa un valor de la fila externa; revisa con cuidado la condición de relación."
    ],
    retoAplicacion: {
        pregunta: "Quieres listar estudiantes que no aparecen en Inscripciones. ¿Por qué NOT EXISTS puede ser más seguro que NOT IN?",
        respuesta: "NOT EXISTS comprueba directamente que no hay una fila relacionada. NOT IN puede dar resultados inesperados si el conjunto de la subconsulta incluye NULL."
    },
    descripcionRecurso: "Diagrama de una consulta externa que compara filas con un promedio calculado por una subconsulta escalar.",
    recursoHtml: `
        <div class="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch" aria-label="Consulta externa que usa el resultado de una subconsulta">
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p class="text-xs font-bold uppercase tracking-wider text-blue-800">Consulta externa</p>
                <p class="mt-3 font-mono text-sm text-slate-800">SELECT ...</p>
                <p class="mt-2 font-mono text-sm text-slate-800">WHERE calificacion &gt; ( ... )</p>
                <p class="mt-3 text-sm text-slate-600">Compara cada fila con el valor que regresa la consulta interna.</p>
            </div>
            <span class="flex items-center justify-center text-2xl font-bold text-vino-800" aria-hidden="true">←</span>
            <div class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <p class="text-xs font-bold uppercase tracking-wider text-violet-800">Subconsulta escalar</p>
                <p class="mt-3 font-mono text-sm text-slate-800">SELECT AVG(calificacion)</p>
                <p class="font-mono text-sm text-slate-800">FROM Inscripciones</p>
                <p class="mt-3 text-sm text-slate-600">Devuelve un promedio para que la consulta externa lo use.</p>
            </div>
        </div>`,
    videoId: "l7PvZKSCWiw",
    videoTitulo: "Subconsultas SQL Server: IN, NOT IN, EXISTS y NOT EXISTS — Marianna Garcia",
    quiz: [
        {
            pregunta: "¿Qué debe devolver una subconsulta escalar colocada después de WHERE calificacion > (...) ?",
            opciones: [
                "A) Exactamente un valor que pueda compararse con cada fila.",
                "B) Siempre varias tablas completas.",
                "C) Una orden de actualización.",
                "D) Un nombre de columna sin valor."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: una comparación escalar espera un solo valor; si la subconsulta devuelve varias filas, la consulta puede fallar.",
            retroalimentacionIncorrecta: "El operador > compara un valor de cada fila con un único resultado de la subconsulta."
        },
        {
            pregunta: "¿Qué comprueba EXISTS (subconsulta)?",
            opciones: [
                "A) Que todos los registros son idénticos.",
                "B) Que la subconsulta devuelve al menos una fila.",
                "C) Que la consulta externa no tiene columnas NULL.",
                "D) Que el resultado está ordenado."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Así es: EXISTS es verdadero cuando la subconsulta encuentra al menos una fila.",
            retroalimentacionIncorrecta: "EXISTS evalúa la presencia de filas, no el orden ni la igualdad de todos los valores."
        },
        {
            pregunta: "¿Por qué NOT IN puede ser problemático si el conjunto de la subconsulta contiene NULL?",
            opciones: [
                "A) Porque NULL puede hacer que la comparación resulte desconocida y afectar el filtrado.",
                "B) Porque NOT IN elimina automáticamente la tabla.",
                "C) Porque SQL no permite NULL en ninguna consulta.",
                "D) Porque NOT IN convierte números en texto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: la lógica de tres valores de SQL hace que una comparación con NULL pueda quedar como desconocida; NOT EXISTS evita ese caso en muchas comprobaciones de ausencia.",
            retroalimentacionIncorrecta: "Considera cómo se comporta una comparación cuando uno de sus valores es NULL."
        }
    ],
    referencias: [
        {
            titulo: "PostgreSQL Documentation. Subquery Expressions.",
            url: "https://www.postgresql.org/docs/current/functions-subquery.html"
        },
        {
            titulo: "W3Schools. SQL Subqueries.",
            url: "https://www.w3schools.com/sql/sql_subqueries.asp"
        },
        {
            titulo: "Marianna Garcia. Subconsultas SQL Server: IN, NOT IN, EXISTS y NOT EXISTS (video en español).",
            url: "https://www.youtube.com/watch?v=l7PvZKSCWiw"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Encuentra estudiantes sin inscripciones",
        instrucciones: "Escribe una consulta que liste el id y nombre de estudiantes para quienes no existe ninguna fila relacionada en Inscripciones. Usa una subconsulta correlacionada con NOT EXISTS.",
        placeholder: "SELECT e.id_estudiante, e.nombre\nFROM Estudiantes AS e\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM Inscripciones AS i\n    WHERE i.estudiante_id = e.id_estudiante\n);",
        requeridas: ["SELECT", "FROM ESTUDIANTES", "WHERE NOT EXISTS", "SELECT 1", "FROM INSCRIPCIONES", "I.ESTUDIANTE_ID = E.ID_ESTUDIANTE"]
    },
    actividadInteractiva: {
        instrucciones: "Describe qué aporta la condición i.estudiante_id = e.id_estudiante dentro del NOT EXISTS y qué ocurriría si se omitiera.",
        solucion: "La condición correlaciona cada estudiante externo con sus inscripciones. Sin ella, NOT EXISTS comprobaría si la tabla Inscripciones está vacía en general, no si existe una inscripción para cada estudiante."
    }
};