// CREAR TAREAS
export function crearTarea(titulo, descripcion, fecha, prioridad) {
    // objeto literal
    return {
        id: crypto.randomUUID(),
        titulo,
        descripcion,
        fecha,
        prioridad,
        completada: false
     };
}

export function modificarTarea(tarea, nuevoTitulo, nuevaDescripcion, nuevaFecha, nuevaPrioridad) {
    tarea.titulo = nuevoTitulo;
    tarea.descripcion = nuevaDescripcion;
    tarea.fecha = nuevaFecha
    tarea.prioridad = nuevaPrioridad;

}

// BORRAR TAREAS DE PROYECTOS
export function borrarTareaDeProyecto(proyecto, id) {
   const posicion = proyecto.tareas.findIndex(tarea => tarea.id === id);

   if (posicion !== -1) {
    proyecto.tareas.splice(posicion, 1);

   };
}

export function modificarEstadoTarea(tarea) {
    tarea.completada = !tarea.completada
}