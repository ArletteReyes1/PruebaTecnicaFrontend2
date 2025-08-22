//botones 
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
//Radios Posibles respuestas
const radioPregunta0 = document.getElementById("radioPregunta0");
const radioPregunta1 = document.getElementById("radioPregunta1");
const radioPregunta2 = document.getElementById("radioPregunta2");
const radioPregunta3 = document.getElementById("radioPregunta3");
//contador preguntas
const contadorPreguntas = document.getElementById("contadorPreguntas");
let preguntaActual=0; 

//Funcion boton
btnAnterior.addEventListener("click", (event) => {
  event.preventDefault();
  if (preguntaActual > 0) {
    preguntaActual--;
    mostrarPregunta(preguntaActual);
  }
});

btnSiguiente.addEventListener("click", (event) => {
  event.preventDefault();
  if (preguntaActual < preguntas.length - 1) {
    preguntaActual++;
    mostrarPregunta(preguntaActual);
  }
});

//Arreglo de preguntas
const preguntas = [
    {
        "contador": 1,
        "pregunta": "¿Cuál es la raiz cuadrada de 25?",
        "opciones": ["5", "20", "25 no tiene raíz cuadrada", "2"],
        "respuesta correcta": "5"
    },
    {
        "contador": 2,
        "pregunta": "¿Cuál es la raiz cuadrada de 64?",
        "opciones": ["16", "32", "8", "12"],
        "respuesta correcta": "8"
    },

     {
        "contador": 3,
        "pregunta": "¿Cuánto es 9 - 4?",
        "opciones": ["3", "4", "5", "6"],
        "respuesta correcta": "5"
    },
     {
        "contador": 4,
        "pregunta": "¿Cuál es el siguiente número después de 29?",
        "opciones": ["28", "30", "31", "32"],
        "respuesta correcta": "30"
    },
     {
        "contador": 5,
        "pregunta": "¿Cuánto es 3 × 5?",
        "opciones": ["8", "12", "15", "18"],
        "respuesta correcta": "15"
    },
    {
        "contador": 6,
        "pregunta": "¿CQué operacion se esta llevando a cabo en: 5*6*2?",
        "opciones": ["Multiplicación", "División", "Resta", "Potencia"],
        "respuesta correcta": "Multiplicación"
    },
    {
        "contador": 7,
        "pregunta": "Si un número multiplicado por 6 da 54, ¿cuál es el número?",
        "opciones": ["6", "7", "8", "9"],
        "respuesta correcta": "8"
    },
    {
        "contador": 8,
        "pregunta": "Si un producto cuesta $80 y tiene un 10% de descuento, ¿cuánto pagarás?",
        "opciones": ["70", "72", "74", "75"],
        "respuesta correcta": "72"
    },
    {
        "contador": 9,
        "pregunta": "Resuelve: (15 - 3) × 2",
        "opciones": ["20", "22", "24", "26"],
        "respuesta correcta": "22"
    },
    {
        "contador": 10,
        "pregunta": "¿Cuánto es 45 ÷ 9?",
        "opciones": ["4", "5", "6", "7"],
        "respuesta correcta": "5"
    },
]