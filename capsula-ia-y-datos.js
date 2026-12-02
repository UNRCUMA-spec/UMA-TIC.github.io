const capsulaIA = {
    id: 201,
    area: "Datos, sistemas de información e inteligencia artificial",
    titulo: "Inteligencia Artificial y Datos: Calidad, Aprendizaje y Ética",
    duracion: "10 min",
    nivel: "Intermedio",
    formato: "Quiz",
    resumenCorto: "Analiza el papel crítico de la calidad, estructura y balance de los datos en el entrenamiento de modelos de Inteligencia Artificial, diferenciando los paradigmas de aprendizaje y evaluando el impacto del sesgo algorítmico en escenarios reales.",
    tags: [
        "IA",
        "Inteligencia Artificial",
        "Machine Learning",
        "Datos",
        "Sesgo",
        "Supervisado",
        "No Supervisado",
        "Por Refuerzo",
        "Overfitting"
    ],
    explicacion: "En la ingeniería de software tradicional, los sistemas operan mediante reglas deterministas explícitas escritas por programadores. En contraste, el Aprendizaje Automático (Machine Learning) infiere patrones a partir de datos históricos y resultados esperados. Bajo el principio GIGO (Garbage In, Garbage Out), la calidad, limpieza, representatividad y balance del dataset determinan la precisión y equidad del modelo.",
    recursoHtml: `
        <div id="uma-full-ia" class="space-y-6 text-xs sm:text-sm text-slate-800">
            <style>
                #uma-full-ia .drag-item {
                    cursor: grab;
                    user-select: none;
                    touch-action: manipulation;
                    transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
                }
                #uma-full-ia .drag-item:active { cursor: grabbing; }
                #uma-full-ia .drag-item.selected-chip {
                    transform: scale(1.02);
                    box-shadow: 0 0 0 3px #7c2ae8;
                    border-color: #7c2ae8 !important;
                    background-color: #f6f0ff !important;
                }
                #uma-full-ia .drop-zone {
                    min-height: 96px;
                    transition: background-color 0.2s ease, border-color 0.2s ease;
                }
                #uma-full-ia .drop-zone.drag-over {
                    background-color: #efe7ff !important;
                    border-color: #7c2ae8 !important;
                    border-style: solid !important;
                }
            </style>

            <!-- 1. Marco Teórico Amplio -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-5">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    1. Marco Teórico: De los Datos Crudos a la Inteligencia Artificial
                </h4>

                <div class="space-y-3 leading-relaxed text-slate-700">
                    <p>
                        En la ingeniería de software tradicional, los sistemas operan mediante <strong>reglas deterministas explícitas</strong> escritas por programadores (estructuras condicionales e iterativas). En contraste, el <strong>Aprendizaje Automático (Machine Learning)</strong> —subcampo central de la Inteligencia Artificial— invierte este paradigma: se proporcionan grandes volúmenes de datos históricos y resultados esperados para que el algoritmo infiera matemáticamente las reglas o patrones subyacentes.
                    </p>
                    <p>
                        Por ello, los especialistas afirman que <em>"un modelo de IA es tan bueno como los datos con los que fue entrenado"</em> (principio <strong>GIGO: Garbage In, Garbage Out</strong>). Hasta el 80% del tiempo en un proyecto real de IA se invierte en recolectar, limpiar, transformar y validar los conjuntos de datos (<em>datasets</em>).
                    </p>
                </div>

                <div>
                    <h5 class="font-bold text-slate-900 mb-2.5">1.1 Taxonomía de Datos en Sistemas de IA</h5>
                    <div class="overflow-x-auto rounded-xl border border-purple-100">
                        <table class="w-full text-xs sm:text-sm text-left border-collapse">
                            <thead>
                                <tr class="bg-purple-900 text-white">
                                    <th class="p-3 font-semibold">Tipo de Dato</th>
                                    <th class="p-3 font-semibold">Estructura y Formato</th>
                                    <th class="p-3 font-semibold">Ejemplos Reales</th>
                                    <th class="p-3 font-semibold">Técnicas de IA Aplicadas</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-purple-100">
                                <tr class="bg-white">
                                    <td class="p-3 font-bold text-purple-900">Estructurados</td>
                                    <td class="p-3">Tabulares (filas y columnas con esquema rígido: CSV, SQL).</td>
                                    <td class="p-3">Historial crediticio, registros de sensores IoT, transacciones bancarias.</td>
                                    <td class="p-3">Regresión logística, Árboles de Decisión, Random Forest, XGBoost.</td>
                                </tr>
                                <tr class="bg-purple-50/40">
                                    <td class="p-3 font-bold text-purple-900">Semiestructurados</td>
                                    <td class="p-3">Etiquetas jerárquicas flexibles sin esquema fijo (JSON, XML, logs).</td>
                                    <td class="p-3">Eventos de navegación web, respuestas de APIs REST, metadatos.</td>
                                    <td class="p-3">Sistemas de recomendación, detección de anomalías en redes.</td>
                                </tr>
                                <tr class="bg-white">
                                    <td class="p-3 font-bold text-purple-900">No Estructurados</td>
                                    <td class="p-3">Sin modelo de datos predefinido (píxeles, ondas de audio, texto libre).</td>
                                    <td class="p-3">Resonancias magnéticas, grabaciones de voz, reseñas de clientes.</td>
                                    <td class="p-3">Deep Learning: Redes Convolucionales (CNN) y Transformers (LLMs).</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div>
                    <h5 class="font-bold text-slate-900 mb-2.5">1.2 Paradigmas de Aprendizaje Automático</h5>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                        <div class="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                            <span class="inline-block bg-purple-900 text-white text-[11px] font-bold px-2.5 py-0.5 rounded mb-1.5">Supervisado</span>
                            <h6 class="font-bold text-slate-900 mb-1">Aprendizaje con Etiquetas</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">
                                Cada ejemplo de entrenamiento incluye la respuesta correcta (etiqueta). Se divide en <strong>Clasificación</strong> (predecir categorías, ej. spam / no spam) y <strong>Regresión</strong> (predecir valores numéricos continuos, ej. precio de vivienda).
                            </p>
                        </div>
                        <div class="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                            <span class="inline-block bg-purple-700 text-white text-[11px] font-bold px-2.5 py-0.5 rounded mb-1.5">No Supervisado</span>
                            <h6 class="font-bold text-slate-900 mb-1">Descubrimiento de Patrones</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">
                                Los datos <strong>no tienen etiquetas</strong>. El algoritmo agrupa elementos por similitud (<em>Clustering</em> como K-Means) o reduce dimensiones para segmentar clientes o detectar comportamientos atípicos.
                            </p>
                        </div>
                        <div class="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                            <span class="inline-block bg-indigo-950 text-white text-[11px] font-bold px-2.5 py-0.5 rounded mb-1.5">Por Refuerzo</span>
                            <h6 class="font-bold text-slate-900 mb-1">Prueba, Error y Recompensa</h6>
                            <p class="text-xs text-slate-600 leading-relaxed">
                                Un <strong>agente</strong> interactúa con un entorno dinámico, ejecuta acciones y recibe recompensas o penalizaciones numéricas, maximizando el beneficio acumulado (ej. robótica autónoma, ajedrez).
                            </p>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5 border-l-4 border-purple-500">
                    <div class="flex flex-wrap items-center gap-2 mb-1.5">
                        <span class="bg-purple-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded">CASO DE ESTUDIO REAL</span>
                        <h5 class="font-bold text-white text-sm sm:text-base">Detección de Fraude Bancario en Tiempo Real</h5>
                    </div>
                    <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed mb-2">
                        Una institución financiera procesa 12,000 transacciones por minuto. Solo el <strong>0.15%</strong> de ellas son fraudulentas (un dataset altamente desbalanceado). Para evitar bloquear tarjetas legítimas (falsos positivos) o permitir robos (falsos negativos), el sistema combina:
                    </p>
                    <ul class="text-xs text-purple-100/90 space-y-1 list-disc pl-5">
                        <li><strong class="text-purple-200">Ingeniería de características:</strong> Calcula en milisegundos la distancia geográfica respecto a la compra anterior y el monto promedio del usuario.</li>
                        <li><strong class="text-purple-200">Ensamble híbrido:</strong> Un modelo no supervisado detecta anomalías nuevas y un modelo supervisado clasifica el riesgo en menos de 40 ms.</li>
                    </ul>
                </div>
            </div>

            <!-- 2. Laboratorio Interactivo -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-6">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    2. Laboratorio Interactivo de IA y Datos
                </h4>

                <div>
                    <h5 class="font-bold text-slate-900 mb-1.5">2.1 Explorador del Ciclo de Vida de Datos en IA</h5>
                    <p class="text-xs text-slate-600 mb-3">Haz clic en cada fase del pipeline de Machine Learning para inspeccionar sus tareas técnicas, herramientas y riesgos:</p>

                    <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-3">
                        <button type="button" onclick="selectIALifecycle(0, this)" class="ia-life-btn p-2.5 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer">1. Recolección</button>
                        <button type="button" onclick="selectIALifecycle(1, this)" class="ia-life-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">2. Limpieza (ETL)</button>
                        <button type="button" onclick="selectIALifecycle(2, this)" class="ia-life-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">3. Entrenamiento</button>
                        <button type="button" onclick="selectIALifecycle(3, this)" class="ia-life-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">4. Validación</button>
                        <button type="button" onclick="selectIALifecycle(4, this)" class="ia-life-btn col-span-2 sm:col-span-1 p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer">5. Despliegue</button>
                    </div>

                    <div id="ia-lifecycle-box" class="bg-purple-50/40 border border-purple-100 rounded-xl p-4">
                        <div class="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                            <h6 class="font-bold text-purple-900 text-sm sm:text-base">Fase 1: Recolección e Ingesta de Datos</h6>
                            <span class="text-xs font-mono bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded font-semibold">Entrada del Pipeline</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-700 mb-3">Consiste en identificar fuentes internas (bases de datos SQL, ERP, CRM) y externas (APIs públicas, sensores IoT) asegurando permisos legales y privacidad (anonimización).</p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                            <div class="bg-white p-3 rounded-lg border border-purple-100">
                                <strong class="text-slate-900 block mb-0.5">Herramientas habituales:</strong>
                                <span class="text-slate-600">SQL, Python (Requests/Scrapy), Apache Kafka, AWS S3.</span>
                            </div>
                            <div class="bg-white p-3 rounded-lg border border-purple-100">
                                <strong class="text-rose-700 block mb-0.5">Riesgo principal:</strong>
                                <span class="text-slate-600">Muestreo sesgado o violación de normativas de protección de datos.</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-6">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h5 class="font-bold text-purple-200 text-sm sm:text-base">2.2 Simulador Interactivo: Impacto del Sesgo en el Dataset</h5>
                        <span class="text-xs bg-purple-700/50 text-purple-100 border border-purple-400/30 px-2.5 py-0.5 rounded-full font-semibold">Experimentación en vivo</span>
                    </div>
                    <p class="text-xs text-purple-100/85 mb-4">
                        Ajusta la proporción de datos históricos de entrenamiento entre el <strong>Grupo A (históricamente sobrerrepresentado)</strong> y el <strong>Grupo B (subrepresentado)</strong> para un modelo de selección de talento:
                    </p>

                    <div class="bg-slate-800 p-3.5 rounded-xl border border-purple-400/20 mb-4">
                        <div class="flex justify-between text-xs font-semibold mb-2">
                            <span class="text-purple-200">Grupo A: <strong id="bias-val-a">85%</strong> del dataset</span>
                            <span class="text-amber-300">Grupo B: <strong id="bias-val-b">15%</strong> del dataset</span>
                        </div>
                        <input type="range" id="bias-slider" min="50" max="95" value="85" oninput="updateBiasSimulator(this.value)" class="w-full accent-purple-500 cursor-pointer h-2 bg-slate-950 rounded-lg">
                        <div class="flex justify-between text-[11px] text-purple-300/80 mt-1">
                            <span>50% / 50% (Dataset balanceado)</span>
                            <span>95% / 5% (Sesgo extremo)</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                        <div class="bg-slate-800 p-3.5 rounded-xl border border-purple-400/20">
                            <span class="text-xs text-purple-200/80 block mb-0.5">Precisión en Grupo A</span>
                            <strong id="metric-acc-a" class="text-xl font-extrabold text-emerald-400">94%</strong>
                            <p class="text-xs text-purple-200/75 mt-1">Alta capacidad de predicción por abundancia de ejemplos.</p>
                        </div>
                        <div class="bg-slate-800 p-3.5 rounded-xl border border-purple-400/20">
                            <span class="text-xs text-purple-200/80 block mb-0.5">Precisión en Grupo B</span>
                            <strong id="metric-acc-b" class="text-xl font-extrabold text-rose-400">58%</strong>
                            <p class="text-xs text-purple-200/75 mt-1">Alta tasa de falsos rechazos por falta de representación.</p>
                        </div>
                        <div class="bg-slate-800 p-3.5 rounded-xl border border-purple-400/20">
                            <span class="text-xs text-purple-200/80 block mb-0.5">Índice de Equidad (Paridad)</span>
                            <strong id="metric-fairness" class="text-xl font-extrabold text-amber-300">0.62 / 1.00</strong>
                            <p id="metric-status" class="text-xs text-rose-300 mt-1 font-semibold">Riesgo alto de discriminación algorítmica</p>
                        </div>
                    </div>
                    <p id="bias-explanation" class="text-xs text-purple-100 bg-black/30 p-3 rounded-lg border border-purple-400/15">
                        <strong>Diagnóstico:</strong> Con un 85% de datos del Grupo A, la función de pérdida del algoritmo prioriza acertar en la mayoría, sacrificando el desempeño en el Grupo B. Desliza hacia el 50% para aplicar técnicas de remuestreo equilibrado.
                    </p>
                </div>
            </div>

            <!-- 3. Ejercicio Drag & Drop -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-2.5">
                    <h4 class="text-lg sm:text-xl font-bold text-purple-900">3. Ejercicio Interactivo: Clasificación de Técnicas de IA</h4>
                    <span class="text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200 px-3 py-1 rounded-full">Arrastrar y Soltar / Clic</span>
                </div>
                <p class="text-xs text-slate-600">
                    Arrastra cada caso técnico hacia el paradigma de aprendizaje correspondiente (o haz clic en una tarjeta y luego en el contenedor destino).
                </p>

                <div id="ia-dnd-bank" class="flex flex-wrap gap-2 p-3.5 bg-purple-50/50 rounded-xl border border-purple-100 min-h-[68px]"
                     ondragover="allowDrop(event)" ondragleave="dragLeave(event)" ondrop="dropItem(event, 'ia-dnd-bank')" onclick="tapZoneToReturn(event, 'ia-dnd-bank')">
                    <div id="ia-chip-1" draggable="true" ondragstart="dragStart(event)" onclick="selectChipForTap(event, this)" data-target="supervisado"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Clasificar correos como Spam usando 50,000 correos ya etiquetados
                    </div>
                    <div id="ia-chip-2" draggable="true" ondragstart="dragStart(event)" onclick="selectChipForTap(event, this)" data-target="no-supervisado"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Segmentar 100,000 compradores en 4 perfiles sin etiquetas previas
                    </div>
                    <div id="ia-chip-3" draggable="true" ondragstart="dragStart(event)" onclick="selectChipForTap(event, this)" data-target="refuerzo"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Entrenar un brazo robótico mediante puntos de recompensa al sujetar piezas
                    </div>
                    <div id="ia-chip-4" draggable="true" ondragstart="dragStart(event)" onclick="selectChipForTap(event, this)" data-target="supervisado"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Predecir el precio de casas a partir de m² y precios históricos reales
                    </div>
                    <div id="ia-chip-5" draggable="true" ondragstart="dragStart(event)" onclick="selectChipForTap(event, this)" data-target="no-supervisado"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Agrupar noticias similares automáticamente mediante K-Means
                    </div>
                    <div id="ia-chip-6" draggable="true" ondragstart="dragStart(event)" onclick="selectChipForTap(event, this)" data-target="refuerzo"
                         class="drag-item bg-white border-2 border-purple-200 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                        Agente que aprende a jugar Go jugando millones de partidas contra sí mismo
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs sm:text-sm mb-2 text-center">Aprendizaje Supervisado</h5>
                        <div id="ia-zone-supervisado" data-accept="supervisado" ondragover="allowDrop(event)" ondragleave="dragLeave(event)" ondrop="dropItem(event, 'ia-zone-supervisado')" onclick="tapDropZone(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs sm:text-sm mb-2 text-center">Aprendizaje No Supervisado</h5>
                        <div id="ia-zone-no-supervisado" data-accept="no-supervisado" ondragover="allowDrop(event)" ondragleave="dragLeave(event)" ondrop="dropItem(event, 'ia-zone-no-supervisado')" onclick="tapDropZone(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                    <div class="bg-purple-50/30 border-2 border-dashed border-purple-300 rounded-xl p-3">
                        <h5 class="font-bold text-purple-900 text-xs sm:text-sm mb-2 text-center">Aprendizaje por Refuerzo</h5>
                        <div id="ia-zone-refuerzo" data-accept="refuerzo" ondragover="allowDrop(event)" ondragleave="dragLeave(event)" ondrop="dropItem(event, 'ia-zone-refuerzo')" onclick="tapDropZone(this)"
                             class="drop-zone space-y-2 p-2 rounded-lg bg-white/80"></div>
                    </div>
                </div>

                <div class="flex flex-wrap gap-2.5 pt-1">
                    <button type="button" onclick="verifyDnD('ia')" class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer">Verificar respuestas</button>
                    <button type="button" onclick="resetDnD('ia')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer">Reiniciar ejercicio</button>
                </div>
                <div id="ia-dnd-feedback" class="hidden p-3 rounded-xl text-xs font-semibold"></div>
            </div>

            <!-- 4. Evaluación Formativa -->
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-xs space-y-5">
                <h4 class="text-lg sm:text-xl font-bold text-purple-900 border-b border-purple-100 pb-2.5">
                    4. Evaluación Formativa Integrada
                </h4>

                <div class="pb-4 border-b border-purple-100">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 1 • Opción Múltiple (Caso Práctico)</span>
                    <p class="font-semibold text-slate-900 mb-2.5">
                        Un hospital entrena una red neuronal para detectar neumonía en radiografías. El modelo logra 99% de precisión en los datos de entrenamiento, pero cae al 61% con pacientes nuevos. ¿Qué fenómeno técnico está ocurriendo?
                    </p>
                    <div class="space-y-1.5">
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="ia_q1" value="a" class="mt-0.5 accent-purple-700">
                            <span><strong>Subajuste (Underfitting):</strong> El modelo es demasiado simple y no logró aprender ni los datos de entrenamiento.</span>
                        </label>
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="ia_q1" value="b" class="mt-0.5 accent-purple-700">
                            <span><strong>Sobreajuste (Overfitting):</strong> El modelo memorizó el ruido y detalles específicos del set de entrenamiento, perdiendo capacidad de generalización.</span>
                        </label>
                        <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs">
                            <input type="radio" name="ia_q1" value="c" class="mt-0.5 accent-purple-700">
                            <span><strong>Normalización relacional:</strong> Las tablas de radiografías no tienen llave primaria.</span>
                        </label>
                    </div>
                    <div id="ia-q1-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <div class="pb-4 border-b border-purple-100">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 2 • Verdadero o Falso</span>
                    <p class="font-semibold text-slate-900 mb-2.5">
                        "Eliminar la columna 'género' o 'código postal' de un dataset garantiza automáticamente que un algoritmo de IA sea 100% libre de sesgos."
                    </p>
                    <div class="flex gap-3">
                        <label class="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs font-semibold">
                            <input type="radio" name="ia_q2" value="V" class="accent-purple-700"> Verdadero
                        </label>
                        <label class="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-purple-50/40 cursor-pointer text-xs font-semibold">
                            <input type="radio" name="ia_q2" value="F" class="accent-purple-700"> Falso
                        </label>
                    </div>
                    <div id="ia-q2-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 block mb-1">Pregunta 3 • Completar Párrafo Técnico</span>
                    <div class="bg-purple-50/40 p-3.5 rounded-xl border border-purple-100 text-xs leading-loose text-slate-800">
                        En un flujo estándar de Machine Learning, el conjunto de datos original se divide para evitar fugas de información: los parámetros internos del algoritmo se ajustan usando el conjunto de
                        <select id="ia_q3_a" class="mx-1 px-2 py-1 rounded-lg border border-purple-300 bg-white font-semibold text-purple-900">
                            <option value="">-- seleccionar --</option>
                            <option value="entrenamiento">entrenamiento (training)</option>
                            <option value="despliegue">despliegue (production)</option>
                            <option value="hardware">hardware</option>
                        </select>,
                        mientras que su capacidad real de generalización ante datos nunca vistos se mide al final con el conjunto de
                        <select id="ia_q3_b" class="mx-1 px-2 py-1 rounded-lg border border-purple-300 bg-white font-semibold text-purple-900">
                            <option value="">-- seleccionar --</option>
                            <option value="ruido">ruido aleatorio</option>
                            <option value="prueba">prueba (testing)</option>
                            <option value="metadatos">metadatos</option>
                        </select>.
                    </div>
                    <div id="ia-q3-fb" class="hidden mt-2 text-xs font-medium p-2.5 rounded-lg"></div>
                </div>

                <button type="button" onclick="gradeQuiz('ia')" class="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer">
                    Calcular puntaje de la cápsula
                </button>
                <div id="ia-score-box" class="hidden p-3.5 rounded-xl border font-bold text-xs sm:text-sm"></div>
            </div>

            <!-- 5. Referencias APA 7.ª Edición -->
            <div class="bg-slate-900 text-purple-100 rounded-2xl p-5 border border-purple-900/40">
                <h5 class="text-sm font-bold text-white mb-2">Referencias Bibliográficas (APA 7.ª edición)</h5>
                <ul class="space-y-1.5 text-xs text-purple-100/90 leading-relaxed pl-5 -indent-5">
                    <li>Goodfellow, I., Bengio, Y., &amp; Courville, A. (2016). <em>Deep learning</em>. MIT Press.</li>
                    <li>Mitchell, T. M. (1997). <em>Machine learning</em>. McGraw-Hill.</li>
                    <li>Russell, S. J., &amp; Norvig, P. (2021). <em>Artificial intelligence: A modern approach</em> (4.ª ed.). Pearson.</li>
                    <li>Provost, F., &amp; Fawcett, T. (2013). <em>Data science for business: What you need to know about data mining and data-analytic thinking</em>. O'Reilly Media.</li>
                </ul>
            </div>
        </div>
    `,
    ejercicioPregunta: "En el caso del hospital donde el modelo logra 99% en entrenamiento pero 61% en pacientes nuevos, ¿qué problema ocurre?",
    opciones: [
        "Sobreajuste (Overfitting): memorizó el entrenamiento y perdió capacidad de generalizar.",
        "Subajuste (Underfitting): no logró aprender ni los datos de entrenamiento.",
        "Falta de llave primaria en las tablas de pacientes.",
        "Exceso de datos balanceados entre grupos."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! El sobreajuste (overfitting) ocurre cuando el modelo memoriza detalles del entrenamiento y falla ante datos nuevos.",
    retroalimentacionIncorrecta: "El fenómeno es el sobreajuste (overfitting), ya que rinde muy bien en entrenamiento pero cae en datos nuevos."
};

const iaLifecycleData = [
    {
        title: "Fase 1: Recolección e Ingesta de Datos",
        badge: "Entrada del Pipeline",
        desc: "Consiste en identificar fuentes internas (bases de datos SQL, ERP, CRM) y externas (APIs públicas, sensores IoT) asegurando permisos legales y privacidad (anonimización).",
        tools: "SQL, Python (Requests/Scrapy), Apache Kafka, AWS S3.",
        risk: "Muestreo sesgado o violación de normativas de protección de datos."
    },
    {
        title: "Fase 2: Limpieza y Preprocesamiento (ETL)",
        badge: "Calidad de Datos",
        desc: "Se imputan valores nulos, se eliminan duplicados, se normalizan escalas numéricas y se codifican variables categóricas (One-Hot Encoding) para que el modelo pueda procesarlas.",
        tools: "Pandas, NumPy, Scikit-Learn (SimpleImputer, StandardScaler).",
        risk: "Data Leakage (fuga de datos del conjunto de prueba hacia el entrenamiento)."
    },
    {
        title: "Fase 3: Entrenamiento y Ajuste de Hiperparámetros",
        badge: "Modelado Matemático",
        desc: "El algoritmo optimiza sus pesos internos minimizando una función de pérdida sobre el conjunto de entrenamiento (típicamente 70-80% de los datos).",
        tools: "PyTorch, TensorFlow, Scikit-Learn, XGBoost.",
        risk: "Sobreajuste (Overfitting) si el modelo memoriza el ruido en lugar de aprender patrones."
    },
    {
        title: "Fase 4: Validación y Evaluación de Métricas",
        badge: "Control de Calidad",
        desc: "Se evalúa el modelo con datos inéditos mediante matrices de confusión, Precisión, Recall, F1-Score o RMSE, además de auditorías de equidad por subgrupos.",
        tools: "Validación Cruzada (K-Fold), Fairlearn, MLflow.",
        risk: "Confiar solo en la exactitud global (Accuracy) en datasets desbalanceados."
    },
    {
        title: "Fase 5: Despliegue y Monitoreo (MLOps)",
        badge: "Producción Continua",
        desc: "El modelo se expone mediante una API REST y se monitorea continuamente para detectar 'Data Drift' (cuando los datos reales cambian con el tiempo y degradan el modelo).",
        tools: "Docker, FastAPI, Kubernetes, Prometheus.",
        risk: "Degradación silenciosa del modelo ante cambios en el comportamiento del mundo real."
    }
];

function selectIALifecycle(index, btn) {
    document.querySelectorAll('.ia-life-btn').forEach(b => {
        b.className = 'ia-life-btn p-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 border border-slate-200 cursor-pointer';
    });
    if (btn) {
        btn.className = 'ia-life-btn p-2.5 rounded-xl text-xs font-bold bg-purple-700 text-white cursor-pointer';
    }
    const d = iaLifecycleData[index];
    const box = document.getElementById('ia-lifecycle-box');
    if (!d || !box) return;
    box.innerHTML = `
        <div class="flex flex-wrap justify-between items-center gap-2 mb-1.5">
            <h6 class="font-bold text-purple-900 text-sm sm:text-base">${d.title}</h6>
            <span class="text-xs font-mono bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded font-semibold">${d.badge}</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 mb-3">${d.desc}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="bg-white p-3 rounded-lg border border-purple-100">
                <strong class="text-slate-900 block mb-0.5">Herramientas habituales:</strong>
                <span class="text-slate-600">${d.tools}</span>
            </div>
            <div class="bg-white p-3 rounded-lg border border-purple-100">
                <strong class="text-rose-700 block mb-0.5">Riesgo principal:</strong>
                <span class="text-slate-600">${d.risk}</span>
            </div>
        </div>
    `;
}

function updateBiasSimulator(valA) {
    const a = parseInt(valA, 10);
    const b = 100 - a;
    const valAEl = document.getElementById('bias-val-a');
    const valBEl = document.getElementById('bias-val-b');
    if (valAEl) valAEl.textContent = a + '%';
    if (valBEl) valBEl.textContent = b + '%';

    const accA = Math.min(97, Math.round(84 + (a - 50) * 0.28));
    const accB = Math.max(44, Math.round(90 - (a - 50) * 0.92));
    const fairness = (accB / accA).toFixed(2);

    const elAccA = document.getElementById('metric-acc-a');
    const elAccB = document.getElementById('metric-acc-b');
    const elFair = document.getElementById('metric-fairness');
    const elStatus = document.getElementById('metric-status');
    const elExp = document.getElementById('bias-explanation');

    if (elAccA) elAccA.textContent = accA + '%';
    if (elAccB) elAccB.textContent = accB + '%';
    if (elFair) elFair.textContent = `${fairness} / 1.00`;

    if (fairness >= 0.85) {
        if (elAccB) elAccB.className = 'text-xl font-extrabold text-emerald-400';
        if (elFair) elFair.className = 'text-xl font-extrabold text-emerald-400';
        if (elStatus) {
            elStatus.className = 'text-xs text-emerald-300 mt-1 font-semibold';
            elStatus.textContent = 'Cumple criterio de equidad (Regla del 80%)';
        }
        if (elExp) elExp.innerHTML = `<strong>Diagnóstico:</strong> Con una distribución ${a}% / ${b}%, el modelo aprende patrones representativos de ambos grupos sin penalizar al grupo minoritario.`;
    } else if (fairness >= 0.72) {
        if (elAccB) elAccB.className = 'text-xl font-extrabold text-amber-300';
        if (elFair) elFair.className = 'text-xl font-extrabold text-amber-300';
        if (elStatus) {
            elStatus.className = 'text-xs text-amber-300 mt-1 font-semibold';
            elStatus.textContent = 'Brecha moderada: requiere ajuste de pesos';
        }
        if (elExp) elExp.innerHTML = `<strong>Diagnóstico:</strong> Con ${a}% vs ${b}%, empieza a observarse una caída de precisión en el Grupo B. Se recomienda sobremuestreo (SMOTE) o ponderación de clases.`;
    } else {
        if (elAccB) elAccB.className = 'text-xl font-extrabold text-rose-400';
        if (elFair) elFair.className = 'text-xl font-extrabold text-amber-300';
        if (elStatus) {
            elStatus.className = 'text-xs text-rose-300 mt-1 font-semibold';
            elStatus.textContent = 'Riesgo alto de discriminación algorítmica';
        }
        if (elExp) elExp.innerHTML = `<strong>Diagnóstico:</strong> Con un ${a}% de datos del Grupo A, la función de pérdida del algoritmo prioriza acertar en la mayoría, sacrificando el desempeño en el Grupo B.`;
    }
}

let selectedTapChipIA = null;

function dragStart(ev) {
    ev.dataTransfer.setData('text/plain', ev.target.id);
    if (selectedTapChipIA) {
        selectedTapChipIA.classList.remove('selected-chip');
        selectedTapChipIA = null;
    }
}

function allowDrop(ev) {
    ev.preventDefault();
    const target = ev.currentTarget;
    if (target.classList.contains('drop-zone') || target.id.endsWith('-dnd-bank')) {
        target.classList.add('drag-over');
    }
}

function dragLeave(ev) {
    ev.currentTarget.classList.remove('drag-over');
}

function dropItem(ev, zoneId) {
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

function selectChipForTap(ev, chip) {
    ev.stopPropagation();
    if (selectedTapChipIA === chip) {
        chip.classList.remove('selected-chip');
        selectedTapChipIA = null;
        return;
    }
    if (selectedTapChipIA) selectedTapChipIA.classList.remove('selected-chip');
    selectedTapChipIA = chip;
    chip.classList.add('selected-chip');
}

function tapDropZone(zone) {
    if (selectedTapChipIA) {
        selectedTapChipIA.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        selectedTapChipIA.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        zone.appendChild(selectedTapChipIA);
        selectedTapChipIA = null;
    }
}

function tapZoneToReturn(ev, bankId) {
    if (selectedTapChipIA && ev.target.id === bankId) {
        const bank = document.getElementById(bankId);
        selectedTapChipIA.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        selectedTapChipIA.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        bank.appendChild(selectedTapChipIA);
        selectedTapChipIA = null;
    }
}

function verifyDnDIA() {
    const bank = document.getElementById('ia-dnd-bank');
    const zones = document.querySelectorAll('#uma-full-ia .drop-zone');
    const fb = document.getElementById('ia-dnd-feedback');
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

function resetDnDIA() {
    const bank = document.getElementById('ia-dnd-bank');
    const chips = Array.from(document.querySelectorAll('#uma-full-ia .drag-item')).sort((a, b) => a.id.localeCompare(b.id));
    chips.forEach(chip => {
        chip.classList.remove('bg-emerald-100', 'border-emerald-500', 'text-emerald-950', 'bg-rose-100', 'border-rose-500', 'text-rose-950', 'selected-chip');
        chip.classList.add('bg-white', 'border-purple-200', 'text-slate-900');
        if (bank) bank.appendChild(chip);
    });
    const fb = document.getElementById('ia-dnd-feedback');
    if (fb) fb.classList.add('hidden');
}

function gradeQuizIA() {
    let score = 0;

    const q1Sel = document.querySelector('input[name="ia_q1"]:checked');
    const q1Fb = document.getElementById('ia-q1-fb');
    if (q1Fb) {
        q1Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q1Sel && q1Sel.value === 'b') {
            score++;
            q1Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q1Fb.textContent = '¡Correcto! El sobreajuste (overfitting) ocurre cuando el modelo memoriza los ejemplos de entrenamiento en lugar de aprender patrones generalizables.';
        } else {
            q1Fb.classList.add('bg-rose-100', 'text-rose-900');
            q1Fb.textContent = 'Incorrecto. La respuesta correcta es Sobreajuste (Overfitting), ya que en entrenamiento tuvo 99% pero falló al generalizar con pacientes nuevos.';
        }
    }

    const q2Sel = document.querySelector('input[name="ia_q2"]:checked');
    const q2Fb = document.getElementById('ia-q2-fb');
    if (q2Fb) {
        q2Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q2Sel && q2Sel.value === 'F') {
            score++;
            q2Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q2Fb.textContent = '¡Correcto! Es Falso debido a las variables proxy: el algoritmo puede inferir atributos sensibles a partir de otras columnas correlacionadas.';
        } else {
            q2Fb.classList.add('bg-rose-100', 'text-rose-900');
            q2Fb.textContent = 'Incorrecto. Es Falso: existen variables correlacionadas (proxies) que permiten al modelo reproducir sesgos indirectamente.';
        }
    }

    const q3A = document.getElementById('ia_q3_a')?.value;
    const q3B = document.getElementById('ia_q3_b')?.value;
    const q3Fb = document.getElementById('ia-q3-fb');
    if (q3Fb) {
        q3Fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
        if (q3A === 'entrenamiento' && q3B === 'prueba') {
            score++;
            q3Fb.classList.add('bg-emerald-100', 'text-emerald-900');
            q3Fb.textContent = '¡Correcto! Se ajusta con el conjunto de entrenamiento (training) y se evalúa objetivamente con el conjunto de prueba (testing).';
        } else {
            q3Fb.classList.add('bg-rose-100', 'text-rose-900');
            q3Fb.textContent = 'Revisa los términos: los parámetros se ajustan en entrenamiento (training) y la evaluación final se hace con el conjunto de prueba (testing).';
        }
    }

    const scoreBox = document.getElementById('ia-score-box');
    if (scoreBox) {
        scoreBox.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-950', 'bg-purple-50', 'border-purple-300', 'text-purple-950');
        const pct = Math.round((score / 3) * 100);
        scoreBox.classList.add(score === 3 ? 'bg-emerald-50' : 'bg-purple-50', score === 3 ? 'border-emerald-300' : 'border-purple-300', score === 3 ? 'text-emerald-950' : 'text-purple-950');
        scoreBox.textContent = `Puntaje final: ${score}/3 (${pct}%) — ${score === 3 ? 'Dominio sobresaliente de la cápsula.' : 'Revisa la retroalimentación de cada pregunta para reforzar los conceptos.'}`;
    }
}