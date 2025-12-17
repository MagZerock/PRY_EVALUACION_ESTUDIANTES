// Arreglo de notas
var notas = [8, 4, 8, 6, 9, 9, 5, 7, 9, 10, 8, 9, 6, 4, 3, 10];

let suma = 0;
let aprobados_num = 0;
let supletorio_num = 0;
let reprobados_num = 0;

// Elementos HTML
var total_estudiantes = document.getElementById("total_estudiantes");
var aprobados = document.getElementById("aprobados");
var supletorio = document.getElementById("supletorio");
var reprobados = document.getElementById("reprobados");
var promedio = document.getElementById("promedio");
var estadoElemento = document.getElementById("estado");


// Recorrer el arreglo
for (let i = 0; i < notas.length; i++) {
    let nota = notas[i];
    suma += nota;

    if (nota >= 7) {
        aprobados_num++;
    } else if (nota >= 5) {
        supletorio_num++;
    } else {
        reprobados_num++;
    }
}

// Calcular promedio
let promedio_num = suma / notas.length;

// Estado del curso
if (promedio_num >= 7) {
    estadoElemento.textContent = "APROBADO";
    estadoElemento.classList.add("text-success");
} else {
    estadoElemento.textContent = "EN RIESGO";
    estadoElemento.classList.add("text-danger");
}

// Mostrar resultados
total_estudiantes.innerHTML = notas.length;
aprobados.innerHTML = aprobados_num;
supletorio.innerHTML = supletorio_num;
reprobados.innerHTML = reprobados_num;
promedio.innerHTML = promedio_num.toFixed(2);