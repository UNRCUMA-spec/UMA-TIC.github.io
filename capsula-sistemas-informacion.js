const capsulaSI = {
    id: 202,
    area: "Datos, sistemas de información e inteligencia artificial",
    titulo: "Sistemas de Información: Enfoque Sociotécnico, Flujo y Niveles",
    duracion: "10 min",
    nivel: "Intermedio",
    formato: "Infografía",
    resumenCorto: "Comprende la dimensión sociotécnica de los Sistemas de Información, rastrea la transformación de datos operativos en inteligencia estratégica a través de los niveles TPS, MIS, DSS y EIS, y evalúa la integración de sistemas ERP en organizaciones reales.",
    tags: [
        "Sistemas de Información",
        "Sociotécnico",
        "TPS",
        "MIS",
        "DSS",
        "EIS",
        "ERP",
        "Procesos",
        "Datos"
    ],
    explicacion: "Un Sistema de Información (SI) es un sistema sociotécnico que integra personas, procesos, datos, hardware y software para recolectar, procesar, almacenar y distribuir información. A diferencia del dato aislado, la información aporta contexto y reduce la incertidumbre para la operación diaria, el control administrativo y la toma de decisiones estratégicas.",
    recursoHtml: `
        <div id="uma-full-si" class="space-y-6 text-xs sm:text-sm text-slate-800">
            <style>
                #uma-full-si .drag-item {
                    cursor: grab;
                    user-select: none;
                    touch-action: manipulation;
                    transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
                }
                #uma-full-si .drag-item:active { cursor: grabbing; }
                #uma-full-si .drag-item.selected-chip {
                    transform: scale(1.02);
                    box-shadow: 0 0 0 3px #7c2ae8;
                    border-color: #7c2ae8 !important;
                    background-color: #f6f0ff !important;
                }
                #uma-full-si .drop-zone {
                    min-height: 96px;
                    transition: background-color 0.2s ease, border-color 0.2s ease;
                }
                #uma-full-si .drop-zone.drag-over {
                    background-color: #efe7ff !important;
                    border-color: #7c2ae8 !important;
                    border-style: solid !important;
                }
            </style>

            <!-- 1. Marco Teórico Amplio -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-5">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    1. Marco Teórico: Enfoque Sociotécnico y Cadena de Valor de la Información
                </h4>

                <div class="space-y-3 leading-relaxed text-slate-700">
                    <p>
                        De acuerdo con Laudon y Laudon (2020), un <strong>Sistema de Información (SI)</strong> no debe confundirse únicamente con una computadora o un programa informático. Desde una perspectiva <strong>sociotécnica</strong>, un SI es un conjunto interrelacionado de componentes que recolectan, procesan, almacenan y distribuyen información para apoyar la toma de decisiones, la coordinación y el control en una organización.
                    </p>
                    <p>
                        La diferencia esencial entre <strong>Dato</strong> e <strong>Información</strong> radica en el contexto y el procesamiento: un dato es un hecho bruto aislado (ej. <code>"SKU-402, $150, 14:22"</code>), mientras que la información es el dato organizado y contextualizado que reduce la incertidumbre para actuar (ej. <em>"Las ventas del producto SKU-402 cayeron un 18% en la sucursal norte durante el turno vespertino"</em>).
                    </p>
                </div>

                <div>
                    <h5 class="font-bold text-slate-900 mb-2.5">1.1 Ciclo Operativo de Procesamiento de Información</h5>
                    <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                        <div class="bg-purple-50/50 border border-purple-100 p-3.5 rounded-xl">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-900 text-white text-xs font-bold mb-1.5">1</span>
                            <h6 class="font-bold text-slate-900 mb-1">Entrada (Input)</h6>
                            <p class="text-xs text-slate-600">Captura de eventos internos o externos mediante lectores ópticos, formularios web o sensores.</p>
                        </div>
                        <div class="bg-purple-50/50 border border-purple-100 p-3.5 rounded-xl">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-900 text-white text-xs font-bold mb-1.5">2</span>
                            <h6 class="font-bold text-slate-900 mb-1">Procesamiento</h6>
                            <p class="text-xs text-slate-600">Clasificación, ordenamiento, validación lógica y cálculos aritméticos sobre los datos crudos.</p>
                        </div>
                        <div class="bg-purple-50/50 border border-purple-100 p-3.5 rounded-xl">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-900 text-white text-xs font-bold mb-1.5">3</span>
                            <h6 class="font-bold text-slate-900 mb-1">Salida (Output)</h6>
                            <p class="text-xs text-slate-600">Transferencia de información procesada hacia las personas o sistemas que la requieren (facturas, KPIs).</p>
                        </div>
                        <div class="bg-purple-100/60 border border-purple-200 p-3.5 rounded-xl">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-700 text-white text-xs font-bold mb-1.5">4</span>
                            <h6 class="font-bold text-purple-950 mb-1">Retroalimentación</h6>
                            <p class="text-xs text-slate-700">Salida que regresa al personal adecuado para evaluar y corregir la etapa de entrada o los procesos.</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h5 class="font-bold text-slate-900 mb-2.5">1.2 Taxonomía Jerárquica de los Sistemas Empresariales</h5>
                    <div class="overflow-x-auto rounded-xl border border-purple-100">
                        <table class="w-full text-xs sm:text-sm text-left border-collapse">
                            <thead>
                                <tr class="bg-purple-900 text-white">
                                    <th class="p-3 font-semibold">Sistema</th>
                                    <th class="p-3 font-semibold">Nivel Organizacional</th>
                                    <th class="p-3 font-semibold">Tipo de Decisiones</th>
                                    <th class="p-3 font-semibold">Entradas → Salidas</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-purple-100">
                                <tr class="bg-white">
                                    <td class="p-3 font-bold text-purple-900">TPS (Transaction Processing)</td>
                                    <td class="p-3">Operativo (cajeros, almacén, nómina)</td>
                                    <td class="p-3">Estructuradas y rutinarias</td>
                                    <td class="p-3">Transacciones diarias → Registros detallados y recibos</td>
                                </tr>
                                <tr class="bg-purple-50/40">
                                    <td class="p-3 font-bold text-purple-900">MIS (Management Information)</td>
                                    <td class="p-3">Administrativo / Gerencia media</td>
                                    <td class="p-3">Estructuradas y semiestructuradas</td>
                                    <td class="p-3">Datos resumidos del TPS → Reportes periódicos de control</td>
                                </tr>
                                <tr class="bg-white">
                                    <td class="p-3 font-bold text-purple-900">DSS (Decision Support)</td>
                                    <td class="p-3">Táctico / Analistas especializados</td>
                                    <td class="p-3">Semiestructuradas ("¿Qué pasaría si...?")</td>
                                    <td class="p-3">Datos internos/externos + modelos → Simulaciones y escenarios</td>
                                </tr>
                                <tr class="bg-purple-50/40">
                                    <td class="p-3 font-bold text-purple-900">EIS (Executive Information)</td>
                                    <td class="p-3">Estratégico / Alta dirección (CEO)</td>
                                    <td class="p-3">No estructuradas a largo plazo</td>
                                    <td class="p-3">Datos agregados y entorno → Tableros KPI y tendencias</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5 border-l-4 border-purple-500">
                    <div class="flex flex-wrap items-center gap-2 mb-1.5">
                        <span class="bg-purple-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded">CASO DE ESTUDIO REAL</span>
                        <h5 class="font-bold text-white text-sm sm:text-base">Implementación de ERP y POS en una Cadena Regional de Farmacias</h5>
                    </div>
                    <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
                        Una cadena de 18 farmacias operaba con hojas de cálculo aisladas por sucursal ("silos de información"), provocando desabasto de medicamentos críticos y caducidades no detectadas. Al integrar un sistema <strong>ERP (Enterprise Resource Planning)</strong> conectado a los puntos de venta (TPS), cada venta descuenta el inventario central en tiempo real, dispara órdenes de compra automáticas al alcanzar el punto de reorden y alimenta un tablero gerencial (MIS/EIS) que redujo las mermas por caducidad en un <strong>34%</strong> en seis meses.
                    </p>
                </div>
            </div>

            <!-- 2. Laboratorio Interactivo -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-6">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    2. Laboratorio Interactivo de Sistemas de Información
                </h4>

                <div>
                    <h5 class="font-bold text-slate-900 mb-1.5">2.1 Simulador de Flujo Ascendente: De una Venta al Tablero Directivo</h5>
                    <p class="text-xs text-slate-600 mb-3">
                        Avanza por cada etapa del flujo organizacional para observar cómo el mismo dato se transforma al subir de nivel:
                    </p>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                        <button type="button" onclick="setSIFlowStep(0, this)" class="si-flow-btn p-2.5 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer">Paso 1: Captura TPS</button>
                        <button type="button" onclick="setSIFlowStep(1, this)" class="si-flow-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Paso 2: Consolidación MIS</button>
                        <button type="button" onclick="setSIFlowStep(2, this)" class="si-flow-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Paso 3: Simulación DSS</button>
                        <button type="button" onclick="setSIFlowStep(3, this)" class="si-flow-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Paso 4: Decisión EIS</button>
                    </div>

                    <div id="si-flow-display" class="bg-slate-900 text-white rounded-xl p-4 sm:p-5">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span class="bg-purple-700/50 text-purple-100 border border-purple-400/30 text-xs font-bold px-2.5 py-0.5 rounded">NIVEL OPERATIVO • TPS</span>
                            <span class="text-xs font-mono text-purple-200">Latencia: Tiempo real (ms)</span>
                        </div>
                        <h6 class="text-sm sm:text-base font-bold mb-1.5">Registro Transaccional en Punto de Venta (POS)</h6>
                        <p class="text-xs sm:text-sm text-purple-100/90 mb-3">
                            El cajero escanea el código de barras. El TPS valida el pago con tarjeta, emite la factura electrónica y descuenta exactamente 1 unidad del inventario físico de la Sucursal Centro.
                        </p>
                        <div class="bg-black/35 p-3 rounded-lg font-mono text-xs text-purple-200 overflow-x-auto">
                            LOG TPS: { tx_id: "V-98412", sucursal: "CENTRO", sku: "LAP-15", cantidad: 1, total: 14500.00 }
                        </div>
                    </div>
                </div>

                <div>
                    <h5 class="font-bold text-slate-900 mb-1.5">2.2 Inspector de Componentes de un Sistema de Información</h5>
                    <p class="text-xs text-slate-600 mb-3">Selecciona cada pilar para analizar su rol dentro de una arquitectura empresarial:</p>
                    <div class="flex flex-wrap gap-2 mb-3">
                        <button type="button" onclick="inspectSIComponent('hardware', this)" class="si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer">Hardware</button>
                        <button type="button" onclick="inspectSIComponent('software', this)" class="si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Software</button>
                        <button type="button" onclick="inspectSIComponent('datos', this)" class="si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Datos</button>
                        <button type="button" onclick="inspectSIComponent('personas', this)" class="si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Personas</button>
                        <button type="button" onclick="inspectSIComponent('procesos', this)" class="si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">Procesos</button>
                    </div>
                    <div id="si-comp-panel" class="bg-purple-50/40 border border-purple-100 rounded-xl p-4">
                        <h6 class="font-bold text-purple-900 text-sm sm:text-base mb-1">Hardware (Infraestructura Física y de Red)</h6>
                        <p class="text-xs sm:text-sm text-slate-700 mb-2">Equipamiento físico utilizado para entrada, procesamiento, almacenamiento y telecomunicaciones: servidores en la nube, terminales punto de venta, lectores RFID, routers y dispositivos móviles.</p>
                        <p class="text-xs text-purple-900 font-semibold">Ejemplo en clínica médica: Servidores redundantes locales, tabletas médicas y escáneres de brazaletes de pacientes.</p>
                    </div>
                </div>
            </div>

            <!-- 3. Ejercicio Drag & Drop -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-2.5">
                    <h4 class="text-lg sm:text-xl font-bold text-purple-900">3. Ejercicio Interactivo: Pirámide de Sistemas Empresariales</h4>
                    <span class="text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200 px-3 py-1 rounded-full">Arrastrar y Soltar / Clic</span>
                </div>
                <p class="text-xs text-slate-600">
                    Arrastra cada actividad o herramienta al nivel jerárquico correcto de la pirámide organizacional:
                </p>

                <div id="si-dnd-bank" class="flex flex-wrap gap-2 p-3.5 bg-purple-50/50 rounded-xl border border-purple-100 min-h-[68px]"
                     ondragover="allowDropSI(event)" ondragleave="dragLeaveSI(event)" ondrop="dropItemSI(event, 'si-dnd-bank')" onclick="tapZoneToReturnSI(event, 'si-dnd-bank')">
                    <div id="si-chip-1" draggable="true" ondragstart="dragStartSI(event)" onclick="selectChipForTapSI(event, this)" data-target="tps"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Cobro en caja registradora y emisión de ticket fiscal
                    </div>
                    <div id="si-chip-2" draggable="true" ondragstart="dragStartSI(event)" onclick="selectChipForTapSI(event, this)" data-target="mis"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Reporte mensual comparativo de gastos por departamento
                    </div>
                    <div id="si-chip-3" draggable="true" ondragstart="dragStartSI(event)" onclick="selectChipForTapSI(event, this)" data-target="dss"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Simulador de impacto en costos si sube 12% el flete marítimo
                    </div>
                    <div id="si-chip-4" draggable="true" ondragstart="dragStartSI(event)" onclick="selectChipForTapSI(event, this)" data-target="eis"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Tablero directivo con cuota de mercado global a 5 años
                    </div>
                    <div id="si-chip-5" draggable="true" ondragstart="dragStartSI(event)" onclick="selectChipForTapSI(event, this)" data-target="tps"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Registro biométrico de entradas y salidas del personal
                    </div>
                    <div id="si-chip-6" draggable="true" ondragstart="dragStartSI(event)" onclick="selectChipForTapSI(event, this)" data-target="dss"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Modelo de optimización de rutas logísticas ante cierres viales
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">1. Nivel Operativo (TPS)</h5>
                        <div id="si-zone-tps" data-accept="tps" ondragover="allowDropSI(event)" ondragleave="dragLeaveSI(event)" ondrop="dropItemSI(event, 'si-zone-tps')" onclick="tapDropZoneSI(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">2. Nivel Administrativo (MIS)</h5>
                        <div id="si-zone-mis" data-accept="mis" ondragover="allowDropSI(event)" ondragleave="dragLeaveSI(event)" ondrop="dropItemSI(event, 'si-zone-mis')" onclick="tapDropZoneSI(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">3. Nivel Táctico (DSS)</h5>
                        <div id="si-zone-dss" data-accept="dss" ondragover="allowDropSI(event)" ondragleave="dragLeaveSI(event)" ondrop="dropItemSI(event, 'si-zone-dss')" onclick="tapDropZoneSI(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs mb-2 text-center">4. Nivel Estratégico (EIS)</h5>
                        <div id="si-zone-eis" data-accept="eis" ondragover="allowDropSI(event)" ondragleave="dragLeaveSI(event)" ondrop="dropItemSI(event, 'si-zone-eis')" onclick="tapDropZoneSI(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                </div>

                <div class="flex flex-wrap gap-2.5 pt-1">
                    <button type="button" onclick="verifyDnD('si')" class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer">Verificar respuestas</button>
                    <button type="button" onclick="resetDnD('si')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer">Reiniciar ejercicio</button>
                </div>
                <div id="si-dnd-feedback" class="hidden p-3 rounded-xl text-xs font-semibold"></div>
            </div>

            <!-- 4. Evaluación Formativa -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-5">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    4. Evaluación Formativa Integrada
                </h4>

                <div class="pb-4 border-b border-purple-100">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 1 • Opción Múltiple (Caso Empresarial)</span>
                    <p class="font-semibold text-slate-900 mb-2.5">
                        Una universidad adquiere el software más costoso de gestión académica, pero no capacita a los docentes ni actualiza los reglamentos administrativos, provocando resistencia y errores de captura. Según el enfoque sociotécnico, ¿qué falló?
                    </p>
                    <div class="space-y-1.5">
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="si_q1" value="a" class="mt-0.5 accent-purple-700">
                            <span>Únicamente la capacidad de memoria RAM de los servidores centrales.</span>
                        </label>
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="si_q1" value="b" class="mt-0.5 accent-purple-700">
                            <span>La alineación entre la dimensión tecnológica (software) y la dimensión social/organizacional (personas y procesos).</span>
                        </label>
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="si_q1" value="c" class="mt-0.5 accent-purple-700">
                            <span>La falta de un algoritmo de aprendizaje por refuerzo en la red local.</span>
                        </label>
                    </div>
                    <div id="si-q1-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <div class="pb-4 border-b border-purple-100">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 2 • Verdadero o Falso</span>
                    <p class="font-semibold text-slate-900 mb-2.5">
                        "Un Sistema de Información Gerencial (MIS) obtiene la mayor parte de sus datos de entrada a partir de los registros detallados generados por los Sistemas de Procesamiento de Transacciones (TPS)."
                    </p>
                    <div class="flex gap-3">
                        <label class="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs font-semibold">
                            <input type="radio" name="si_q2" value="V" class="accent-purple-700"> Verdadero
                        </label>
                        <label class="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs font-semibold">
                            <input type="radio" name="si_q2" value="F" class="accent-purple-700"> Falso
                        </label>
                    </div>
                    <div id="si-q2-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 3 • Completar Párrafo Técnico</span>
                    <div class="bg-purple-50/40 p-3.5 rounded-xl border border-purple-100 text-xs leading-loose text-slate-800">
                        Cuando una empresa integra sus áreas de finanzas, compras, inventario y recursos humanos en una única base de datos centralizada, implementa un sistema
                        <select id="si_q3_a" class="mx-1 px-2 py-1 rounded-lg border border-purple-300 bg-white font-semibold text-purple-900">
                            <option value="">-- seleccionar --</option>
                            <option value="erp">ERP (Enterprise Resource Planning)</option>
                            <option value="bios">BIOS</option>
                            <option value="ide">IDE de compilación</option>
                        </select>,
                        eliminando los llamados
                        <select id="si_q3_b" class="mx-1 px-2 py-1 rounded-lg border border-purple-300 bg-white font-semibold text-purple-900">
                            <option value="">-- seleccionar --</option>
                            <option value="silos">silos de información</option>
                            <option value="pixeles">píxeles muertos</option>
                            <option value="puertos">puertos USB</option>
                        </select>
                        entre departamentos.
                    </div>
                    <div id="si-q3-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <button type="button" onclick="gradeQuiz('si')" class="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer">
                    Calcular puntaje de la cápsula
                </button>
                <div id="si-score-box" class="hidden p-3.5 rounded-xl border font-bold text-xs sm:text-sm"></div>
            </div>

            <!-- 5. Referencias APA 7.ª Edición -->
            <div class="bg-slate-900 text-purple-100 rounded-2xl p-5 border border-purple-900/40">
                <h5 class="text-sm font-bold text-white mb-2">Referencias Bibliográficas (APA 7.ª edición)</h5>
                <ul class="space-y-1.5 text-xs text-purple-100/90 leading-relaxed pl-5 -indent-5">
                    <li>Laudon, K. C., &amp; Laudon, J. P. (2020). <em>Management information systems: Managing the digital firm</em> (16.ª ed.). Pearson.</li>
                    <li>O'Brien, J. A., &amp; Marakas, G. M. (2011). <em>Management information systems</em> (10.ª ed.). McGraw-Hill/Irwin.</li>
                    <li>Stair, R., &amp; Reynolds, G. (2020). <em>Principles of information systems</em> (14.ª ed.). Cengage Learning.</li>
                    <li>Turban, E., Pollard, C., &amp; Wood, G. (2018). <em>Information technology for management: On-demand strategies for performance, growth and sustainability</em> (11.ª ed.). Wiley.</li>
                </ul>
            </div>
        </div>
    `,
    ejercicioPregunta: "En el caso de la universidad con software costoso pero sin capacitación ni actualización de reglamentos, ¿qué falló según el enfoque sociotécnico?",
    opciones: [
        "La alineación entre tecnología (software) y la dimensión social/organizacional (personas y procesos).",
        "Únicamente la capacidad de memoria RAM del servidor central.",
        "La ausencia de un algoritmo de aprendizaje por refuerzo.",
        "El uso de llaves primarias en la base de datos."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Exacto! Un Sistema de Información es sociotécnico: requiere alinear tecnología, personas capacitadas y procesos organizacionales.",
    retroalimentacionIncorrecta: "El fallo proviene de no alinear la tecnología con las personas y los procesos de la organización."
};

const siFlowSteps = [
    {
        badge: "NIVEL OPERATIVO • TPS",
        latency: "Latencia: Tiempo real (ms)",
        title: "Registro Transaccional en Punto de Venta (POS)",
        desc: "El cajero escanea el código de barras. El TPS valida el pago con tarjeta, emite la factura electrónica y descuenta exactamente 1 unidad del inventario físico de la Sucursal Centro.",
        log: 'LOG TPS: { tx_id: "V-98412", sucursal: "CENTRO", sku: "LAP-15", cantidad: 1, total: 14500.00 }'
    },
    {
        badge: "NIVEL ADMINISTRATIVO • MIS",
        latency: "Frecuencia: Corte diario / semanal",
        title: "Consolidación en Reporte Gerencial de Ventas",
        desc: "Al cierre de semana, el MIS agrupa las miles de transacciones individuales del TPS y detecta que la categoría de cómputo superó en +22% la meta mensual de la región.",
        log: 'REPORTE MIS: { periodo: "SEM-34", categoria: "COMPUTO", unidades: 45, variacion_meta: "+22.4%" }'
    },
    {
        badge: "NIVEL TÁCTICO • DSS",
        latency: "Modo: Análisis interactivo 'What-If'",
        title: "Simulación de Reabastecimiento y Márgenes",
        desc: "El gerente de compras usa el DSS cruzando ventas internas con tipos de cambio externos para simular si conviene importar 200 unidades vía aérea (más rápida) o marítima.",
        log: 'SIMULACIÓN DSS: { escenario_A: "Aéreo -> Margen 18%, Stock en 3 días", escenario_B: "Marítimo -> Margen 26%, Stock en 18 días" }'
    },
    {
        badge: "NIVEL ESTRATÉGICO • EIS",
        latency: "Horizonte: Trimestral / Anual",
        title: "Tablero Ejecutivo (KPIs) para la Dirección General",
        desc: "La dirección visualiza en un semáforo ejecutivo la rentabilidad neta por línea de negocio y decide abrir una nueva tienda especializada en tecnología educativa el próximo año.",
        log: 'KPI EIS: { roi_anual: "19.8%", participacion_mercado: "24.1%", decision: "EXPANSIÓN_SUCURSAL_NORTE" }'
    }
];

function setSIFlowStep(idx, btn) {
    document.querySelectorAll('.si-flow-btn').forEach(b => {
        b.className = 'si-flow-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer';
    });
    if (btn) btn.className = 'si-flow-btn p-2.5 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer';

    const s = siFlowSteps[idx];
    const display = document.getElementById('si-flow-display');
    if (!s || !display) return;
    display.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span class="bg-purple-700/50 text-purple-100 border border-purple-400/30 text-xs font-bold px-2.5 py-0.5 rounded">${s.badge}</span>
            <span class="text-xs font-mono text-purple-200">${s.latency}</span>
        </div>
        <h6 class="text-sm sm:text-base font-bold mb-1.5">${s.title}</h6>
        <p class="text-xs sm:text-sm text-purple-100/90 mb-3">${s.desc}</p>
        <div class="bg-black/35 p-3 rounded-lg font-mono text-xs text-purple-200 overflow-x-auto">${s.log}</div>
    `;
}

const siComponentsData = {
    hardware: {
        title: "Hardware (Infraestructura Física y de Red)",
        desc: "Equipamiento físico utilizado para entrada, procesamiento, almacenamiento y telecomunicaciones: servidores en la nube, terminales punto de venta, lectores RFID, routers y dispositivos móviles.",
        example: "Ejemplo en clínica médica: Servidores redundantes locales, tabletas médicas y escáneres de brazaletes de pacientes."
    },
    software: {
        title: "Software (Sistemas Operativos y Aplicaciones)",
        desc: "Conjunto de programas e instrucciones que gobiernan el hardware y ejecutan la lógica de negocio: sistemas ERP, CRM, gestores de bases de datos y aplicaciones móviles.",
        example: "Ejemplo en clínica médica: Software de Expediente Clínico Electrónico (ECE) y módulo de farmacia hospitalaria."
    },
    datos: {
        title: "Datos (Materia Prima de la Información)",
        desc: "Hechos registrados que representan eventos y entidades de la organización. Deben ser precisos, íntegros, oportunos y accesibles bajo políticas de seguridad.",
        example: "Ejemplo en clínica médica: Historial de signos vitales, alergias, resultados de laboratorio y códigos de diagnóstico CIE-10."
    },
    personas: {
        title: "Personas (Factor Humano y Usuarios)",
        desc: "Incluye tanto a los especialistas que diseñan y mantienen el sistema (analistas, administradores de BD) como a los usuarios finales que operan y toman decisiones con él.",
        example: "Ejemplo en clínica médica: Médicos, enfermeras, personal de admisión y el ingeniero de soporte TI."
    },
    procesos: {
        title: "Procesos (Reglas y Procedimientos de Negocio)",
        desc: "Secuencia estructurada de actividades y políticas que definen cómo se capturan, validan y utilizan los datos para lograr objetivos organizacionales.",
        example: "Ejemplo en clínica médica: Protocolo de triage de urgencias y flujo de autorización de recetas controladas."
    }
};

function inspectSIComponent(key, btn) {
    document.querySelectorAll('.si-comp-btn').forEach(b => {
        b.className = 'si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer';
    });
    if (btn) btn.className = 'si-comp-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer';

    const c = siComponentsData[key];
    const panel = document.getElementById('si-comp-panel');
    if (!c || !panel) return;
    panel.innerHTML = `
        <h6 class="font-bold text-purple-900 text-sm sm:text-base mb-1">${c.title}</h6>
        <p class="text-xs sm:text-sm text-slate-700 mb-2">${c.desc}</p>
        <p class="text-xs text-purple-900 font-semibold">${c.example}</p>
    `;
}

let selectedTapChipSI = null;

function dragStartSI(ev) {
    ev.dataTransfer.setData('text/plain', ev.target.id);
    if (selectedTapChipSI) {
        selectedTapChipSI.classList.remove('selected-chip');
        selectedTapChipSI = null;
    }
}

function allowDropSI(ev) {
    ev.preventDefault();
    const target = ev.currentTarget;
    if (target.classList.contains('drop-zone') || target.id.endsWith('-dnd-bank')) {
        target.classList.add('drag-over');
    }
}

function dragLeaveSI(ev) {
    ev.currentTarget.classList.remove('drag-over');
}

function dropItemSI(ev, zoneId) {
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

function selectChipForTapSI(ev, chip) {
    ev.stopPropagation();
    if (selectedTapChipSI === chip) {
        chip.classList.remove('selected-chip');
        selectedTapChipSI = null;
        return;
    }
    if (selectedTapChipSI) selectedTapChipSI.classList.remove('selected-chip');
    selectedTapChipSI = chip;
    chip.classList.add('selected-chip');
}

function tapDropZoneSI(zone) {
    if (selectedTapChipSI) {
        selectedTapChipSI.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        selectedTapChipSI.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        zone.appendChild(selectedTapChipSI);
        selectedTapChipSI = null;
    }
}

function tapZoneToReturnSI(ev, bankId) {
    if (selectedTapChipSI && ev.target.id === bankId) {
        const bank = document.getElementById(bankId);
        selectedTapChipSI.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        selectedTapChipSI.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        bank.appendChild(selectedTapChipSI);
        selectedTapChipSI = null;
    }
}

function verifyDnDSI() {
    const bank = document.getElementById('si-dnd-bank');
    const zones = document.querySelectorAll('#uma-full-si .drop-zone');
    const fb = document.getElementById('si-dnd-feedback');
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

function resetDnDSI() {
    const bank = document.getElementById('si-dnd-bank');
    const chips = Array.from(document.querySelectorAll('#uma-full-si .drag-item')).sort((a, b) => a.id.localeCompare(b.id));
    chips.forEach(chip => {
        chip.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        chip.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        if (bank) bank.appendChild(chip);
    });
    const fb = document.getElementById('si-dnd-feedback');
    if (fb) fb.classList.add('hidden');
}

function gradeQuizSI() {
    let score = 0;

    const q1Sel = document.querySelector('input[name="si_q1"]:checked');
    const q1Fb = document.getElementById('si-q1-fb');
    if (q1Fb) {
        q1Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q1Sel && q1Sel.value === 'b') {
            score++;
            q1Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q1Fb.textContent = '¡Exacto! Un Sistema de Información es sociotécnico: requiere alinear tecnología, personas capacitadas y procesos organizacionales.';
        } else {
            q1Fb.classList.add('bg-rose-100', 'text-rose-900');
            q1Fb.textContent = 'Incorrecto. El fallo corresponde a la falta de alineación sociotécnica entre software, personas y procesos administrativos.';
        }
    }

    const q2Sel = document.querySelector('input[name="si_q2"]:checked');
    const q2Fb = document.getElementById('si-q2-fb');
    if (q2Fb) {
        q2Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q2Sel && q2Sel.value === 'V') {
            score++;
            q2Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q2Fb.textContent = '¡Correcto! Es Verdadero: el TPS captura la operación diaria y alimenta con datos resumidos al MIS para el control gerencial.';
        } else {
            q2Fb.classList.add('bg-rose-100', 'text-rose-900');
            q2Fb.textContent = 'Incorrecto. Es Verdadero: los reportes periódicos del MIS se construyen consolidando las transacciones registradas en el TPS.';
        }
    }

    const q3A = document.getElementById('si_q3_a')?.value;
    const q3B = document.getElementById('si_q3_b')?.value;
    const q3Fb = document.getElementById('si-q3-fb');
    if (q3Fb) {
        q3Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q3A === 'erp' && q3B === 'silos') {
            score++;
            q3Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q3Fb.textContent = '¡Correcto! Un sistema ERP unifica los procesos departamentales en una base de datos central, eliminando los silos de información.';
        } else {
            q3Fb.classList.add('bg-rose-100', 'text-rose-900');
            q3Fb.textContent = 'Revisa los conceptos: la solución empresarial integrada es un ERP y elimina los llamados silos de información.';
        }
    }

    const scoreBox = document.getElementById('si-score-box');
    if (scoreBox) {
        scoreBox.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-950', 'bg-purple-50', 'border-purple-300', 'text-purple-950');
        const pct = Math.round((score / 3) * 100);
        scoreBox.classList.add(score === 3 ? 'bg-emerald-50' : 'bg-purple-50', score === 3 ? 'border-emerald-300' : 'border-purple-300', score === 3 ? 'text-emerald-950' : 'text-purple-950');
        scoreBox.textContent = `Puntaje final: ${score}/3 (${pct}%) — ${score === 3 ? 'Dominio sobresaliente de la cápsula.' : 'Revisa la retroalimentación de cada pregunta para reforzar los conceptos.'}`;
    }
}
