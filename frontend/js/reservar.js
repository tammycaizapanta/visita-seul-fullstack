// ==========================================
// VISITA SEÚL
// Control del formulario de reservas
// Issue #2
// ==========================================

// Obtener elementos del formulario
const formulario = document.getElementById("form-reserva");
const botonReservar = document.getElementById("btn-reservar");
const mensajeReserva = document.getElementById("mensaje-reserva");
const campoFecha = document.getElementById("fecha");

// Establecer como fecha mínima el día de mañana
const hoy = new Date();
const manana = new Date(
    hoy.getFullYear(),
    hoy.getMonth(),
    hoy.getDate() + 1
);

function formatoFechaLocal(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

campoFecha.min = formatoFechaLocal(manana);

// Escuchar el envío del formulario
formulario.addEventListener("submit", async function(evento) {

    // Evitar que la página se recargue
    evento.preventDefault();

// Obtener los datos del formulario
    const datosReserva = {
        nombre_cliente: document.getElementById("nombre").value.trim(),
        email: document.getElementById("email").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        paquete: document.getElementById("paquete").value,
        fecha_viaje: document.getElementById("fecha").value,
        num_viajeros: Number(document.getElementById("viajeros").value),
        comentarios: document.getElementById("comentarios").value.trim()
    };

    // Validar los datos
    const validacion = validarReserva(datosReserva);

    if (!validacion.valido) {

        mensajeReserva.textContent = validacion.errores.join(" ");

        return;
    }

    // Comprobar aceptación de contacto
    if (!document.getElementById("acepto").checked) {

        mensajeReserva.textContent =
            "Debes aceptar las condiciones para continuar.";

        return;
    }

    // Desactivar botón durante el envío
    botonReservar.disabled = true;
    botonReservar.textContent = "Procesando reserva...";

    mensajeReserva.textContent =
        "Estamos registrando tu reserva...";

    try {

        // Enviar información a la API
        const resultado = await crearReserva(datosReserva);

        // Obtener identificador de la reserva
        const idReserva = resultado.id_reserva;

        if (idReserva == null) {
            throw new Error(
                "La API no devolvió el número de reserva."
            );
        }

        // Redirigir a la página de confirmación
        window.location.href =
            `gracias.html?id=${encodeURIComponent(idReserva)}`;

    } catch (error) {

        mensajeReserva.textContent =
            "No se pudo registrar la reserva: " + error.message;

    } finally {

        // Restaurar el botón
        botonReservar.disabled = false;
        botonReservar.textContent = "Confirmar reserva";
    }

});