const URL = "http://localhost:3000/alumnos";

const tabla = document.getElementById("tablaAlumnos");
const form = document.getElementById("formAlumno");
const mensaje = document.getElementById("mensaje");

const idInput = document.getElementById("id");
const nombreInput = document.getElementById("nombre");
const apellidoInput = document.getElementById("apellido");
const edadInput = document.getElementById("edad");
const emailInput = document.getElementById("email");
const comisionInput = document.getElementById("comision");
const activoInput = document.getElementById("activo");


// ===============================
// LISTAR ALUMNOS
// ===============================

async function obtenerAlumnos() {

    try {

        const respuesta = await fetch(URL);
        const alumnos = await respuesta.json();

        tabla.innerHTML = "";

        alumnos.forEach(alumno => {

            tabla.innerHTML += `
                <tr>
                    <td>${alumno.id}</td>
                    <td>${alumno.nombre}</td>
                    <td>${alumno.apellido}</td>
                    <td>${alumno.edad}</td>
                    <td>${alumno.email}</td>
                    <td>${alumno.comision}</td>
                    <td>${alumno.activo ? "Sí" : "No"}</td>

                    <td class="acciones">
                        <button 
                            class="editar"
                            onclick="editarAlumno(${alumno.id})">
                            Editar
                        </button>

                        <button 
                            class="eliminar"
                            onclick="eliminarAlumno(${alumno.id})">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {

        mostrarMensaje("Error al obtener alumnos", true);
    }
}


// ===============================
// AGREGAR O EDITAR
// ===============================

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    if(
        nombreInput.value.trim() === "" ||
        apellidoInput.value.trim() === "" ||
        emailInput.value.trim() === ""
    ){
        mostrarMensaje("Complete los campos obligatorios", true);
        return;
    }

    const alumno = {

        nombre: nombreInput.value,
        apellido: apellidoInput.value,
        edad: Number(edadInput.value),
        email: emailInput.value,
        comision: comisionInput.value,
        activo: activoInput.checked
    };

    try {

        // EDITAR
        if(idInput.value){

            await fetch(`${URL}/${idInput.value}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(alumno)
            });

            mostrarMensaje("Alumno actualizado");

        } 
        // CREAR
        else {

            await fetch(URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(alumno)
            });

            mostrarMensaje("Alumno agregado");
        }

        form.reset();
        idInput.value = "";

        obtenerAlumnos();

    } catch (error) {

        mostrarMensaje("Error al guardar", true);
    }

});


// ===============================
// CARGAR DATOS EN FORM
// ===============================

async function editarAlumno(id){

    try {

        const respuesta = await fetch(`${URL}/${id}`);
        const alumno = await respuesta.json();

        idInput.value = alumno.id;
        nombreInput.value = alumno.nombre;
        apellidoInput.value = alumno.apellido;
        edadInput.value = alumno.edad;
        emailInput.value = alumno.email;
        comisionInput.value = alumno.comision;
        activoInput.checked = alumno.activo;

    } catch (error) {

        mostrarMensaje("Error al cargar alumno", true);
    }
}


// ===============================
// ELIMINAR
// ===============================

async function eliminarAlumno(id){

    const confirmar = confirm("¿Desea eliminar el alumno?");

    if(!confirmar){
        return;
    }

    try {

        await fetch(`${URL}/${id}`, {

            method: "DELETE"
        });

        mostrarMensaje("Alumno eliminado");

        obtenerAlumnos();

    } catch (error) {

        mostrarMensaje("Error al eliminar", true);
    }
}


// ===============================
// MENSAJES
// ===============================

function mostrarMensaje(texto, error = false){

    mensaje.textContent = texto;

    mensaje.style.color = error ? "red" : "green";

    setTimeout(() => {
        mensaje.textContent = "";
    }, 3000);
}


// ===============================
// INICIAR APP
// ===============================

obtenerAlumnos();