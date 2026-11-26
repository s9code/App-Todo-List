// IMPORTACIONES
import "./styles.css";
import { crearTarea, modificarPrioridad } from "./todo.js";
import { crearProyecto } from "./projects.js";

// CREAR ELEMENTOS DE UNA TAREA
const tareaUno = crearTarea("libro", "Cioran", "20.20.1999", "alta");
const tareaDos = crearTarea("Comprar", "Comida", "20.20.1999", "alta");
const tareaTres = crearTarea("Comprar", "Juego", "20.20.1999", "alta");
const tareaCuatro = crearTarea("Almanaque", "Juego", "20.20.1999", "alta");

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
agregarTareaAproyecto(proyectoPrincipal, tareaCuatro);
agregarTareaAproyecto(proyectoSecundario, tareaDos);
agregarTareaAproyecto(proyectoSecundario, tareaTres);

// BORRAR TAREAS DE PROYECTOS
    // primero buscar el nombre de la tarea
    // luego borrarla
function borrarTareaDeProyecto(proyecto, nombre) {
   const posicion = proyecto.tareas.findIndex(buscar => buscar.titulo === nombre);

   if (posicion !== -1) {
    proyecto.tareas.splice(posicion, 1)
   };
}

borrarTareaDeProyecto(proyectoPrincipal, "Almanaque");



// SALIDA A CONSOLA
console.log(proyectoPrincipal);
console.log(proyectoSecundario);