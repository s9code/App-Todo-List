import { crearTarea } from "./todo.js";
import { proyectoPrincipal } from "./index.js";

const formulario = document.querySelector("#formulario-tarea");

const titulo = document.querySelector("#titulo");
const descripcion = document.querySelector("#descripcion");
const fecha = document.querySelector("#fecha");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const prioridad = document.querySelector('input[name="prioridad"]:checked');

    console.log(crearTarea(titulo.value, descripcion.value, fecha.value, prioridad.value));
})

export function configurarProyecto(proyecto) {


    formulario.addEventListener("submit", (e) => {
    e.preventDefault();


    console.log(proyecto.name);
    })

}


