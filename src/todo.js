// CREAR TAREAS
export function crearTarea(titulo, descripcion, fecha, prioridad) {
    // objeto literal
    return {
        id: crypto.randomUUID(),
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