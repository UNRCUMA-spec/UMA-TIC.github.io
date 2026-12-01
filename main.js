const listaCapsulas = [
    ...capsulasSociales,
    capsulaProgramacion,
    capsulaQuéesVisualStudioCode,
    capsulaCondicionales,
    capsulaTiposDatos,
    capsulaGitGithub,
    Otros_datos_Git_GitHub,
    capsulaMatematicas, 
    capsulaRedes, 
    capsulaDatos,
    capsulaModeloRelacional,
    capsulaNormalizacionBD,
    capsulaLenguajeSQL,
    capsulaSQLvsNoSQL,
    capsulaSqlCrud,
    capsulaSQLJoins,
    capsulaSQLAgrupaciones,
    capsulaSQLSubconsultas,
    capsulaGestion, 
    capsulaInvestigacion
];

const ordenMateriasSociales = [
    'Perspectiva de género',
    'Desarrollo sostenible',
    'Expresión oral y escrita',
    'Equidad',
    'Responsabilidad social',
    'APA 7'
];
const IDS_CAPSULAS_REDISSENADAS = new Set([8, 108, 10, 11, 12, 13, 14, 15, 16, 17]);
const CLASES_DETALLE_CAPSULA = {
    anterior: {
        seccion: 'seccion-pagina hidden max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10',
        boton: 'mb-6 inline-flex items-center text-xs font-semibold text-vino-800 hover:text-vino-950 bg-vino-50 px-3 py-1.5 rounded-md border border-vino-200 transition',
        contenido: 'bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200'
    },
    redisenada: {
        seccion: 'seccion-pagina hidden mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8',
        boton: 'capsule-back-button mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-x-0.5 hover:border-vino-200 hover:text-vino-800',
        contenido: ''
    }
};

function navegarA(idSeccion) {
    document.querySelectorAll('.seccion-pagina').forEach(sec => sec.classList.add('hidden'));
    
    if(idSeccion === 'inicio') {
        document.getElementById('sec-inicio').classList.remove('hidden');
    } else if(idSeccion === 'catalogo') {
        document.getElementById('sec-catalogo').classList.remove('hidden');
        filtrarCapsulas();
    } else if(idSeccion === 'capsula') {
        document.getElementById('sec-capsula').classList.remove('hidden');
    } else if(idSeccion === 'acerca') {
        document.getElementById('sec-acerca').classList.remove('hidden');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenuMobil() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function filtrarPorArea(area) {
    navegarA('catalogo');
    document.getElementById('filtroAreaSelect').value = area;
    document.getElementById('filtroFormatoSelect').value = 'Todos';
    const inputCentral = document.getElementById('busquedaCentral');
    const inputHeader = document.getElementById('busquedaHeader');
    if(inputCentral) inputCentral.value = '';
    if(inputHeader) inputHeader.value = '';
    filtrarCapsulas();
}

function filtrarCapsulas() {
    const area = document.getElementById('filtroAreaSelect').value;
    const formato = document.getElementById('filtroFormatoSelect').value;
    
    const textoCentral = document.getElementById('busquedaCentral') ? document.getElementById('busquedaCentral').value.toLowerCase().trim() : '';
    const textoHeader = document.getElementById('busquedaHeader') ? document.getElementById('busquedaHeader').value.toLowerCase().trim() : '';
    const query = textoCentral || textoHeader;

    const grid = document.getElementById('gridCapsulas');

    const filtradas = listaCapsulas.filter(cap => {
        const cumpleArea = (area === 'Todas' || cap.area === area);
        const cumpleFormato = (formato === 'Todos' || cap.formato === formato);
        
        const coincideTexto = !query || 
            cap.titulo.toLowerCase().includes(query) || 
            cap.explicacion.toLowerCase().includes(query) || 
            (cap.tags && cap.tags.some(tag => tag.toLowerCase().includes(query)));

        return cumpleArea && cumpleFormato && coincideTexto;
    });

    const esCatalogoSocial = area === 'Humanidades, ciencias sociales y formación ética';
    if(esCatalogoSocial) {
        filtradas.sort((a, b) =>
            ordenMateriasSociales.indexOf(a.materia) - ordenMateriasSociales.indexOf(b.materia) ||
            a.id - b.id
        );
    }

    grid.innerHTML = '';
    if(filtradas.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500">
            <i class="fas fa-folder-open text-4xl mb-3 text-slate-300"></i>
            <p>No se encontraron cápsulas que coincidan con tu búsqueda.</p>
        </div>`;
        return;
    }

    let materiaActual = null;
    filtradas.forEach(cap => {
        let colorHeader = 'bg-slate-800 border-slate-600 text-amber-200';
        let colorBoton = 'bg-slate-800 hover:bg-slate-900 border-slate-700 text-white';
        let colorFormato = 'text-slate-800';

        if(cap.area.includes('Programación')) {
            colorHeader = 'bg-blue-900 border-blue-500/40 text-amber-200';
            colorBoton = 'bg-blue-600 hover:bg-blue-700 border-blue-400 text-white';
            colorFormato = 'text-blue-700';
        } else if(cap.area.includes('Matemáticas')) {
            colorHeader = 'bg-amber-900 border-amber-500/40 text-amber-200';
            colorBoton = 'bg-amber-600 hover:bg-amber-700 border-amber-400 text-white';
            colorFormato = 'text-amber-700';
        } else if(cap.area.includes('Infraestructura')) {
            colorHeader = 'bg-indigo-900 border-indigo-500/40 text-amber-200';
            colorBoton = 'bg-indigo-600 hover:bg-indigo-700 border-indigo-400 text-white';
            colorFormato = 'text-indigo-700';
        } else if(cap.area.includes('Datos')) {
            colorHeader = 'bg-purple-900 border-purple-500/40 text-amber-200';
            colorBoton = 'bg-purple-600 hover:bg-purple-700 border-purple-400 text-white';
            colorFormato = 'text-purple-700';
        } else if(cap.area.includes('Gestión')) {
            colorHeader = 'bg-slate-800 border-slate-500/40 text-amber-200';
            colorBoton = 'bg-slate-700 hover:bg-slate-800 border-slate-600 text-white';
            colorFormato = 'text-slate-700';
        } else if(cap.area.includes('Humanidades')) {
            colorHeader = 'bg-emerald-900 border-emerald-500/40 text-amber-200';
            colorBoton = 'bg-emerald-600 hover:bg-emerald-700 border-emerald-400 text-white';
            colorFormato = 'text-emerald-700';
        } else if(cap.area.includes('Investigación')) {
            colorHeader = 'bg-rose-900 border-rose-500/40 text-amber-200';
            colorBoton = 'bg-rose-600 hover:bg-rose-700 border-rose-400 text-white';
            colorFormato = 'text-rose-700';
        }

        if(esCatalogoSocial && cap.materia !== materiaActual) {
            grid.innerHTML += `
                <div class="col-span-full border-b border-emerald-200 pb-2 pt-4">
                    <h3 class="text-xl font-bold text-emerald-900">${cap.materia}</h3>
                </div>
            `;
            materiaActual = cap.materia;
        }

        grid.innerHTML += `
            <div class="bg-white rounded-2xl shadow-md border border-slate-200 hover:shadow-xl transition duration-300 flex flex-col overflow-hidden group">
                <div class="${colorHeader} p-4 flex justify-between items-center border-b">
                    <span class="text-[11px] font-semibold uppercase tracking-wider bg-black/20 px-2.5 py-0.5 rounded">${cap.area}</span>
                    <span class="text-xs text-slate-200"><i class="far fa-clock mr-1"></i>${cap.duracion}</span>
                </div>
                <div class="p-5 flex-grow flex flex-col justify-between">
                    <div>
                        <h3 class="font-bold text-slate-900 text-base group-hover:text-vino-800 transition mb-2">${cap.titulo}</h3>
                        <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">${cap.explicacion}</p>
                    </div>
                    <div>
                        <div class="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3 mb-4">
                            <span>Nivel: <strong class="text-slate-700">${cap.nivel}</strong></span>
                            <span>Formato: <strong class="${colorFormato}">${cap.formato}</strong></span>
                        </div>
                        <button onclick="verDetalleCapsula(${cap.id})" class="w-full ${colorBoton} font-medium text-xs py-2.5 rounded-lg transition text-center shadow border">
                            Ver Cápsula / Iniciar
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderRetoPractico(reto) {
    let contenido;

    if(reto.tipo === 'ordenar') {
        contenido = `
            <div
                data-practice-activity
                data-activity-type="ordenar"
                data-correct-order="${reto.respuestaCorrecta.join(',')}"
                class="space-y-3">
                <div
                    data-sort-list
                    data-initial-order="${reto.items.map(item => item.id).join(',')}"
                    role="list"
                    class="space-y-2">
                    ${reto.items.map((item, index) => `
                        <div
                            data-sort-item="${item.id}"
                            draggable="true"
                            role="listitem"
                            class="practice-sort-item flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                            <span data-sort-number class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-800">${index + 1}</span>
                            <span class="flex-1 text-sm text-slate-700">${item.texto}</span>
                            <span class="hidden text-slate-400 sm:inline" aria-hidden="true"><i class="fas fa-grip-vertical"></i></span>
                            <div class="flex shrink-0 gap-1">
                                <button type="button" data-sort-move="up" aria-label="Mover arriba" class="rounded-md px-2 py-1 text-slate-600 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">↑</button>
                                <button type="button" data-sort-move="down" aria-label="Mover abajo" class="rounded-md px-2 py-1 text-slate-600 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">↓</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <p class="text-xs text-slate-500">Arrastra las tarjetas o usa las flechas para ordenarlas.</p>
            </div>
        `;
    } else if(reto.tipo === 'codigo') {
        contenido = `
            <div
                data-practice-activity
                data-activity-type="codigo"
                data-required-tokens="${reto.requeridas.join('|')}"
                class="space-y-3">
                <label for="practice-code-answer" class="block text-sm font-semibold text-slate-700">Tu solución</label>
                <textarea
                    id="practice-code-answer"
                    data-code-answer
                    rows="7"
                    spellcheck="false"
                    autocapitalize="off"
                    placeholder="${reto.placeholder}"
                    class="practice-code w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-emerald-200 shadow-inner placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"></textarea>
                <p class="text-xs text-slate-500">La revisión es local y comprueba los elementos esenciales; no ejecuta el código.</p>
            </div>
        `;
    } else if(reto.tipo === 'clasificar') {
        contenido = `
            <div data-practice-activity data-activity-type="clasificar" class="space-y-4">
                <div data-classify-pool class="flex min-h-20 flex-wrap gap-2 rounded-xl border border-dashed border-slate-300 bg-white/70 p-3">
                    <p class="w-full self-center text-xs text-slate-500">Suelta aquí las tarjetas que quieras devolver para cambiar su clasificación.</p>
                    ${reto.items.map(item => `
                        <button
                            type="button"
                            data-classify-item="${item.id}"
                            data-correct-category="${item.categoria}"
                            draggable="true"
                            class="practice-classify-item rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 shadow-sm hover:border-indigo-300 hover:bg-indigo-50">
                            ${item.texto}
                        </button>
                    `).join('')}
                </div>
                <div class="grid gap-3 sm:grid-cols-2">
                    ${reto.categorias.map(categoria => `
                        <div
                            data-classify-zone="${categoria.id}"
                            class="practice-drop-zone min-h-32 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/70 p-3 transition-colors">
                            <h4 class="mb-2 text-sm font-bold text-indigo-950">${categoria.nombre}</h4>
                            <p data-zone-empty class="text-xs text-slate-500">Suelta aquí o selecciona una tarjeta y toca esta categoría.</p>
                            <div data-classify-drop-items class="flex flex-wrap gap-2"></div>
                        </div>
                    `).join('')}
                </div>
                <p class="text-xs text-slate-500">Puedes arrastrar las tarjetas o seleccionarlas y tocar una categoría.</p>
            </div>
        `;
    } else {
        throw new Error(`Tipo de reto práctico no reconocido: ${reto.tipo}`);
    }

    return `
        <section class="practice-card overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-md">
            <div class="bg-gradient-to-r from-vino-950 via-indigo-950 to-sky-900 p-5 text-white">
                <div class="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-200">
                    <i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i>
                    Laboratorio interactivo
                </div>
                <h3 class="text-lg font-bold">${reto.titulo}</h3>
                <p class="mt-2 text-sm leading-relaxed text-indigo-100">${reto.instrucciones}</p>
            </div>
            <div class="space-y-4 bg-gradient-to-br from-white to-indigo-50/70 p-5">
                ${contenido}
                <div class="flex flex-wrap items-center gap-3">
                    <button type="button" data-practice-check class="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5 hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700">
                        <i class="fas fa-check mr-1" aria-hidden="true"></i> Comprobar
                    </button>
                    <button type="button" data-practice-reset class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500">
                        Reiniciar
                    </button>
                    <p data-practice-status role="status" aria-live="polite" class="practice-feedback min-h-5 text-sm font-semibold"></p>
                </div>
            </div>
        </section>
    `;
}

function activarRetoPractico(contenedor) {
    const actividad = contenedor.querySelector('[data-practice-activity]');
    if(!actividad) return;

    const estado = actividad.parentElement.querySelector('[data-practice-status]');
    let elementoSeleccionado = null;
    let elementoArrastrado = null;

    function mostrarEstado(correcto, mensaje) {
        estado.textContent = mensaje;
        estado.classList.remove('practice-feedback--success', 'practice-feedback--error');
        estado.classList.add(correcto ? 'practice-feedback--success' : 'practice-feedback--error');
    }

    function limpiarEstado() {
        estado.textContent = '';
        estado.classList.remove('practice-feedback--success', 'practice-feedback--error');
    }

    function actualizarZona(zona) {
        const vacia = zona.querySelector('[data-zone-empty]');
        vacia.hidden = zona.querySelectorAll('[data-classify-item]').length > 0;
    }

    function actualizarNumeracion(lista) {
        lista.querySelectorAll('[data-sort-item]').forEach((item, index) => {
            item.querySelector('[data-sort-number]').textContent = index + 1;
        });
    }

    function asignarCategoria(elemento, zona) {
        const destino = zona.querySelector('[data-classify-drop-items]');
        const zonaAnterior = elemento.closest('[data-classify-zone]');
        destino.appendChild(elemento);
        elemento.dataset.categoryId = zona.dataset.classifyZone;
        elemento.classList.remove('is-selected');
        if(zonaAnterior) actualizarZona(zonaAnterior);
        actualizarZona(zona);
        elementoSeleccionado = null;
    }

    function devolverAlGrupo(elemento) {
        const grupo = actividad.querySelector('[data-classify-pool]');
        const zonaAnterior = elemento.closest('[data-classify-zone]');
        grupo.appendChild(elemento);
        elemento.dataset.categoryId = '';
        elemento.classList.remove('is-selected');
        if(zonaAnterior) actualizarZona(zonaAnterior);
        elementoSeleccionado = null;
    }

    function comprobarActividad() {
        if(actividad.dataset.activityType === 'ordenar') {
            const lista = actividad.querySelector('[data-sort-list]');
            const ordenActual = Array.from(lista.querySelectorAll('[data-sort-item]'))
                .map(item => item.dataset.sortItem);
            const ordenEsperado = actividad.dataset.correctOrder.split(',');
            const correcto = ordenActual.join(',') === ordenEsperado.join(',');
            mostrarEstado(
                correcto,
                correcto ? '¡Excelente! El orden es correcto.' : 'Aún no está en el orden esperado. Revisa la secuencia.'
            );
            return;
        }

        if(actividad.dataset.activityType === 'codigo') {
            const codigo = actividad.querySelector('[data-code-answer]').value
                .trim()
                .toUpperCase()
                .replace(/\s+/g, ' ')
                .replace(/\s*=\s*/g, ' = ');
            const faltantes = actividad.dataset.requiredTokens
                .split('|')
                .filter(token => !codigo.includes(token));
            const correcto = faltantes.length === 0;
            mostrarEstado(
                correcto,
                correcto ? '¡Muy bien! Tu solución incluye los elementos requeridos.' : `Revisa tu solución; falta incluir: ${faltantes.join(', ')}.`
            );
            return;
        }

        const elementos = Array.from(actividad.querySelectorAll('[data-classify-item]'));
        const completo = elementos.every(item => item.dataset.categoryId);
        const correcto = completo && elementos.every(item => item.dataset.categoryId === item.dataset.correctCategory);
        mostrarEstado(
            correcto,
            correcto ? '¡Clasificación correcta! Buen trabajo.' : completo ? 'Hay tarjetas en una categoría incorrecta. Vuelve a intentarlo.' : 'Clasifica todas las tarjetas antes de comprobar.'
        );
    }

    actividad.parentElement.querySelector('[data-practice-check]').addEventListener('click', comprobarActividad);
    actividad.parentElement.querySelector('[data-practice-reset]').addEventListener('click', () => {
        if(actividad.dataset.activityType === 'ordenar') {
            const lista = actividad.querySelector('[data-sort-list]');
            const items = new Map(Array.from(lista.querySelectorAll('[data-sort-item]')).map(item => [item.dataset.sortItem, item]));
            lista.dataset.initialOrder.split(',').forEach(id => lista.appendChild(items.get(id)));
            actualizarNumeracion(lista);
        } else if(actividad.dataset.activityType === 'codigo') {
            actividad.querySelector('[data-code-answer]').value = '';
        } else {
            actividad.querySelectorAll('[data-classify-item]').forEach(devolverAlGrupo);
        }
        limpiarEstado();
    });

    actividad.addEventListener('click', evento => {
        const botonMover = evento.target.closest('[data-sort-move]');
        if(botonMover) {
            const item = botonMover.closest('[data-sort-item]');
            const hermanos = Array.from(item.parentElement.querySelectorAll('[data-sort-item]'));
            const indice = hermanos.indexOf(item);
            if(botonMover.dataset.sortMove === 'up' && indice > 0) {
                item.parentElement.insertBefore(item, hermanos[indice - 1]);
            } else if(botonMover.dataset.sortMove === 'down' && indice < hermanos.length - 1) {
                item.parentElement.insertBefore(hermanos[indice + 1], item);
            }
            actualizarNumeracion(item.parentElement);
            limpiarEstado();
            return;
        }

        if(actividad.dataset.activityType !== 'clasificar') return;

        const item = evento.target.closest('[data-classify-item]');
        if(item) {
            if(elementoSeleccionado) elementoSeleccionado.classList.remove('is-selected');
            elementoSeleccionado = elementoSeleccionado === item ? null : item;
            if(elementoSeleccionado) elementoSeleccionado.classList.add('is-selected');
            return;
        }

        const zona = evento.target.closest('[data-classify-zone]');
        if(zona && elementoSeleccionado) {
            asignarCategoria(elementoSeleccionado, zona);
            limpiarEstado();
            return;
        }

        const grupo = evento.target.closest('[data-classify-pool]');
        if(grupo && elementoSeleccionado) {
            devolverAlGrupo(elementoSeleccionado);
            limpiarEstado();
        }
    });

    actividad.addEventListener('dragstart', evento => {
        const item = evento.target.closest('[data-sort-item], [data-classify-item]');
        if(!item) return;
        elementoArrastrado = item;
        if(evento.dataTransfer) {
            evento.dataTransfer.effectAllowed = 'move';
            evento.dataTransfer.setData('text/plain', item.dataset.sortItem || item.dataset.classifyItem);
        }
    });

    actividad.addEventListener('dragend', () => {
        elementoArrastrado = null;
    });

    actividad.addEventListener('dragover', evento => {
        if(evento.target.closest('[data-sort-list], [data-classify-zone], [data-classify-pool]')) {
            evento.preventDefault();
        }
    });

    actividad.addEventListener('drop', evento => {
        if(!elementoArrastrado) return;

        if(actividad.dataset.activityType === 'ordenar') {
            const lista = evento.target.closest('[data-sort-list]');
            const destino = evento.target.closest('[data-sort-item]');
            if(!lista || elementoArrastrado.parentElement !== lista) return;
            evento.preventDefault();
            if(destino && destino !== elementoArrastrado) {
                const items = Array.from(lista.querySelectorAll('[data-sort-item]'));
                if(items.indexOf(elementoArrastrado) < items.indexOf(destino)) {
                    lista.insertBefore(elementoArrastrado, destino.nextSibling);
                } else {
                    lista.insertBefore(elementoArrastrado, destino);
                }
            }
            actualizarNumeracion(lista);
            limpiarEstado();
            return;
        }

        if(actividad.dataset.activityType === 'clasificar') {
            const zona = evento.target.closest('[data-classify-zone]');
            const grupo = evento.target.closest('[data-classify-pool]');
            if(zona) {
                evento.preventDefault();
                asignarCategoria(elementoArrastrado, zona);
                limpiarEstado();
            } else if(grupo) {
                evento.preventDefault();
                devolverAlGrupo(elementoArrastrado);
                limpiarEstado();
            }
        }
    });
}

function verDetalleCapsula(id) {
    const cap = listaCapsulas.find(item => item.id === id);
    if(!cap) return;
    if(cap.urlAbrir) {
        window.location.href = cap.urlAbrir;
        return;
    }

    const preguntasEjercicio = cap.quiz?.length ? cap.quiz : [{
        pregunta: cap.ejercicioPregunta,
        opciones: cap.opciones,
        respuestaCorrecta: cap.respuestaCorrecta
    }];
    const disenoCapsula = IDS_CAPSULAS_REDISSENADAS.has(cap.id)
        ? CLASES_DETALLE_CAPSULA.redisenada
        : CLASES_DETALLE_CAPSULA.anterior;
    const seccionDetalle = document.getElementById('sec-capsula');
    const contenedor = document.getElementById('detalleCapsulaContenido');
    seccionDetalle.className = disenoCapsula.seccion;
    seccionDetalle.querySelector('button').className = disenoCapsula.boton;
    contenedor.className = disenoCapsula.contenido;

    if (IDS_CAPSULAS_REDISSENADAS.has(cap.id)) {
        contenedor.innerHTML = `
        <div class="capsule-shell overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            <header class="capsule-hero relative isolate overflow-hidden bg-gradient-to-br from-vino-950 via-slate-950 to-indigo-950 text-white">
                <div class="capsule-hero-glow capsule-hero-glow--one" aria-hidden="true"></div>
                <div class="capsule-hero-glow capsule-hero-glow--two" aria-hidden="true"></div>
                <div class="relative z-10 px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                    <div class="mb-5 flex flex-wrap items-center gap-2">
                        <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100 backdrop-blur">
                            <i class="fas fa-layer-group text-amber-300" aria-hidden="true"></i>
                            ${cap.area}
                        </span>
                        <span class="rounded-full bg-amber-300/15 px-3 py-1.5 text-xs font-semibold text-amber-100">${cap.formato}</span>
                    </div>
                    <h1 class="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">${cap.titulo}</h1>
                    <p class="mt-4 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
                        Una experiencia de microaprendizaje para comprender conceptos, explorar recursos y poner lo aprendido en práctica.
                    </p>
                    <div class="mt-7 flex flex-wrap gap-3">
                        <div class="capsule-meta-chip">
                            <i class="fas fa-clock text-amber-300" aria-hidden="true"></i>
                            <span><span class="block text-[10px] uppercase tracking-wider text-indigo-200">Duración</span><strong>${cap.duracion}</strong></span>
                        </div>
                        <div class="capsule-meta-chip">
                            <i class="fas fa-signal text-emerald-300" aria-hidden="true"></i>
                            <span><span class="block text-[10px] uppercase tracking-wider text-indigo-200">Nivel</span><strong>${cap.nivel}</strong></span>
                        </div>
                    </div>
                </div>
            </header>

            <div class="capsule-learning-layout grid gap-8 p-4 sm:p-7 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10 lg:p-10">
                <aside class="capsule-sidebar order-first space-y-4 lg:sticky lg:top-28 lg:order-last lg:self-start">
                    <nav aria-label="Contenido de la cápsula" class="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white shadow-lg shadow-slate-900/10">
                        <p class="mb-3 px-2 text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-300">Ruta de aprendizaje</p>
                        <div class="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible">
                            <a href="#capsula-conceptos" class="capsule-route-link"><span>01</span> Conceptos</a>
                            <a href="#capsula-recursos" class="capsule-route-link"><span>02</span> Recursos</a>
                            <a href="#capsula-preguntas" class="capsule-route-link"><span>03</span> Preguntas</a>
                            ${cap.retoPractico ? '<a href="#capsula-reto" class="capsule-route-link"><span>04</span> Laboratorio</a>' : ''}
                            ${cap.referencias?.length ? '<a href="#capsula-referencias" class="capsule-route-link"><span>05</span> Referencias</a>' : ''}
                        </div>
                    </nav>
                    <div class="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-900">
                            <i class="fas fa-lightbulb text-amber-500" aria-hidden="true"></i> Consejo de estudio
                        </p>
                        <p class="mt-2 text-xs leading-relaxed text-slate-600">Avanza por etapas: comprende la idea, revisa el recurso y después comprueba lo aprendido con las preguntas y el reto.</p>
                    </div>
                    ${cap.tags?.length ? `
                        <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                            <p class="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">Temas clave</p>
                            <div class="flex flex-wrap gap-2">
                                ${cap.tags.map(tag => `<span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">${tag}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}
                </aside>

                <div class="order-last min-w-0 space-y-9 lg:order-first">
                    <section id="capsula-conceptos" class="capsule-section">
                        <div class="capsule-section-heading">
                            <span class="capsule-section-number">01</span>
                            <div>
                                <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Aprende lo esencial</p>
                                <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Explicación breve</h2>
                            </div>
                        </div>
                        <div class="capsule-explanation rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700 shadow-sm sm:p-7">${cap.explicacion}</div>
                        ${cap.ejemploResuelto ? `
                            <div class="capsule-worked-example mt-5 rounded-2xl border border-sky-200 bg-sky-50 p-5 sm:p-6">
                                <div class="mb-4 flex items-center gap-3">
                                    <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-700 text-white"><i class="fas fa-list-check" aria-hidden="true"></i></span>
                                    <div>
                                        <p class="text-[11px] font-bold uppercase tracking-wider text-sky-800">Ejemplo resuelto</p>
                                        <h3 class="text-base font-bold text-slate-900">${cap.ejemploResuelto.titulo}</h3>
                                    </div>
                                </div>
                                <ol class="space-y-3">
                                    ${cap.ejemploResuelto.pasos.map((paso, idx) => `
                                        <li class="flex gap-3 text-sm leading-relaxed text-slate-700">
                                            <span class="capsule-example-step-number">${idx + 1}</span>
                                            <span>${paso}</span>
                                        </li>
                                    `).join('')}
                                </ol>
                                ${cap.ejemploResuelto.codigo ? `<pre class="capsule-example-code mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-emerald-200"><code>${cap.ejemploResuelto.codigo}</code></pre>` : ''}
                                <p class="mt-4 border-t border-sky-200 pt-3 text-sm leading-relaxed text-slate-700"><strong class="text-sky-900">Resultado:</strong> ${cap.ejemploResuelto.resultado}</p>
                            </div>
                        ` : ''}
                    </section>

                    <section id="capsula-recursos" class="capsule-section">
                        <div class="capsule-section-heading">
                            <span class="capsule-section-number">02</span>
                            <div>
                                <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Mira y explora</p>
                                <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Recurso multimedia</h2>
                            </div>
                        </div>
                        <div class="capsule-resource rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm sm:p-5">
                            <figure>
                                ${cap.recursoHtml}
                                ${cap.descripcionRecurso ? `<figcaption class="capsule-resource-caption">${cap.descripcionRecurso}</figcaption>` : ''}
                            </figure>
                        </div>
                        ${cap.videoId ? `
                            <div class="capsule-video mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div class="flex items-center gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
                                    <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700"><i class="fas fa-play" aria-hidden="true"></i></span>
                                    <div class="min-w-0">
                                        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Video complementario</p>
                                        <h3 class="truncate text-sm font-semibold text-slate-800">${cap.videoTitulo}</h3>
                                    </div>
                                </div>
                                <div class="p-3 sm:p-5">
                                    <button
                                        type="button"
                                        class="video-preview group relative block w-full max-w-3xl cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                        style="aspect-ratio: 16 / 9;"
                                        data-video-id="${cap.videoId}"
                                        data-video-title="${cap.videoTitulo}"
                                        aria-label="Reproducir video: ${cap.videoTitulo}">
                                        <img
                                            class="video-thumbnail absolute inset-0 h-full w-full object-cover"
                                            src="https://i.ytimg.com/vi/${cap.videoId}/hqdefault.jpg"
                                            alt=""
                                            loading="eager">
                                        <span class="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30">
                                            <span class="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600 shadow-lg transition-transform group-hover:scale-110">
                                                <svg aria-hidden="true" viewBox="0 0 24 24" class="h-8 w-8 fill-white">
                                                    <path d="M8 5v14l11-7z"></path>
                                                </svg>
                                            </span>
                                        </span>
                                    </button>
                                    <a href="https://www.youtube.com/watch?v=${cap.videoId}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900">
                                        <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                        Si el video no se reproduce, ábrelo en YouTube
                                    </a>
                                </div>
                            </div>
                        ` : ''}
                    </section>

                    <section id="capsula-preguntas" class="capsule-section">
                        <div class="capsule-section-heading">
                            <span class="capsule-section-number">03</span>
                            <div>
                                <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Comprueba lo aprendido</p>
                                <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Preguntas de repaso</h2>
                            </div>
                        </div>
                        <div class="space-y-4">
                            ${preguntasEjercicio.map((pregunta, preguntaIdx) => `
                                <div class="practice-question rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md sm:p-5">
                                    ${preguntasEjercicio.length > 1 ? `<p class="mb-2 inline-flex rounded-full bg-indigo-100 px-2.5 py-1 text-[11px] font-bold text-indigo-800">Pregunta ${preguntaIdx + 1}</p>` : ''}
                                    <p class="mb-4 text-sm font-bold leading-relaxed text-slate-800">${pregunta.pregunta}</p>
                                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                        ${pregunta.opciones.map((opcion, idx) => `
                                        <button type="button" data-question-index="${preguntaIdx}" data-option-index="${idx}" aria-describedby="capsule-feedback-${preguntaIdx}" class="practice-answer-option rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs leading-relaxed text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
                                                ${opcion}
                                            </button>
                                        `).join('')}
                                    </div>
                                    <div id="capsule-feedback-${preguntaIdx}" class="practice-answer-feedback mt-3 rounded-lg px-3 py-2 text-sm leading-relaxed" role="status" aria-live="polite" hidden></div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    ${cap.retoPractico ? `<div id="capsula-reto" class="capsule-section">${renderRetoPractico(cap.retoPractico)}</div>` : ''}
                    ${cap.actividadInteractiva ? `
                        <details class="capsule-solution rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                            <summary class="cursor-pointer text-sm font-bold text-emerald-950">
                                <i class="fas fa-circle-check mr-2 text-emerald-700" aria-hidden="true"></i>
                                Ver una posible solución
                            </summary>
                            <p class="mt-3 border-t border-emerald-200 pt-3 text-sm leading-relaxed text-slate-700">${cap.actividadInteractiva.solucion}</p>
                        </details>
                    ` : ''}

                    ${cap.referencias?.length ? `
                        <section id="capsula-referencias" class="capsule-section">
                            <div class="capsule-section-heading">
                                <span class="capsule-section-number"><i class="fas fa-book-open" aria-hidden="true"></i></span>
                                <div>
                                    <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Para seguir aprendiendo</p>
                                    <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Referencias</h2>
                                </div>
                            </div>
                            <ul class="space-y-2">
                                ${cap.referencias.map(referencia => `
                                    <li>
                                        <a href="${referencia.url}" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50">
                                            <span>${referencia.titulo}</span>
                                            <i class="fas fa-arrow-up-right-from-square shrink-0 text-xs text-indigo-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true"></i>
                                        </a>
                                    </li>
                                `).join('')}
                            </ul>
                        </section>
                    ` : ''}

                    ${cap.ideasClave?.length || cap.retoAplicacion ? `
                        <section class="capsule-section capsule-takeaways rounded-2xl border border-violet-200 bg-violet-50 p-5 sm:p-6">
                            <div class="mb-4 flex items-center gap-3">
                                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-700 text-white"><i class="fas fa-lightbulb" aria-hidden="true"></i></span>
                                <div>
                                    <p class="text-[11px] font-bold uppercase tracking-wider text-violet-800">Cierre de repaso</p>
                                    <h2 class="text-lg font-bold text-slate-900">Ideas clave</h2>
                                </div>
                            </div>
                            ${cap.ideasClave?.length ? `
                                <ul class="space-y-2">
                                    ${cap.ideasClave.map(idea => `<li class="flex gap-2 text-sm leading-relaxed text-slate-700"><i class="fas fa-check mt-1 text-violet-700" aria-hidden="true"></i><span>${idea}</span></li>`).join('')}
                                </ul>
                            ` : ''}
                            ${cap.retoAplicacion ? `
                                <div class="mt-5 rounded-xl border border-violet-200 bg-white p-4">
                                    <p class="text-sm font-bold text-violet-950">Ponlo en práctica</p>
                                    <p class="mt-2 text-sm leading-relaxed text-slate-700">${cap.retoAplicacion.pregunta}</p>
                                    <details class="mt-3 border-t border-slate-100 pt-3">
                                        <summary class="cursor-pointer text-xs font-semibold text-violet-800">Ver una posible respuesta</summary>
                                        <p class="mt-2 text-sm leading-relaxed text-slate-600">${cap.retoAplicacion.respuesta}</p>
                                    </details>
                                </div>
                            ` : ''}
                        </section>
                    ` : ''}
                </div>
            </div>
        </div>
        `;
    } else {
        contenedor.innerHTML = renderDetalleCapsulaAnterior(cap, preguntasEjercicio);
    }
    if (IDS_CAPSULAS_REDISSENADAS.has(cap.id)) {
        activarRetroalimentacionPreguntas(contenedor, preguntasEjercicio, cap);
        prepararImagenesCapsula(contenedor, cap);
    }
    activarRetoPractico(contenedor);
    contenedor.querySelectorAll('.video-preview').forEach(boton => {
        boton.addEventListener('click', () => {
            const videoId = boton.dataset.videoId;
            const videoTitle = boton.dataset.videoTitle;

            if (!videoId || !videoTitle) {
                console.error("Faltan los datos necesarios para reproducir el video.");
                return;
            }

            const reproductor = document.createElement('iframe');
            reproductor.className = "w-full max-w-3xl rounded-xl border border-slate-200";
            reproductor.style.aspectRatio = "16 / 9";
            reproductor.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&playsinline=1`;
            reproductor.title = videoTitle;
            reproductor.loading = "lazy";
            reproductor.referrerPolicy = "strict-origin-when-cross-origin";
            reproductor.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
            reproductor.allowFullscreen = true;
            boton.replaceWith(reproductor);
        });
    });
    activarImagenesAmpliables(contenedor);
    navegarA('capsula');
}

function activarRetroalimentacionPreguntas(contenedor, preguntasEjercicio, cap) {
    contenedor.querySelectorAll('.practice-answer-option').forEach(boton => {
        boton.addEventListener('click', () => {
            const preguntaIndex = Number(boton.dataset.questionIndex);
            const opcionIndex = Number(boton.dataset.optionIndex);
            const pregunta = preguntasEjercicio[preguntaIndex];
            const tarjeta = boton.closest('.practice-question');
            const panel = tarjeta?.querySelector('.practice-answer-feedback');

            if (!pregunta || !panel || !Number.isInteger(opcionIndex)) {
                console.error('No se pudo asociar la respuesta seleccionada con su pregunta.');
                return;
            }

            const esCorrecta = opcionIndex === pregunta.respuestaCorrecta;
            const mensaje = esCorrecta
                ? pregunta.retroalimentacionCorrecta || cap.retroalimentacionCorrecta || '¡Respuesta correcta!'
                : pregunta.retroalimentacionIncorrecta || cap.retroalimentacionIncorrecta || 'Respuesta incorrecta. Revisa la explicación e inténtalo de nuevo.';

            tarjeta.querySelectorAll('.practice-answer-option').forEach(opcion => {
                opcion.classList.remove('practice-answer--correct', 'practice-answer--incorrect');
            });
            boton.classList.add(esCorrecta ? 'practice-answer--correct' : 'practice-answer--incorrect');
            panel.textContent = mensaje;
            panel.hidden = false;
            panel.classList.toggle('practice-feedback--success', esCorrecta);
            panel.classList.toggle('practice-feedback--error', !esCorrecta);
        });
    });
}

function prepararImagenesCapsula(contenedor, cap) {
    contenedor.querySelectorAll('.capsule-resource img').forEach(imagen => {
        imagen.loading = 'lazy';
        imagen.decoding = 'async';

        const mostrarAviso = () => {
            if (!imagen.isConnected) return;
            const aviso = document.createElement('div');
            aviso.className = 'capsule-image-fallback';
            aviso.setAttribute('role', 'img');
            aviso.setAttribute('aria-label', `Imagen no disponible: ${imagen.alt || cap.titulo}`);
            aviso.textContent = `No se pudo cargar el recurso visual de ${cap.titulo}.`;
            imagen.replaceWith(aviso);
            console.error(`No se pudo cargar la imagen de la cápsula "${cap.titulo}": ${imagen.currentSrc || imagen.src}`);
        };

        imagen.addEventListener('error', mostrarAviso, { once: true });
        if (imagen.complete && imagen.naturalWidth === 0) mostrarAviso();
    });
}

function renderDetalleCapsulaAnterior(cap, preguntasEjercicio) {
    return `
        <div class="text-white p-6 border-b-4 border-dorado-500" style="background-color: #630037;">
            <span class="text-xs font-bold text-amber-300 uppercase tracking-wider">${cap.area}</span>
            <h2 class="text-2xl font-bold mt-1">${cap.titulo}</h2>
            <p class="text-xs text-vino-200 mt-2">Validado por la Academia UNRC | Nivel ${cap.nivel} • ${cap.duracion}</p>
        </div>
        <div class="p-6 sm:p-8 space-y-8">
            <div class="space-y-2">
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">1</span>
                    Explicación Breve
                </h3>
                <p class="text-sm text-slate-700 leading-relaxed pl-8">${cap.explicacion}</p>
            </div>

            <div class="space-y-2">
                <h3 class="text-base font-bold text-vino-900 flex items-center mb-3">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">2</span>
                    Recurso Multimedia / Interactivo
                </h3>
                <div class="pl-8">${cap.recursoHtml}</div>
                ${cap.videoId ? `
                    <div class="pl-8 space-y-2">
                        <p class="text-sm font-semibold text-slate-800">Video complementario en español: ${cap.videoTitulo}</p>
                        <div class="w-full max-w-3xl">
                            <button
                                type="button"
                                class="video-preview group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                style="aspect-ratio: 16 / 9;"
                                data-video-id="${cap.videoId}"
                                data-video-title="${cap.videoTitulo}"
                                aria-label="Reproducir video: ${cap.videoTitulo}">
                                <img
                                    class="video-thumbnail absolute inset-0 h-full w-full object-cover"
                                    src="https://i.ytimg.com/vi/${cap.videoId}/hqdefault.jpg"
                                    alt=""
                                    loading="eager">
                                <span class="absolute inset-0 flex items-center justify-center bg-transparent transition-colors group-hover:bg-black/10">
                                    <span class="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600 shadow-lg transition-transform group-hover:scale-110">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-8 w-8 fill-white">
                                            <path d="M8 5v14l11-7z"></path>
                                        </svg>
                                    </span>
                                </span>
                            </button>
                        </div>
                        <a href="https://www.youtube.com/watch?v=${cap.videoId}" target="_blank" rel="noopener noreferrer" class="inline-block text-sm text-blue-700 underline hover:text-blue-900">
                            Si el video no se reproduce, ábrelo en YouTube
                        </a>
                    </div>
                ` : ''}
            </div>

            <div class="space-y-3">
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">3</span>
                    Ejercicio Práctico
                </h3>
                <div class="pl-8 bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    ${preguntasEjercicio.map((pregunta, preguntaIdx) => `
                        <div>
                            ${preguntasEjercicio.length > 1 ? `<p class="mb-2 text-xs font-bold text-vino-800">Pregunta ${preguntaIdx + 1}</p>` : ''}
                            <p class="text-xs font-bold text-slate-800">${pregunta.pregunta}</p>
                            <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                ${pregunta.opciones.map((opcion, idx) => `
                                    <button onclick="evaluarRespuesta(${idx === pregunta.respuestaCorrecta})" class="text-left p-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 transition text-slate-700">
                                        ${opcion}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            ${cap.actividadInteractiva ? `
                <div class="space-y-3">
                    <h3 class="text-base font-bold text-vino-900">Reto práctico</h3>
                    <div class="pl-8 space-y-3">
                        <p class="text-sm text-slate-700 leading-relaxed">${cap.actividadInteractiva.instrucciones}</p>
                        <details class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                            <summary class="cursor-pointer text-sm font-semibold text-blue-900">
                                Ver una posible solución
                            </summary>
                            <p class="mt-3 text-sm text-slate-700 leading-relaxed">${cap.actividadInteractiva.solucion}</p>
                        </details>
                    </div>
                </div>
            ` : ''}

            ${cap.referencias?.length ? `
                <div class="space-y-3">
                    <h3 class="text-base font-bold text-vino-900">Referencias bibliográficas</h3>
                    <ul class="pl-8 list-disc space-y-2 text-sm text-slate-700">
                        ${cap.referencias.map(referencia => `
                            <li>
                                <a href="${referencia.url}" target="_blank" rel="noopener noreferrer" class="text-blue-700 underline hover:text-blue-900">
                                    ${referencia.titulo}
                                </a>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            ` : ''}
        </div>
    `;
}

function evaluarRespuesta(esCorrecta) {
    if(esCorrecta) {
        alert("¡Respuesta Correcta! Has completado el ejercicio con éxito.");
    } else {
        alert("Respuesta incorrecta. Revisa el contenido explicativo e inténtalo de nuevo.");
    }
}

function ejecutarBusquedaCentral() {
    const selectArea = document.getElementById('filtroAreaSelect');
    const selectFormato = document.getElementById('filtroFormatoSelect');
    if(selectArea) selectArea.value = 'Todas';
    if(selectFormato) selectFormato.value = 'Todos';

    navegarA('catalogo');
}

function buscarHero(e) {
    if(e.key === 'Enter') {
        ejecutarBusquedaCentral();
    }
}

function buscarHeader(e) {
    if(e.key === 'Enter') {
        const val = document.getElementById('busquedaHeader').value;
        const central = document.getElementById('busquedaCentral');
        if(central) central.value = val;
        ejecutarBusquedaCentral();
    }
}

function buscarEtiqueta(tag) {
    const central = document.getElementById('busquedaCentral');
    if(central) central.value = tag;
    ejecutarBusquedaCentral();
}

window.onload = function() {
    if(new URLSearchParams(window.location.search).get('area') === 'sociales') {
        filtrarPorArea('Humanidades, ciencias sociales y formación ética');
        return;
    }
    filtrarCapsulas();
};
const visorImagen = document.getElementById('visorImagen');
const imagenAmpliada = document.getElementById('imagenAmpliada');

function abrirImagenAmpliada(imagen) {
    imagenAmpliada.src = imagen.currentSrc || imagen.src;
    imagenAmpliada.alt = imagen.alt || 'Imagen de la cápsula';

    imagen.focus();
    visorImagen.showModal();
    document.body.classList.add('visor-abierto');
}

function activarImagenesAmpliables(contenedor) {
    contenedor.querySelectorAll('img:not(.video-thumbnail)').forEach(imagen => {
        imagen.classList.add('imagen-ampliable');
        imagen.tabIndex = 0;
        imagen.setAttribute('role', 'button');
        imagen.setAttribute(
            'aria-label',
            `Ampliar: ${imagen.alt || 'imagen de la cápsula'}`
        );

        imagen.addEventListener('click', () => {
            abrirImagenAmpliada(imagen);
        });

        imagen.addEventListener('keydown', evento => {
            if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                abrirImagenAmpliada(imagen);
            }
        });
    });
}

visorImagen.addEventListener('close', () => {
    document.body.classList.remove('visor-abierto');
});
