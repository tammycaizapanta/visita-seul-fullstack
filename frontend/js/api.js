// ==========================================
// VISITA SEÚL
// Conexión del frontend con la API REST
// Issue #2: Formulario de reservas
// ==========================================

// Dirección de la API
const API_URL = "http://localhost:3000/api/reservas";

// Función para registrar una reserva
async function crearReserva(datosReserva) {

    try {

        // Enviar los datos al servidor
        const respuesta = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datosReserva)
        });

        // Convertir la respuesta del servidor a JSON
        const resultado = await respuesta.json();

        // Verificar si ocurrió un error
        if (!respuesta.ok) {
            throw new Error(
                resultado.error ||
                resultado.mensaje ||
                "No se pudo registrar la reserva"
            );
        }

        // Devolver la reserva registrada
        return resultado;

    } catch (error) {

        console.error("Error al crear la reserva:", error);

        throw error;
    }
}