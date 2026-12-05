import { crearTarea } from "./todo.js";
import { borrarTareaDeProyecto, modificarTarea } from "./todo.js";
import { agregarTareaAproyecto } from "./projects.js";

const contenedorPrincipal = document.querySelector(".proyecto-principal");

// Se encanrga de gestionar la creacion de tareas
export function configurarFormulario(proyecto) {

    const formulario = document.querySelector("#formulario-tarea");
    const titulo = document.querySelector("#titulo");
    const descripcion = document.querySelector("#descripcion");
    const fecha = document.querySelector("#fecha");

    const tituloProyecto = document.createElement("h1");
    contenedorPrincipal.appendChild(tituloProyecto);
    tituloProyecto.textContent = proyecto.nombre;

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const prioridad = document.querySelector('input[name="prioridad"]:checked');

        const nuevaTarea = crearTarea(titulo.value, descripcion.value, fecha.value, prioridad.value);

        const contenedorTarea = document.createElement("div");
        contenedorPrincipal.appendChild(contenedorTarea);

        const tituloTarea = document.createElement("h2");
        contenedorTarea.appendChild(tituloTarea);
        tituloTarea.textContent = `titulo: ${nuevaTarea.titulo}`;

        const descripcionTarea = document.createElement("p");
        contenedorTarea.appendChild(descripcionTarea);
        descripcionTarea.textContent = `Descripcion: ${nuevaTarea.descripcion}`;

        const fechaTarea = document.createElement("p");
        contenedorTarea.appendChild(fechaTarea);
        fechaTarea.textContent = `Fecha: ${nuevaTarea.fecha}`;

        const prioridadTarea = document.createElement("p");
        contenedorTarea.appendChild(prioridadTarea);
        prioridadTarea.textContent = `Prioridad: ${nuevaTarea.prioridad}`;

        const botonEliminar = document.createElement("button");
        contenedorTarea.appendChild(botonEliminar);
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {
            borrarTareaDeProyecto(proyecto, nuevaTarea.id);
            contenedorTarea.remove();
            
        })

        const botonEditar = document.createElement("button");
        contenedorTarea.appendChild(botonEditar);
        botonEditar.textContent = "Editar Tarea";

        botonEditar.addEventListener("click", () => {
            const tituloEditado = document.createElement("input");
            tituloEditado.type = "text";
            tituloTarea.replaceWith(tituloEditado);
            tituloEditado.value = nuevaTarea.titulo;

            const descripcionEditado = document.createElement("input");
            descripcionEditado.type = "text";
            descripcionTarea.replaceWith(descripcionEditado);
            descripcionEditado.value = nuevaTarea.descripcion;

            const fechaEditado = document.createElement("input");
            fechaEditado.type = "date";
            fechaTarea.replaceWith(fechaEditado);
            fechaEditado.value = nuevaTarea.fecha;

            const prioridadEditado = document.createElement("input");
            prioridadEditado.type = "radio";
            prioridadTarea.replaceWith(prioridadEditado);
            prioridadEditado.value = nuevaTarea.prioridad;

            const botonGuardar = document.createElement("button");
            contenedorTarea.appendChild(botonGuardar);
            botonGuardar.textContent = "Guardar";

            const botonCancelar = document.createElement("button");
            contenedorTarea.appendChild(botonCancelar);
            botonCancelar.textContent = "Cancelar";

            botonEliminar.style.display = 'none';
            botonEditar.style.display = 'none';
        })

        agregarTareaAproyecto(proyecto, nuevaTarea);

    })
}


