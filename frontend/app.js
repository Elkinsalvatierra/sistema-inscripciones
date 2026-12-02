const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const lista = document.getElementById("lista");

const API = "http://localhost:3000/registros";

async function cargarInscripciones() {
    try {
        const respuesta = await fetch(API);

        if (!respuesta.ok) {
            throw new Error("Error al consultar las inscripciones");
        }

        const inscripciones = await respuesta.json();

        lista.innerHTML = "";

        if (inscripciones.length === 0) {
            lista.textContent = "Todavía no hay inscripciones.";
            return;
        }

        inscripciones.forEach(inscripcion => {
            const elemento = document.createElement("div");

            const titulo = document.createElement("h3");
            titulo.textContent = `Inscripción #${inscripcion.id}`;

            const datos = [
                `Nombre: ${inscripcion.nombre}`,
                `Correo: ${inscripcion.email}`,
                `Cédula: ${inscripcion.cedula || "No registrada"}`,
                `Curso: ${inscripcion.curso}`,
                `Fecha: ${inscripcion.fecha || "No registrada"}`,
                `Modalidad: ${inscripcion.modalidad || "No registrada"}`
            ];

            elemento.appendChild(titulo);

            datos.forEach(dato => {
                const parrafo = document.createElement("p");
                parrafo.textContent = dato;
                elemento.appendChild(parrafo);
            });

            lista.appendChild(elemento);
        });
    } catch (error) {
        mensaje.textContent = "No se pudo conectar con el servidor.";
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nuevaInscripcion = {
        nombre: document.getElementById("nombre").value.trim(),
        email: document.getElementById("email").value.trim(),
        cedula: document.getElementById("cedula").value.trim(),
        curso: document.getElementById("curso").value.trim(),
        fecha: document.getElementById("fecha").value,
        modalidad: document.getElementById("modalidad").value
    };

    try {
        const respuesta = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevaInscripcion)
        });

        if (!respuesta.ok) {
            throw new Error("Error al registrar");
        }

        mensaje.textContent = "¡Inscripción registrada correctamente!";
        formulario.reset();

        await cargarInscripciones();
    } catch (error) {
        mensaje.textContent = "Error al registrar la inscripción.";
    }
});

cargarInscripciones();