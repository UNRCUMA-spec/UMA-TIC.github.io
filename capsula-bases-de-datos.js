const capsulaBD = {
    id: 203,
    area: "Datos, sistemas de información e inteligencia artificial",
    titulo: "Normalización de Bases de Datos Relacionales y Consultas SQL",
    duracion: "10 min",
    nivel: "Avanzado",
    formato: "Quiz",
    resumenCorto: "Aprende las formas normales (1FN, 2FN, 3FN) para evitar redundancias y asegurar la consistencia de los datos en sistemas de información, además de construir consultas declarativas en lenguaje SQL.",
    tags: [
        "Bases de Datos",
        "SQL",
        "1FN",
        "2FN",
        "3FN",
        "Normalización",
        "Primary Key",
        "Foreign Key",
        "JOIN"
    ],
    explicacion: "El modelo relacional organiza los datos en tablas con llaves primarias (PK) y foráneas (FK) para garantizar integridad y evitar anomalías. La normalización (1FN, 2FN, 3FN) elimina datos no atómicos, dependencias parciales y dependencias transitivas, mientras que SQL permite consultar, filtrar y relacionar registros de forma declarativa.",
    recursoHtml: `
        <div id="uma-full-bd" class="space-y-6 text-xs sm:text-sm text-slate-800">
            <style>
                #uma-full-bd .drag-item {
                    cursor: grab;
                    user-select: none;
                    touch-action: manipulation;
                    transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
                }
                #uma-full-bd .drag-item:active { cursor: grabbing; }
                #uma-full-bd .drag-item.selected-chip {
                    transform: scale(1.02);
                    box-shadow: 0 0 0 3px #7c2ae8;
                    border-color: #7c2ae8 !important;
                    background-color: #f6f0ff !important;
                }
                #uma-full-bd .drop-zone {
                    min-height: 96px;
                    transition: background-color 0.2s ease, border-color 0.2s ease;
                }
                #uma-full-bd .drop-zone.drag-over {
                    background-color: #efe7ff !important;
                    border-color: #7c2ae8 !important;
                    border-style: solid !important;
                }
            </style>

            <!-- 1. Marco Teórico Amplio -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-5">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    1. Marco Teórico: Fundamentos del Modelo Relacional e Integridad
                </h4>

                <div class="space-y-3 leading-relaxed text-slate-700">
                    <p>
                        Propuesto por <strong>Edgar F. Codd</strong> en 1970, el <strong>Modelo Relacional</strong> representa los datos como una colección de relaciones matemáticas (tablas bidimensionales). Cada tabla modela una entidad del mundo real (como <code>CLIENTES</code> o <code>PRODUCTOS</code>), donde cada fila o <strong>tupla</strong> es una instancia única y cada columna o <strong>atributo</strong> posee un dominio de tipo de dato estricto (<code>INT</code>, <code>VARCHAR</code>, <code>DECIMAL</code>, <code>DATE</code>).
                    </p>
                    <p>
                        Para evitar anomalías de inserción, actualización y borrado, los Sistemas Gestores de Bases de Datos Relacionales (<strong>RDBMS</strong> como PostgreSQL, MySQL o SQL Server) aplican reglas estrictas de integridad y propiedades transaccionales <strong>ACID</strong> (Atomicidad, Consistencia, Aislamiento y Durabilidad).
                    </p>
                </div>

                <div>
                    <h5 class="font-bold text-slate-900 mb-2.5">1.1 Restricciones Estructurales del Esquema</h5>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div class="bg-purple-50/50 p-3.5 rounded-xl border border-purple-100">
                            <span class="inline-block bg-purple-900 text-white text-[11px] font-extrabold px-2 py-0.5 rounded mb-1.5">PK • Primary Key</span>
                            <h6 class="font-bold text-slate-900 text-xs sm:text-sm mb-1">Integridad de Entidad</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">Identifica unívocamente cada tupla. Nunca puede ser <code>NULL</code> ni repetirse dentro de la misma tabla.</p>
                        </div>
                        <div class="bg-purple-50/50 p-3.5 rounded-xl border border-purple-100">
                            <span class="inline-block bg-purple-700 text-white text-[11px] font-extrabold px-2 py-0.5 rounded mb-1.5">FK • Foreign Key</span>
                            <h6 class="font-bold text-slate-900 text-xs sm:text-sm mb-1">Integridad Referencial</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">Vincula una tabla hija con la PK de una tabla padre, impidiendo registros huérfanos sin correspondencia.</p>
                        </div>
                        <div class="bg-purple-50/50 p-3.5 rounded-xl border border-purple-100">
                            <span class="inline-block bg-indigo-950 text-white text-[11px] font-extrabold px-2 py-0.5 rounded mb-1.5">UNIQUE / NOT NULL</span>
                            <h6 class="font-bold text-slate-900 text-xs sm:text-sm mb-1">Integridad de Dominio</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">Garantiza que campos críticos (como correo electrónico o CURP) sean obligatorios y sin duplicados.</p>
                        </div>
                        <div class="bg-purple-50/50 p-3.5 rounded-xl border border-purple-100">
                            <span class="inline-block bg-violet-700 text-white text-[11px] font-extrabold px-2 py-0.5 rounded mb-1.5">1:N / N:M</span>
                            <h6 class="font-bold text-slate-900 text-xs sm:text-sm mb-1">Cardinalidad</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">Las relaciones muchos a muchos (N:M) se resuelven creando una <strong>tabla intermedia</strong> con dos llaves foráneas.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5 border-l-4 border-purple-500">
                    <div class="flex flex-wrap items-center gap-2 mb-1.5">
                        <span class="bg-purple-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded">CASO DE ESTUDIO REAL</span>
                        <h5 class="font-bold text-white text-sm sm:text-base">Modelado Relacional de una Plataforma E-Commerce</h5>
                    </div>
                    <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
                        En una tienda en línea, un cliente puede realizar múltiples pedidos (relación <strong>1:N</strong> entre <code>CLIENTES</code> y <code>PEDIDOS</code>), y un pedido puede incluir varios productos mientras un producto aparece en muchos pedidos (relación <strong>N:M</strong>). Para evitar repetir el nombre y precio de cada producto en cada orden, se diseña la tabla asociativa <code>DETALLE_PEDIDO</code> que contiene <code>id_pedido (FK)</code>, <code>id_producto (FK)</code>, <code>cantidad</code> y <code>precio_unitario_historico</code>.
                    </p>
                </div>
            </div>

            <!-- 2. Laboratorio Interactivo -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-6">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    2. Laboratorio Interactivo de Normalización y SQL
                </h4>

                <div>
                    <h5 class="font-bold text-slate-900 mb-1.5">2.1 Inspector Interactivo de Normalización (Tabla sin normalizar → 3FN)</h5>
                    <p class="text-xs text-slate-600 mb-3">
                        Observa cómo evoluciona una tabla defectuosa de ventas escolares al aplicar paso a paso las reglas de normalización:
                    </p>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                        <button type="button" onclick="setNormStep(0, this)" class="bd-norm-btn p-2.5 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer">0. Sin Normalizar</button>
                        <button type="button" onclick="setNormStep(1, this)" class="bd-norm-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">1. Aplicar 1FN</button>
                        <button type="button" onclick="setNormStep(2, this)" class="bd-norm-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">2. Aplicar 2FN</button>
                        <button type="button" onclick="setNormStep(3, this)" class="bd-norm-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">3. Aplicar 3FN</button>
                    </div>

                    <div id="bd-norm-panel" class="bg-purple-50/40 border border-purple-100 rounded-xl p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <h6 class="font-bold text-rose-800 text-sm sm:text-base">Estado 0: Tabla Plana con Anomalías (0FN)</h6>
                            <span class="text-xs font-semibold bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded">Datos multivaluados y redundantes</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-700 mb-3">
                            La columna <code>productos</code> contiene varios valores separados por comas en una sola celda y los datos del cliente se repiten en cada compra.
                        </p>
                        <div class="overflow-x-auto rounded-lg border border-purple-100 bg-white">
                            <table class="w-full text-xs text-left">
                                <thead class="bg-purple-100/70 text-purple-950">
                                    <tr>
                                        <th class="p-2.5">id_venta</th>
                                        <th class="p-2.5">cliente</th>
                                        <th class="p-2.5">cp_cliente</th>
                                        <th class="p-2.5">ciudad_cliente</th>
                                        <th class="p-2.5 bg-rose-100 text-rose-900">productos (celda no atómica)</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-purple-100 font-mono">
                                    <tr>
                                        <td class="p-2.5">101</td>
                                        <td class="p-2.5">Ana López</td>
                                        <td class="p-2.5">06000</td>
                                        <td class="p-2.5">CDMX</td>
                                        <td class="p-2.5 bg-rose-50 text-rose-900">Laptop, Mouse, Mochila</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-6">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h5 class="font-bold text-purple-200 text-sm sm:text-base">2.2 Simulador Interactivo de Consultas SQL (SELECT, JOIN, WHERE)</h5>
                        <span class="text-xs bg-purple-700/50 text-purple-100 border border-purple-400/30 px-2.5 py-0.5 rounded-full font-semibold">Ejecución en vivo</span>
                    </div>
                    <p class="text-xs text-purple-100/85 mb-3">
                        Selecciona una consulta SQL para ejecutarla sobre las tablas relacionadas <code class="text-purple-200">CLIENTES</code> y <code class="text-purple-200">PEDIDOS</code>:
                    </p>

                    <div class="flex flex-wrap gap-2 mb-3">
                        <button type="button" onclick="runSQLSim('all', this)" class="sql-sim-btn px-3 py-2 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer">1. SELECT * (Todos los pedidos)</button>
                        <button type="button" onclick="runSQLSim('where', this)" class="sql-sim-btn px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-purple-100 hover:bg-slate-700 border border-purple-400/20 cursor-pointer">2. WHERE total &gt; 500</button>
                        <button type="button" onclick="runSQLSim('join', this)" class="sql-sim-btn px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-purple-100 hover:bg-slate-700 border border-purple-400/20 cursor-pointer">3. INNER JOIN Clientes + Pedidos</button>
                        <button type="button" onclick="runSQLSim('group', this)" class="sql-sim-btn px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-purple-100 hover:bg-slate-700 border border-purple-400/20 cursor-pointer">4. GROUP BY + SUM (Total por cliente)</button>
                    </div>

                    <pre id="sql-code-box" class="bg-black/45 border border-purple-400/20 rounded-xl p-3.5 text-xs text-emerald-300 overflow-x-auto mb-3 font-mono leading-relaxed">SELECT id_pedido, id_cliente, estado, total
FROM PEDIDOS;</pre>

                    <div class="overflow-x-auto rounded-xl border border-purple-400/20 bg-slate-800/80">
                        <table id="sql-result-table" class="w-full text-xs text-left border-collapse"></table>
                    </div>
                </div>
            </div>

            <!-- 3. Ejercicio Drag & Drop -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-2.5">
                    <h4 class="text-lg sm:text-xl font-bold text-purple-900">3. Ejercicio Interactivo: Roles y Restricciones en el Esquema Relacional</h4>
                    <span class="text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200 px-3 py-1 rounded-full">Arrastrar y Soltar / Clic</span>
                </div>
                <p class="text-xs text-slate-600">
                    Arrastra cada atributo o regla de negocio de una tabla <code>ESTUDIANTES</code> / <code>INSCRIPCIONES</code> a su clasificación relacional exacta:
                </p>

                <div id="bd-dnd-bank" class="flex flex-wrap gap-2 p-3.5 bg-purple-50/50 rounded-xl border border-purple-100 min-h-[68px]"
                     ondragover="allowDropBD(event)" ondragleave="dragLeaveBD(event)" ondrop="dropItemBD(event, 'bd-dnd-bank')" onclick="tapZoneToReturnBD(event, 'bd-dnd-bank')">
                    <div id="bd-chip-1" draggable="true" ondragstart="dragStartBD(event)" onclick="selectChipForTapBD(event, this)" data-target="pk"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        matricula_id (Identificador único e irrepetible de cada alumno)
                    </div>
                    <div id="bd-chip-2" draggable="true" ondragstart="dragStartBD(event)" onclick="selectChipForTapBD(event, this)" data-target="fk"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        carrera_id dentro de ESTUDIANTES (apunta a tabla CARRERAS)
                    </div>
                    <div id="bd-chip-3" draggable="true" ondragstart="dragStartBD(event)" onclick="selectChipForTapBD(event, this)" data-target="atomico"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Separar "nombre_completo" en "nombre" y "apellido_paterno" (1FN)
                    </div>
                    <div id="bd-chip-4" draggable="true" ondragstart="dragStartBD(event)" onclick="selectChipForTapBD(event, this)" data-target="constraint"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Exigir que correo_institucional sea obligatorio y no se duplique
                    </div>
                    <div id="bd-chip-5" draggable="true" ondragstart="dragStartBD(event)" onclick="selectChipForTapBD(event, this)" data-target="fk"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        curso_id en la tabla intermedia INSCRIPCIONES
                    </div>
                    <div id="bd-chip-6" draggable="true" ondragstart="dragStartBD(event)" onclick="selectChipForTapBD(event, this)" data-target="atomico"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Evitar listas de teléfonos en una sola celda de la tabla
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">Llave Primaria (PK)</h5>
                        <div id="bd-zone-pk" data-accept="pk" ondragover="allowDropBD(event)" ondragleave="dragLeaveBD(event)" ondrop="dropItemBD(event, 'bd-zone-pk')" onclick="tapDropZoneBD(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">Llave Foránea (FK)</h5>
                        <div id="bd-zone-fk" data-accept="fk" ondragover="allowDropBD(event)" ondragleave="dragLeaveBD(event)" ondrop="dropItemBD(event, 'bd-zone-fk')" onclick="tapDropZoneBD(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">Atributo Atómico (1FN)</h5>
                        <div id="bd-zone-atomico" data-accept="atomico" ondragover="allowDropBD(event)" ondragleave="dragLeaveBD(event)" ondrop="dropItemBD(event, 'bd-zone-atomico')" onclick="tapDropZoneBD(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">UNIQUE / NOT NULL</h5>
                        <div id="bd-zone-constraint" data-accept="constraint" ondragover="allowDropBD(event)" ondragleave="dragLeaveBD(event)" ondrop="dropItemBD(event, 'bd-zone-constraint')" onclick="tapDropZoneBD(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                </div>

                <div class="flex flex-wrap gap-2.5 pt-1">
                    <button type="button" onclick="verifyDnD('bd')" class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer">Verificar respuestas</button>
                    <button type="button" onclick="resetDnD('bd')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer">Reiniciar ejercicio</button>
                </div>
                <div id="bd-dnd-feedback" class="hidden p-3 rounded-xl text-xs font-semibold"></div>
            </div>

            <!-- 4. Evaluación Formativa -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-5">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    4. Evaluación Formativa Integrada
                </h4>

                <div class="pb-4 border-b border-purple-100">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 1 • Opción Múltiple (Diseño Relacional)</span>
                    <p class="font-semibold text-slate-900 mb-2.5">
                        En una tabla <code>EMPLEADOS (id_emp PK, nombre, id_depto, nombre_depto)</code>, el atributo <code>nombre_depto</code> depende de <code>id_depto</code> y no directamente de la llave primaria <code>id_emp</code>. ¿Qué forma normal se está violando?
                    </p>
                    <div class="space-y-1.5">
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="bd_q1" value="a" class="mt-0.5 accent-purple-700">
                            <span><strong>Primera Forma Normal (1FN):</strong> Porque los nombres no son números enteros.</span>
                        </label>
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="bd_q1" value="b" class="mt-0.5 accent-purple-700">
                            <span><strong>Tercera Forma Normal (3FN):</strong> Porque existe una dependencia transitiva entre atributos no clave (<code>id_emp → id_depto → nombre_depto</code>).</span>
                        </label>
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="bd_q1" value="c" class="mt-0.5 accent-purple-700">
                            <span><strong>Ninguna:</strong> Repetir el nombre del departamento en cada empleado es una buena práctica.</span>
                        </label>
                    </div>
                    <div id="bd-q1-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <div class="pb-4 border-b border-purple-100">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 2 • Verdadero o Falso</span>
                    <p class="font-semibold text-slate-900 mb-2.5">
                        "En SQL, ejecutar una sentencia <code>DELETE FROM CLIENTES;</code> sin la cláusula <code>WHERE</code> eliminará únicamente el último registro insertado en la tabla."
                    </p>
                    <div class="flex gap-3">
                        <label class="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs font-semibold">
                            <input type="radio" name="bd_q2" value="V" class="accent-purple-700"> Verdadero
                        </label>
                        <label class="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs font-semibold">
                            <input type="radio" name="bd_q2" value="F" class="accent-purple-700"> Falso
                        </label>
                    </div>
                    <div id="bd-q2-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 3 • Completar Párrafo Técnico</span>
                    <div class="bg-purple-50/40 p-3.5 rounded-xl border border-purple-100 text-xs leading-loose text-slate-800">
                        Para combinar filas de dos tablas relacionadas en una misma consulta SQL basándose en la coincidencia entre una llave primaria y una llave foránea se utiliza la cláusula
                        <select id="bd_q3_a" class="mx-1 px-2 py-1 rounded-lg border border-purple-300 bg-white font-semibold text-purple-900">
                            <option value="">-- seleccionar --</option>
                            <option value="join">INNER JOIN</option>
                            <option value="drop">DROP TABLE</option>
                            <option value="alter">ALTER VIEW</option>
                        </select>,
                        mientras que para filtrar únicamente las filas que cumplen una condición lógica específica se emplea la cláusula
                        <select id="bd_q3_b" class="mx-1 px-2 py-1 rounded-lg border border-purple-300 bg-white font-semibold text-purple-900">
                            <option value="">-- seleccionar --</option>
                            <option value="order">ORDER BY</option>
                            <option value="where">WHERE</option>
                            <option value="grant">GRANT</option>
                        </select>.
                    </div>
                    <div id="bd-q3-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <button type="button" onclick="gradeQuiz('bd')" class="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer">
                    Calcular puntaje de la cápsula
                </button>
                <div id="bd-score-box" class="hidden p-3.5 rounded-xl border font-bold text-xs sm:text-sm"></div>
            </div>

            <!-- 5. Referencias APA 7.ª Edición -->
            <div class="bg-slate-900 text-purple-100 rounded-2xl p-5 border border-purple-900/40">
                <h5 class="text-sm font-bold text-white mb-2">Referencias Bibliográficas (APA 7.ª edición)</h5>
                <ul class="space-y-1.5 text-xs text-purple-100/90 leading-relaxed pl-5 -indent-5">
                    <li>Codd, E. F. (1970). A relational model of data for large shared data banks. <em>Communications of the ACM</em>, 13(6), 377–387. https://doi.org/10.1145/362384.362685</li>
                    <li>Connolly, T., &amp; Begg, C. (2015). <em>Database systems: A practical approach to design, implementation, and management</em> (6.ª ed.). Pearson.</li>
                    <li>Elmasri, R., &amp; Navathe, S. B. (2016). <em>Fundamentals of database systems</em> (7.ª ed.). Pearson.</li>
                    <li>Silberschatz, A., Korth, H. F., &amp; Sudarshan, S. (2020). <em>Database system concepts</em> (7.ª ed.). McGraw-Hill.</li>
                </ul>
            </div>
        </div>
    `,
    ejercicioPregunta: "En una tabla EMPLEADOS (id_emp PK, nombre, id_depto, nombre_depto), donde nombre_depto depende de id_depto y no de id_emp, ¿qué forma normal se viola?",
    opciones: [
        "Tercera Forma Normal (3FN): por dependencia transitiva entre atributos no clave.",
        "Primera Forma Normal (1FN): porque los nombres no son enteros.",
        "Ninguna: repetir nombre_depto es obligatorio en SQL.",
        "Regla de integridad de dominio."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! Se viola la Tercera Forma Normal (3FN) por dependencia transitiva (id_emp → id_depto → nombre_depto).",
    retroalimentacionIncorrecta: "Se viola la Tercera Forma Normal (3FN) debido a una dependencia transitiva entre atributos no clave."
};

const normStepsData = [
    `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <h6 class="font-bold text-rose-800 text-sm sm:text-base">Estado 0: Tabla Plana con Anomalías (0FN)</h6>
            <span class="text-xs font-semibold bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded">Datos multivaluados y redundantes</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 mb-3">La columna <code>productos</code> contiene varios valores separados por comas en una sola celda y los datos del cliente se repiten en cada compra.</p>
        <div class="overflow-x-auto rounded-lg border border-purple-100 bg-white">
            <table class="w-full text-xs text-left">
                <thead class="bg-purple-100/70 text-purple-950">
                    <tr><th class="p-2.5">id_venta</th><th class="p-2.5">cliente</th><th class="p-2.5">cp_cliente</th><th class="p-2.5">ciudad_cliente</th><th class="p-2.5 bg-rose-100 text-rose-900">productos (celda no atómica)</th></tr>
                </thead>
                <tbody class="divide-y divide-purple-100 font-mono">
                    <tr><td class="p-2.5">101</td><td class="p-2.5">Ana López</td><td class="p-2.5">06000</td><td class="p-2.5">CDMX</td><td class="p-2.5 bg-rose-50 text-rose-900">Laptop, Mouse, Mochila</td></tr>
                </tbody>
            </table>
        </div>
    `,
    `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <h6 class="font-bold text-purple-900 text-sm sm:text-base">1. Primera Forma Normal (1FN): Atomicidad</h6>
            <span class="text-xs font-semibold bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded">Sin grupos repetitivos</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 mb-3">Regla: Cada celda debe contener un <strong>único valor atómico</strong> y cada fila debe identificarse mediante una llave primaria compuesta <code>(id_venta, id_prod)</code>.</p>
        <div class="overflow-x-auto rounded-lg border border-purple-100 bg-white">
            <table class="w-full text-xs text-left">
                <thead class="bg-purple-100/70 text-purple-950">
                    <tr><th class="p-2.5">id_venta (PK)</th><th class="p-2.5">id_prod (PK)</th><th class="p-2.5">desc_prod</th><th class="p-2.5">cliente</th><th class="p-2.5">cp_cliente</th><th class="p-2.5">ciudad</th></tr>
                </thead>
                <tbody class="divide-y divide-purple-100 font-mono">
                    <tr><td class="p-2.5">101</td><td class="p-2.5">P01</td><td class="p-2.5">Laptop</td><td class="p-2.5">Ana López</td><td class="p-2.5">06000</td><td class="p-2.5">CDMX</td></tr>
                    <tr><td class="p-2.5">101</td><td class="p-2.5">P02</td><td class="p-2.5">Mouse</td><td class="p-2.5">Ana López</td><td class="p-2.5">06000</td><td class="p-2.5">CDMX</td></tr>
                </tbody>
            </table>
        </div>
    `,
    `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <h6 class="font-bold text-purple-900 text-sm sm:text-base">2. Segunda Forma Normal (2FN): Dependencia Funcional Completa</h6>
            <span class="text-xs font-semibold bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded">Elimina dependencias parciales</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 mb-3">Regla: Estando en 1FN, ningún atributo no clave debe depender solo de una parte de la llave primaria compuesta. Separamos la tabla <code>PRODUCTOS</code> y <code>DETALLE_VENTA</code>.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div class="bg-white p-3 rounded-lg border border-purple-200">
                <strong class="text-purple-900 block mb-1">PRODUCTOS (id_prod PK, desc_prod)</strong>
                P01 → Laptop | P02 → Mouse
            </div>
            <div class="bg-white p-3 rounded-lg border border-purple-200">
                <strong class="text-purple-900 block mb-1">DETALLE_VENTA (id_venta FK, id_prod FK)</strong>
                (101, P01) | (101, P02)
            </div>
        </div>
    `,
    `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <h6 class="font-bold text-purple-900 text-sm sm:text-base">3. Tercera Forma Normal (3FN): Sin Dependencias Transitivas</h6>
            <span class="text-xs font-semibold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded">Esquema óptimo y libre de redundancia</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 mb-3">Regla: Estando en 2FN, ningún atributo no clave depende de otro atributo no clave (<code>cp_cliente → ciudad</code>). Se extrae el catálogo <code>CODIGOS_POSTALES</code>.</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
            <div class="bg-white p-3 rounded-lg border border-purple-200">
                <strong class="text-purple-900 block mb-1">CLIENTES</strong>
                id_cliente (PK), nombre, cp (FK)
            </div>
            <div class="bg-white p-3 rounded-lg border border-purple-200">
                <strong class="text-purple-900 block mb-1">CODIGOS_POSTALES</strong>
                cp (PK), ciudad, estado
            </div>
            <div class="bg-white p-3 rounded-lg border border-purple-200">
                <strong class="text-purple-900 block mb-1">VENTAS + DETALLE</strong>
                Relacionados vía PK → FK
            </div>
        </div>
    `
];

function setNormStep(idx, btn) {
    document.querySelectorAll('.bd-norm-btn').forEach(b => {
        b.className = 'bd-norm-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer';
    });
    if (btn) btn.className = 'bd-norm-btn p-2.5 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer';
    const panel = document.getElementById('bd-norm-panel');
    if (panel && normStepsData[idx]) panel.innerHTML = normStepsData[idx];
}

const sqlQueries = {
    all: {
        code: `SELECT id_pedido, id_cliente, estado, total
FROM PEDIDOS;`,
        headers: ['id_pedido', 'id_cliente', 'estado', 'total'],
        rows: [
            ['P-101', 'C01', 'Entregado', '$450.00'],
            ['P-102', 'C02', 'Enviado', '$820.00'],
            ['P-103', 'C01', 'Entregado', '$190.00'],
            ['P-104', 'C03', 'Procesando', '$1,150.00']
        ]
    },
    where: {
        code: `SELECT id_pedido, id_cliente, estado, total
FROM PEDIDOS
WHERE total > 500;`,
        headers: ['id_pedido', 'id_cliente', 'estado', 'total'],
        rows: [
            ['P-102', 'C02', 'Enviado', '$820.00'],
            ['P-104', 'C03', 'Procesando', '$1,150.00']
        ]
    },
    join: {
        code: `SELECT P.id_pedido, C.nombre AS cliente, C.ciudad, P.total
FROM PEDIDOS P
INNER JOIN CLIENTES C ON P.id_cliente = C.id_cliente;`,
        headers: ['id_pedido', 'cliente', 'ciudad', 'total'],
        rows: [
            ['P-101', 'Ana López', 'CDMX', '$450.00'],
            ['P-102', 'Carlos Ruiz', 'Puebla', '$820.00'],
            ['P-103', 'Ana López', 'CDMX', '$190.00'],
            ['P-104', 'Sofía Méndez', 'Monterrey', '$1,150.00']
        ]
    },
    group: {
        code: `SELECT C.nombre, COUNT(P.id_pedido) AS num_pedidos, SUM(P.total) AS monto_total
FROM CLIENTES C
INNER JOIN PEDIDOS P ON C.id_cliente = P.id_cliente
GROUP BY C.nombre;`,
        headers: ['nombre', 'num_pedidos', 'monto_total'],
        rows: [
            ['Ana López', '2', '$640.00'],
            ['Carlos Ruiz', '1', '$820.00'],
            ['Sofía Méndez', '1', '$1,150.00']
        ]
    }
};

function runSQLSim(type, btn) {
    if (btn) {
        document.querySelectorAll('.sql-sim-btn').forEach(b => {
            b.className = 'sql-sim-btn px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-purple-100 hover:bg-slate-700 border border-purple-400/20 cursor-pointer';
        });
        btn.className = 'sql-sim-btn px-3 py-2 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer';
    }
    const q = sqlQueries[type];
    const codeBox = document.getElementById('sql-code-box');
    const resultTable = document.getElementById('sql-result-table');
    if (!q || !codeBox || !resultTable) return;

    codeBox.textContent = q.code;
    const thead = `<thead><tr class="bg-purple-900 text-white">${q.headers.map(h => `<th class="px-3 py-2 border-b border-purple-400/20 font-mono">${h}</th>`).join('')}</tr></thead>`;
    const tbody = `<tbody class="divide-y divide-purple-400/15 font-mono text-purple-100">${q.rows.map(r => `<tr class="hover:bg-slate-700/70">${r.map(c => `<td class="px-3 py-2">${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
    resultTable.innerHTML = thead + tbody;
}

let selectedTapChipBD = null;

function dragStartBD(ev) {
    ev.dataTransfer.setData('text/plain', ev.target.id);
    if (selectedTapChipBD) {
        selectedTapChipBD.classList.remove('selected-chip');
        selectedTapChipBD = null;
    }
}

function allowDropBD(ev) {
    ev.preventDefault();
    const target = ev.currentTarget;
    if (target.classList.contains('drop-zone') || target.id.endsWith('-dnd-bank')) {
        target.classList.add('drag-over');
    }
}

function dragLeaveBD(ev) {
    ev.currentTarget.classList.remove('drag-over');
}

function dropItemBD(ev, zoneId) {
    ev.preventDefault();
    const zone = document.getElementById(zoneId);
    if (zone) zone.classList.remove('drag-over');
    const chipId = ev.dataTransfer.getData('text/plain');
    const chip = document.getElementById(chipId);
    if (chip && zone) {
        chip.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        chip.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        zone.appendChild(chip);
    }
}

function selectChipForTapBD(ev, chip) {
    ev.stopPropagation();
    if (selectedTapChipBD === chip) {
        chip.classList.remove('selected-chip');
        selectedTapChipBD = null;
        return;
    }
    if (selectedTapChipBD) selectedTapChipBD.classList.remove('selected-chip');
    selectedTapChipBD = chip;
    chip.classList.add('selected-chip');
}

function tapDropZoneBD(zone) {
    if (selectedTapChipBD) {
        selectedTapChipBD.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        selectedTapChipBD.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        zone.appendChild(selectedTapChipBD);
        selectedTapChipBD = null;
    }
}

function tapZoneToReturnBD(ev, bankId) {
    if (selectedTapChipBD && ev.target.id === bankId) {
        const bank = document.getElementById(bankId);
        selectedTapChipBD.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        selectedTapChipBD.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        bank.appendChild(selectedTapChipBD);
        selectedTapChipBD = null;
    }
}

function verifyDnDBD() {
    const bank = document.getElementById('bd-dnd-bank');
    const zones = document.querySelectorAll('#uma-full-bd .drop-zone');
    const fb = document.getElementById('bd-dnd-feedback');
    if (!bank || !fb) return;

    let totalChips = 0;
    let correctCount = 0;
    const remainingInBank = bank.querySelectorAll('.drag-item').length;

    zones.forEach(zone => {
        const expected = zone.getAttribute('data-accept');
        zone.querySelectorAll('.drag-item').forEach(chip => {
            totalChips++;
            const actual = chip.getAttribute('data-target');
            chip.classList.remove('bg-white', 'border-purple-200', 'text-slate-900', 'bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950');
            if (actual === expected) {
                correctCount++;
                chip.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-950');
            } else {
                chip.classList.add('bg-rose-100', 'border-rose-500', 'text-rose-950');
            }
        });
    });

    fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-amber-100', 'text-amber-900', 'bg-rose-100', 'text-rose-900');
    if (remainingInBank > 0) {
        fb.classList.add('bg-amber-100', 'text-amber-900');
        fb.textContent = `Aún quedan ${remainingInBank} tarjeta(s) sin clasificar en el banco superior.`;
        return;
    }
    if (correctCount === totalChips && totalChips > 0) {
        fb.classList.add('bg-emerald-100', 'text-emerald-900');
        fb.textContent = `¡Excelente trabajo! Clasificaste correctamente las ${totalChips} tarjetas (${correctCount}/${totalChips}).`;
    } else {
        fb.classList.add('bg-rose-100', 'text-rose-900');
        fb.textContent = `Obtuviste ${correctCount} de ${totalChips} aciertos. Revisa las tarjetas marcadas en rojo.`;
    }
}

function resetDnDBD() {
    const bank = document.getElementById('bd-dnd-bank');
    const chips = Array.from(document.querySelectorAll('#uma-full-bd .drag-item'));
    chips.forEach(chip => {
        chip.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        chip.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        if (bank) bank.appendChild(chip);
    });
    const fb = document.getElementById('bd-dnd-feedback');
    if (fb) fb.classList.add('hidden');
}

function gradeQuizBD() {
    let score = 0;

    const q1Sel = document.querySelector('input[name="bd_q1"]:checked');
    const q1Fb = document.getElementById('bd-q1-fb');
    if (q1Fb) {
        q1Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q1Sel && q1Sel.value === 'b') {
            score++;
            q1Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q1Fb.textContent = '¡Correcto! La Tercera Forma Normal (3FN) exige eliminar dependencias transitivas entre atributos que no forman parte de la llave primaria.';
        } else {
            q1Fb.classList.add('bg-rose-100', 'text-rose-900');
            q1Fb.textContent = 'Incorrecto. Se viola la Tercera Forma Normal (3FN) por dependencia transitiva (id_emp → id_depto → nombre_depto).';
        }
    }

    const q2Sel = document.querySelector('input[name="bd_q2"]:checked');
    const q2Fb = document.getElementById('bd-q2-fb');
    if (q2Fb) {
        q2Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q2Sel && q2Sel.value === 'F') {
            score++;
            q2Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q2Fb.textContent = '¡Correcto! Es Falso y muy peligroso: omitir la cláusula WHERE en un DELETE elimina TODOS los registros de la tabla.';
        } else {
            q2Fb.classList.add('bg-rose-100', 'text-rose-900');
            q2Fb.textContent = 'Incorrecto. Es Falso: sin la cláusula WHERE, la sentencia DELETE borra absolutamente todas las filas de la tabla.';
        }
    }

    const q3A = document.getElementById('bd_q3_a')?.value;
    const q3B = document.getElementById('bd_q3_b')?.value;
    const q3Fb = document.getElementById('bd-q3-fb');
    if (q3Fb) {
        q3Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q3A === 'join' && q3B === 'where') {
            score++;
            q3Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q3Fb.textContent = '¡Correcto! INNER JOIN combina tablas relacionadas mediante PK/FK y WHERE filtra las tuplas según condiciones lógicas.';
        } else {
            q3Fb.classList.add('bg-rose-100', 'text-rose-900');
            q3Fb.textContent = 'Revisa la sintaxis SQL: se utiliza INNER JOIN para unir tablas relacionadas y WHERE para filtrar registros.';
        }
    }

    const scoreBox = document.getElementById('bd-score-box');
    if (scoreBox) {
        scoreBox.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-950', 'bg-purple-50', 'border-purple-300', 'text-purple-950');
        const pct = Math.round((score / 3) * 100);
        scoreBox.classList.add(score === 3 ? 'bg-emerald-50' : 'bg-purple-50', score === 3 ? 'border-emerald-300' : 'border-purple-300', score === 3 ? 'text-emerald-950' : 'text-purple-950');
        scoreBox.textContent = `Puntaje final: ${score}/3 (${pct}%) — ${score === 3 ? 'Dominio sobresaliente de la cápsula.' : 'Revisa la retroalimentación de cada pregunta para reforzar los conceptos.'}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('sql-result-table')) {
        runSQLSim('all', null);
    }
});