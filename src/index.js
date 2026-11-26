// IMPORTACIONES
import "./styles.css";
import { crearTarea, modificarPrioridad } from "./todo.js";
import { crearProyecto } from "./projects.js";

// CREAR ELEMENTOS DE UNA TAREA
const tareaUno = crearTarea("libro", "Cioran", "20.20.1999", "alta");
const tareaDos = crearTarea("Comprar", "Comida", "20.20.1999", "alta");
const tareaTrea = crearTarea("Comprar", "Juego", "20.20.1999", "alta");

// MODIFICAR PRIORIDAD DE UNA TAREA

modificarPrioridad(tareaUno, "baja");

// CREAR UN PROYECTO
const proyectoPrincipal = crearProyecto("Proyecto Principal");
const proyectoSecundario = crearProyecto("Proyecto Secundario");

// AGREGAR TAREAS A PROYECTOS
function agregarTareaAproyecto(proyecto, tarea) {
    proyecto.tareas.push(tarea);
}

agregarTareaAproyecto(proyectoPrincipal, tareaUno);
agregarTareaAproyecto(proyectoSecundario, tareaDos);
agregarTareaAproyecto(proyectoSecundario, tareaTrea);


// SALIDA A CONSOLA
console.log(proyectoPrincipal);
console.log(proyectoSecundario);