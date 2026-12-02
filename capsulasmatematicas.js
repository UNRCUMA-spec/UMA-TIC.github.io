const capsulaMatematicas = {
    id: 3,
    titulo: "Derivadas por Definición e Interpretación Geométrica",
    area: "Matemáticas y ciencias básicas",
    duracion: "8 min",
    nivel: "Intermedio",
    formato: "Quiz",
    tags: ["Cálculo", "Funciones", "Matemáticas"],
    explicacion: "Comprende el concepto de la derivada como la razón de cambio instantánea y la pendiente de la recta tangente a una curva en un punto determinado.",
    recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center">
        <i class="fas fa-square-root-variable text-5xl text-amber-700 mb-3"></i>
        <h4 class="font-bold text-slate-800 text-base">Fórmula del Límite de Fermat</h4>
        <p class="font-serif text-lg font-bold text-vino-900 my-3">f'(x) = lim <sub>h → 0</sub> [f(x + h) - f(x)] / h</p>
    </div>`,
    ejercicioPregunta: "Geométricamente, ¿qué representa la derivada de una función en un punto?",
    opciones: ["El área bajo la curva", "La pendiente de la recta tangente", "El valor máximo de la función", "El eje de simetría"],
    respuestaCorrecta: 1
};

const capsulaSistemaBinario = {
    "id": 202,
    "titulo": "Sistema binario",
    "area": "Matemáticas y ciencias básicas",
    "duracion": "8 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Binario",
        "Bits",
        "Matemáticas",
        "Computación"
    ],
    "explicacion": "Una computadora solo distingue dos estados, encendido y apagado, que se escriben como 1 y 0. Por eso toda la información que procesa, desde un número hasta una imagen, se representa con el sistema binario.\n\nLa cápsula explica que cada posición de un número binario vale una potencia de 2 y muestra dos formas de convertir: sumar los pesos de las posiciones con 1 para pasar de binario a decimal, y dividir entre 2 de forma sucesiva para pasar de decimal a binario.\n\nCierra con un ejercicio de arrastrar y soltar para relacionar valores decimales con su forma binaria. Sirve como base para entender memoria, direcciones de red y representación de datos.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_matematicas/sistemabinario.png\" alt=\"Infografía sobre el sistema binario\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "¿Cuál es el número 13 escrito en binario?",
    "opciones": [
        "1011",
        "1101",
        "1110",
        "1001"
    ],
    "respuestaCorrecta": 1,
    "imagenPortada": "recursos-visuales/portadas/portada-sistema-binario.png",
    "imagenAlt": "Ocho bits con el valor de cada posición como potencia de 2",
    "practicaUrl": "recursos-visuales/visuales_caps_matematicas/sistema-binario.html",
    "referencias": [
        "Andrade Hernández, E. (2011). <i>Sistemas de numeración</i> [Material de clase]. Universidad Autónoma del Estado de Hidalgo. <a href=\"https://www.uaeh.edu.mx/docencia/P_Presentaciones/huejutla/sistemas/teoria_comuni/sistemas.pdf\" target=\"_blank\" rel=\"noopener\">https://www.uaeh.edu.mx/docencia/P_Presentaciones/huejutla/sistemas/teoria_comuni/sistemas.pdf</a>",
        "Universidad Politécnica de Madrid. (s. f.). <i>Codificación: binario y decimal: conversión</i>. <a href=\"https://cooperativo.liti.digym.upm.es/wp-content/uploads/2023/12/Binario-y-decimal_conversion.pdf\" target=\"_blank\" rel=\"noopener\">https://cooperativo.liti.digym.upm.es/wp-content/uploads/2023/12/Binario-y-decimal_conversion.pdf</a>"
    ]
};

const capsulaReglaDeTres = {
    "id": 207,
    "titulo": "Regla de tres en la vida digital",
    "area": "Matemáticas y ciencias básicas",
    "duracion": "8 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Regla de tres",
        "Proporcionalidad",
        "Matemáticas"
    ],
    "explicacion": "En la vida digital aparecen proporciones todo el tiempo: cuánto pesan varias fotos, cuánto tarda una descarga, cuánto cuesta un plan de datos. La regla de tres permite encontrar un valor desconocido cuando se conocen otros tres que están relacionados.\n\nLa cápsula distingue la regla de tres directa, donde si una cantidad aumenta la otra también, de la inversa, donde si una aumenta la otra disminuye. Incluye ejemplos con archivos, datos y tiempo, y una calculadora para probar casos propios.\n\nAl final hay un ejercicio de arrastrar y soltar para relacionar cada resultado con su problema. Es una herramienta básica de Matemáticas para resolver cálculos cotidianos sin fórmulas complicadas.",
    "recursoHtml": "<img src=\"recursos-visuales/visuales_caps_matematicas/reglatres.png\" alt=\"Infografía sobre la regla de tres directa e inversa\" class=\"w-full rounded-xl border border-slate-200\">",
    "ejercicioPregunta": "Si 5 fotos pesan 20 MB, ¿cuánto pesan 12 fotos?",
    "opciones": [
        "40 MB",
        "48 MB",
        "60 MB",
        "100 MB"
    ],
    "respuestaCorrecta": 1,
    "imagenPortada": "recursos-visuales/portadas/portada-regla-de-tres.png",
    "imagenAlt": "Esquema de una proporción: 5 fotos son 20 MB, 12 fotos son x",
    "practicaUrl": "recursos-visuales/visuales_caps_matematicas/regla-de-tres.html",
    "referencias": [
        "Builes Grisales, J. D. (s. f.). <i>La magia de la regla de tres</i>. Institución Universitaria Pascual Bravo. <a href=\"https://prometeo.matem.unam.mx/recursos/VariosNiveles/iCartesiLibri/pdfs/La_Magia_de_la_Regla_de_Tres.pdf\" target=\"_blank\" rel=\"noopener\">https://prometeo.matem.unam.mx/recursos/VariosNiveles/iCartesiLibri/pdfs/La_Magia_de_la_Regla_de_Tres.pdf</a>",
        "Secretaría de Educación Pública. (s. f.). <i>¿Qué es la proporcionalidad directa?</i> [Ficha de 5.º de primaria, campo formativo Saberes y pensamiento científico]. <a href=\"https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/07/Fichero_5%C2%B0_%C2%BFQue-es-la-proporcionalidad-directa_.pdf\" target=\"_blank\" rel=\"noopener\">https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/07/Fichero_5%C2%B0_%C2%BFQue-es-la-proporcionalidad-directa_.pdf</a>"
    ]
};

