// CREAR TAREAS
export function crearTarea(titulo, descripcion, fecha, prioridad) {
    // objeto literal
    return {
        titulo,
        descripcion,
        fecha,
        prioridad
     };
}

// MODIFICAR UNA PROPIEDAD DE LA TAREA
export function modificarPrioridad(tarea, nuevaPrioridad) {
    tarea.prioridad = nuevaPrioridad;
}

// borrar tarea