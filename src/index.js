// IMPORTACIONES
import "./styles.css";
import "./dom.js"
import { crearTarea, modificarPrioridad, borrarTareaDeProyecto } from "./todo.js";
import { crearProyecto, agregarTareaAproyecto, modificarProyecto, borrarProyecto } from "./projects.js";

// CREACIÓN DE DATOS DE PRUEBA
// --------------------------
// Tareas
const tareaUno = crearTarea("libro", "Cioran", "20.20.1999", "alta");
const tareaDos = crearTarea("Comprar", "Comida", "20.20.1999", "alta");
const tareaTres = crearTarea("Comprar", "Juego", "20.20.1999", "alta");
const tareaCuatro = crearTarea("Almanaque", "Juego", "20.20.1999", "alta");

// Almacenar proyectos
const proyectos = [];

// Proyectos
export const proyectoPrincipal = crearProyecto("Proyecto Principal");
const proyectoSecundario = crearProyecto("Proyecto Segundo");
const proyectoTercero = crearProyecto("Proyecto Tercero");
// --------------------------


// ASIGNACIÓN DE TAREAS A PROYECTOS
// --------------------------

// Agregar proyectos al array proyectos
proyectos.push(proyectoPrincipal);
proyectos.push(proyectoSecundario);
proyectos.push(proyectoTercero);

// Agregar tareas a proyectos
agregarTareaAproyecto(proyectoPrincipal, tareaUno);
agregarTareaAproyecto(proyectoPrincipal, tareaCuatro);
agregarTareaAproyecto(proyectoSecundario, tareaDos);
agregarTareaAproyecto(proyectoSecundario, tareaTres);
// --------------------------


// MODIFICACIONES DE PRUEBA
// --------------------------

// Modificar nombre de un proyecto
modificarProyecto(proyectoPrincipal, "Proyecto General");

// Modificar prioridad de una tarea
modificarPrioridad(tareaTres, "baja");
// --------------------------


// ELIMINACIONES DE PRUEBA
// --------------------------

// Borrar un proyecto
borrarProyecto(proyectos, proyectoTercero.id);

// Borrar tareas de un proyecto
borrarTareaDeProyecto(proyectoPrincipal, tareaUno.id);
// --------------------------


// RESULTADO
console.log(proyectos)
// --------------------------