// ==========================================
// VISITA SEÚL
// Validaciones del formulario de reservas
// Issue #2
// ==========================================

// Paquetes turísticos disponibles
const PAQUETES_VALIDOS = [
    "Esencial Seúl",
    "Seúl Completo",
    "Cultura y Descanso"
];

// Función para validar una reserva
function validarReserva(datos) {

    const errores = [];

    // Validar nombre
    if (!datos.nombre_cliente ||
        datos.nombre_cliente.trim().length < 3 ||
        datos.nombre_cliente.trim().length > 60) {

        errores.push(
            "El nombre debe tener entre 3 y 60 caracteres."
        );
    }

    // Validar correo electrónico
    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoRegex.test(datos.email || "")) {
        errores.push(
            "Ingresa un correo electrónico válido."
        );
    }

    // Validar teléfono
    const telefonoRegex = /^[0-9+ ]{7,15}$/;

    if (!telefonoRegex.test(datos.telefono || "")) {
        errores.push(
            "El teléfono debe tener entre 7 y 15 caracteres permitidos."
        );
    }

    // Validar paquete turístico
    if (!PAQUETES_VALIDOS.includes(datos.paquete)) {
        errores.push(
            "Selecciona un paquete turístico válido."
        );
    }

    // Validar fecha de viaje
    const fechaViaje = datos.fecha_viaje;
    const hoy = new Date();

    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    const fechaActual = `${anio}-${mes}-${dia}`;

    if (!fechaViaje || fechaViaje <= fechaActual) {
        errores.push(
            "La fecha de viaje debe ser posterior al día actual."
        );
    }

    // Validar número de viajeros
    const viajeros = Number(datos.num_viajeros);

    if (!Number.isInteger(viajeros) ||
        viajeros < 1 ||
        viajeros > 12) {

        errores.push(
            "El número de viajeros debe estar entre 1 y 12."
        );
    }

    // Validar comentarios
    if ((datos.comentarios || "").length > 500) {
        errores.push(
            "Los comentarios no pueden superar los 500 caracteres."
        );
    }

    // Devolver resultado de validación
    return {
        valido: errores.length === 0,
        errores: errores
    };
} 