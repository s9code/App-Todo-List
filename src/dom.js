import { crearTarea } from "./todo.js";
import { borrarTareaDeProyecto, modificarTarea, modificarEstadoTarea } from "./todo.js";
import { crearProyecto, agregarTareaAproyecto, modificarProyecto, borrarProyecto } from "./projects.js";

const contenedorPrincipal = document.querySelector(".proyecto-principal");
const contenedorProyectos = document.querySelector(".contenedor-proyectos");

const botonTareas = document.querySelector("#boton-tarea");
const modalTareas = document.querySelector("#dialogTareas");
const cancelButton = document.getElementById("cancel");

// Se encanrga de gestionar la creacion de tareas
export function configurarFormulario(proyecto) {

    const formulario = document.querySelector("#formulario-tarea");
    const titulo = document.querySelector("#titulo");
    const descripcion = document.querySelector("#descripcion");
    const fecha = document.querySelector("#fecha");

    const tituloProyecto = document.createElement("h1");
    contenedorPrincipal.appendChild(tituloProyecto);
    tituloProyecto.textContent = proyecto.nombre;

    botonTareas.addEventListener("click", () => {
        proyectoActivo = proyecto;
        contenedorActivo = contenedorPrincipal;
        modalTareas.showModal();
    })

    cancelButton.addEventListener("click", function () {
        modalTareas.close();
    });

    // FORMULARIO TAREAS

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        if(titulo.value.trim() === "") {
            titulo.setCustomValidity("No se permite crear nombres en blanco");
            titulo.reportValidity();
            return;
        }

        if(descripcion.value.trim() === "") {
            descripcion.setCustomValidity("No se permite crear descripciones en blanco");
            descripcion.reportValidity();
            return;
        }

        const prioridad = document.querySelector('input[name="prioridad"]:checked');

        const nuevaTarea = crearTarea(titulo.value, descripcion.value, fecha.value, prioridad.value);

        const proyectoDeLaTarea = proyectoActivo;

        const contenedorTarea = document.createElement("div");
        contenedorActivo.appendChild(contenedorTarea);

        const contenedorContenido = document.createElement("div");
        contenedorTarea.appendChild(contenedorContenido);

        const contenedorBotones = document.createElement("div");
        contenedorTarea.appendChild(contenedorBotones);

        let tituloTarea = document.createElement("h2");
        contenedorContenido.appendChild(tituloTarea);
        tituloTarea.textContent = `titulo: ${nuevaTarea.titulo}`;

        let descripcionTarea = document.createElement("p");
        contenedorContenido.appendChild(descripcionTarea);
        descripcionTarea.textContent = `Descripción: ${nuevaTarea.descripcion}`;

        let fechaTarea = document.createElement("p");
        contenedorContenido.appendChild(fechaTarea);
        fechaTarea.textContent = `Fecha: ${nuevaTarea.fecha}`;

        let prioridadTarea = document.createElement("p");
        contenedorContenido.appendChild(prioridadTarea);
        prioridadTarea.textContent = `Prioridad: ${nuevaTarea.prioridad}`;

        formulario.reset();

        modalTareas.close();

        // CHECKBOX CAMBIAR ESTADO DE LA TAREA

        const botonCheckBox = document.createElement("input");
        botonCheckBox.type = "checkbox";
        contenedorBotones.appendChild(botonCheckBox)

        botonCheckBox.addEventListener("change", () => {
            modificarEstadoTarea(nuevaTarea)
            console.log(nuevaTarea.completada)
        })

        // BOTON ELIMINAR-------------

        const botonEliminar = document.createElement("button");
        contenedorBotones.appendChild(botonEliminar);
        botonEliminar.textContent = "Eliminar Tarea";

        botonEliminar.addEventListener("click", () => {
            borrarTareaDeProyecto(proyectoDeLaTarea, nuevaTarea.id);
            contenedorTarea.remove();
            
        })

        // BOTON EDITAR -------------

        const botonEditar = document.createElement("button");
        contenedorBotones.appendChild(botonEditar);
        botonEditar.textContent = "Editar Tarea";

        botonEditar.addEventListener("click", () => {

            // TITULO -------------------------------------------
            
            const contenedorTituloEditado = document.createElement("div");
            contenedorContenido.appendChild(contenedorTituloEditado);

            const tituloEditado = document.createElement("input");
            tituloEditado.type = "text";
            tituloTarea.replaceWith(tituloEditado);
            tituloEditado.value = nuevaTarea.titulo;

            contenedorTituloEditado.appendChild(tituloEditado);

            // DESCRIPCION -------------------------------------------

            const contenedorDescripcionEditado = document.createElement("div");
            contenedorContenido.appendChild(contenedorDescripcionEditado);

            const descripcionEditado = document.createElement("input");
            descripcionEditado.type = "text";
            descripcionTarea.replaceWith(descripcionEditado);
            descripcionEditado.value = nuevaTarea.descripcion;

            contenedorDescripcionEditado.appendChild(descripcionEditado);

            // FECHA -------------------------------------------

            const contenedorFechaEditado = document.createElement("div");
            contenedorContenido.appendChild(contenedorFechaEditado);

            const fechaEditado = document.createElement("input");
            fechaEditado.type = "date";
            fechaTarea.replaceWith(fechaEditado);
            fechaEditado.value = nuevaTarea.fecha;

            contenedorFechaEditado.appendChild(fechaEditado);

            // PRIORIDAD -------------------------------------------

            const contenedorPrioridadEditado = document.createElement("div")

            // ---------------

            const contenedorPrioridadBajaEditado = document.createElement("div");

            const labelPrioridadBajaEditado = document.createElement("label");
            labelPrioridadBajaEditado.htmlFor = `prioridad-baja-${nuevaTarea.id}`;
            labelPrioridadBajaEditado.textContent = "Prioridad baja";

            const prioridadBajaEditado = document.createElement("input");
            prioridadBajaEditado.type = "radio";
            prioridadBajaEditado.id = `prioridad-baja-${nuevaTarea.id}`;
            prioridadBajaEditado.name = "prioridad";
            prioridadBajaEditado.value = "baja";

            contenedorPrioridadEditado.appendChild(contenedorPrioridadBajaEditado);
            contenedorPrioridadBajaEditado.appendChild(prioridadBajaEditado);
            contenedorPrioridadBajaEditado.appendChild(labelPrioridadBajaEditado);

            // ---------------

            const contenedorPrioridadAltaEditado = document.createElement("div");

            const labelPrioridadAltaEditado = document.createElement("label");
            labelPrioridadAltaEditado.htmlFor = `prioridad-alta-${nuevaTarea.id}`;
            labelPrioridadAltaEditado.textContent = "Prioridad alta";

            const prioridadAltaEditado = document.createElement("input");
            prioridadAltaEditado.type = "radio";
            prioridadAltaEditado.id = `prioridad-alta-${nuevaTarea.id}`;
            prioridadAltaEditado.name = "prioridad"
            prioridadAltaEditado.value = "alta";

            contenedorPrioridadEditado.appendChild(contenedorPrioridadAltaEditado);
            contenedorPrioridadAltaEditado.appendChild(prioridadAltaEditado);
            contenedorPrioridadAltaEditado.appendChild(labelPrioridadAltaEditado);
            
            // ---------------

            if (nuevaTarea.prioridad === "baja") {
                prioridadBajaEditado.checked = true;
            } else {
                prioridadAltaEditado.checked = true;
            }

            // ---------------

            prioridadTarea.replaceWith(contenedorPrioridadEditado);

            contenedorContenido.appendChild(contenedorPrioridadEditado);

            // BOTON GUARDAR -------------------------------------------

            const botonGuardar = document.createElement("button");
            botonGuardar.textContent = "Guardar";

            contenedorBotones.appendChild(botonGuardar);

            botonGuardar.addEventListener("click", () => {

                if(tituloEditado.value.trim() === "") {
                    tituloEditado.setCustomValidity("No se permite crear nombres en blanco");
                    tituloEditado.reportValidity();
                    return;
                }

                if(descripcionEditado.value.trim() === "") {
                    descripcionEditado.setCustomValidity("No se permite crear descripciones en blanco");
                    descripcionEditado.reportValidity();
                    return;
                }

                const prioridadSeleccionada = contenedorTarea.querySelector('input[name="prioridad"]:checked');

                modificarTarea(nuevaTarea, tituloEditado.value, descripcionEditado.value, fechaEditado.value, prioridadSeleccionada.value);

                // TITULO -------------------------------------------
            
                const tituloModificado = document.createElement("h2");
                tituloModificado.textContent = `titulo: ${nuevaTarea.titulo}`;
                tituloEditado.replaceWith(tituloModificado);
                tituloTarea = tituloModificado;

                const descripcionModificado = document.createElement("p");
                descripcionModificado.textContent = `Descripción: ${nuevaTarea.descripcion}`;
                descripcionEditado.replaceWith(descripcionModificado);
                descripcionTarea = descripcionModificado;
                
                const fechaModificado = document.createElement("p");
                fechaModificado.textContent = `Fecha: ${nuevaTarea.fecha}`;
                fechaEditado.replaceWith(fechaModificado);
                fechaTarea = fechaModificado;

                const prioridadModificado = document.createElement("p");
                prioridadModificado.textContent = `Prioridad: ${nuevaTarea.prioridad}`;
                contenedorPrioridadEditado.replaceWith(prioridadModificado);
                prioridadTarea = prioridadModificado;

                botonEliminar.style.display = "block";
                botonEditar.style.display = "block";

                botonGuardar.style.display = "none";
                botonCancelar.style.display = "none";
                
            })

            // BOTON CANCELAR -------------------------------------------

            const botonCancelar = document.createElement("button");
            botonCancelar.textContent = "Cancelar";

            contenedorBotones.appendChild(botonCancelar);

            botonCancelar.addEventListener("click", () => {

                tituloEditado.replaceWith(tituloTarea);
                descripcionEditado.replaceWith(descripcionTarea);
                fechaEditado.replaceWith(fechaTarea);
                contenedorPrioridadEditado.replaceWith(prioridadTarea);

                botonEliminar.style.display = "block";
                botonEditar.style.display = "block";

                botonGuardar.style.display = "none";
                botonCancelar.style.display = "none";
                
            })

            // -------------------------------------------

            botonEliminar.style.display = "none";
            botonEditar.style.display = "none";

            tituloEditado.addEventListener("input", () => {
                tituloEditado.setCustomValidity("");
            })

            descripcionEditado.addEventListener("input", () => {
                descripcionEditado.setCustomValidity("");
            })
            
        })
        
        return agregarTareaAproyecto(proyectoDeLaTarea, nuevaTarea);

    })

    titulo.addEventListener("input", () => {
        titulo.setCustomValidity("");
    })

    descripcion.addEventListener("input", () => {
        descripcion.setCustomValidity("");
    })

}

// ----------------------------------------------------------------------------------------------

// Se encanrga de gestionar la creacion de Proyectos
export function configurarFormularioProyectos(proyectos) {
    
    const formularioProyecto = document.querySelector("#formulario-proyectos");
    const nombreDelProyecto = document.querySelector("#nombre-proyecto");

    contenedorProyectos.appendChild(formularioProyecto);

    // FORMULARIO DE PROYECTOS
    
    formularioProyecto.addEventListener("submit", (e) => {
        e.preventDefault();

        if(nombreDelProyecto.value.trim() === "") {
            nombreDelProyecto.setCustomValidity("No se permite crear nombres en blanco");
            nombreDelProyecto.reportValidity();
            return;
        }

        const elementoProyectos = crearProyecto(nombreDelProyecto.value.trim());

        const contenedorElementos = document.createElement("div");
        contenedorProyectos.appendChild(contenedorElementos);

        const contenedorContenido = document.createElement("div");
        contenedorElementos.appendChild(contenedorContenido);

        const contenedorBotones = document.createElement("div");
        contenedorElementos.appendChild(contenedorBotones);

        const titulo = document.createElement("h2");
        contenedorContenido.appendChild(titulo);
        titulo.textContent = elementoProyectos.nombre;

        proyectos.push(elementoProyectos);

        formularioProyecto.reset();

        // BOTON MODAL----------------
        const botonTareas = document.createElement("button");
        botonTareas.textContent = "+";
        contenedorBotones.appendChild(botonTareas);

        botonTareas.addEventListener("click", () => {
            proyectoActivo = elementoProyectos;
            contenedorActivo = contenedorElementos;
            modalTareas.showModal();
        })

        // BOTON ELIMINAR-------------

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar Proyecto";
        contenedorBotones.appendChild(botonEliminar);

        botonEliminar.addEventListener("click", () => {
            borrarProyecto(proyectos, elementoProyectos.id);
            contenedorElementos.remove();
            
        })

        // BOTON EDITAR-------------

        const botonEditar = document.createElement("button");
        contenedorBotones.appendChild(botonEditar);
        botonEditar.textContent = "Editar Proyecto";

        botonEditar.addEventListener("click", () => {

            // NOMBRE DEL PROYECTO -------------------------------------------

            const proyectoEditado = document.createElement("input");
            proyectoEditado.type = "text";
            titulo.replaceWith(proyectoEditado);
            proyectoEditado.value = elementoProyectos.nombre;

            //contenedorProyectoEditado.appendChild(proyectoEditado);

            // BOTON GUARDAR -------------------------------------------

            const botonGuardar = document.createElement("button");
            botonGuardar.textContent = "Guardar";

            contenedorBotones.appendChild(botonGuardar);

            botonGuardar.addEventListener("click", () => {

                if(proyectoEditado.value.trim() === "") {
                    proyectoEditado.setCustomValidity("No se permite crear nombres en blanco");
                    proyectoEditado.reportValidity();
                    return;
                }

                modificarProyecto(elementoProyectos, proyectoEditado.value);

                // NOMBRE DEL PROYECTO -------------------------------------------
            
                const proyectoModificado = titulo;
                proyectoModificado.textContent = elementoProyectos.nombre;
                proyectoEditado.replaceWith(proyectoModificado);

                botonEliminar.style.display = "block";
                botonEditar.style.display = "block";

                botonGuardar.style.display = "none";
                botonCancelar.style.display = "none";
                
            })

            // BOTON CANCELAR -------------------------------------------

            const botonCancelar = document.createElement("button");
            botonCancelar.textContent = "Cancelar";
            contenedorBotones.appendChild(botonCancelar);

            botonCancelar.addEventListener("click", () => {

                proyectoEditado.replaceWith(titulo);

                botonEliminar.style.display = "block";
                botonEditar.style.display = "block";

                botonGuardar.style.display = "none";
                botonCancelar.style.display = "none";
                
            })

            // -------------------------------------------

            botonEliminar.style.display = "none";
            botonEditar.style.display = "none";

            proyectoEditado.addEventListener("input", () => {
                proyectoEditado.setCustomValidity("");
            })
        })

    })

    nombreDelProyecto.addEventListener("input", () => {
        nombreDelProyecto.setCustomValidity("");
    })

}

let proyectoActivo = null;

let contenedorActivo = null;
