// CREAR PROYECTOS
export function crearProyecto(nombre) {
    return {
        id: crypto.randomUUID(),
        nombre,
        tareas : []
    }
}

// AGREGAR TAREAS A PROYECTOS
export function agregarTareaAproyecto(proyecto, tarea) {
    proyecto.tareas.push(tarea);
}

// MODIFICAR NOMBRE DEL PROYECTO
export function modificarProyecto(proyecto, nuevoNombre) {
    proyecto.nombre = nuevoNombre;
}

// BORRAR UN PROYECTO
export function borrarProyecto(arrayProyectos, id) {
    const posicion = arrayProyectos.findIndex(proyectos => proyectos.id === id);

    if (posicion !== -1) {
        arrayProyectos.splice(posicion, 1);
    };
}