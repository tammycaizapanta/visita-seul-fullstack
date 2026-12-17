// Validaciones del backend con express-validator
const { body, param, validationResult } = require('express-validator');

const PAQUETES = ['Esencial Seúl', 'Seúl Completo', 'Cultura y Descanso'];
const ESTADOS = ['pendiente', 'confirmada', 'cancelada'];

// Fecha de hoy en formato AAAA-MM-DD (hora local del servidor)
function hoy() {
  return new Date().toLocaleDateString('en-CA');
}

const reglaId = param('id')
  .isInt({ min: 1 })
  .withMessage('El id debe ser un número entero positivo');

const reglasReserva = [
  body('nombre_cliente')
    .isString().withMessage('El nombre es obligatorio').bail()
    .trim()
    .isLength({ min: 3, max: 60 }).withMessage('El nombre debe tener entre 3 y 60 caracteres'),
  body('email')
    .isString().withMessage('El correo es obligatorio').bail()
    .trim()
    .isEmail().withMessage('El correo no tiene un formato válido')
    .isLength({ max: 120 }).withMessage('El correo admite máximo 120 caracteres'),
  body('telefono')
    .isString().withMessage('El teléfono es obligatorio').bail()
    .trim()
    .matches(/^[0-9+ ]{7,15}$/)
    .withMessage('El teléfono solo admite números, espacios o +, entre 7 y 15 caracteres'),
  body('paquete')
    .isIn(PAQUETES).withMessage(`El paquete debe ser: ${PAQUETES.join(', ')}`),
  body('fecha_viaje')
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('La fecha debe tener el formato AAAA-MM-DD').bail()
    .isISO8601({ strict: true }).withMessage('La fecha no es válida').bail()
    .custom((valor) => valor > hoy()).withMessage('La fecha de viaje debe ser posterior a hoy'),
  body('num_viajeros')
    .isInt({ min: 1, max: 12 }).withMessage('El número de viajeros debe estar entre 1 y 12')
    .toInt(),
  body('comentarios')
    .optional({ values: 'falsy' })
    .isString().withMessage('Los comentarios deben ser texto').bail()
    .trim()
    .isLength({ max: 500 }).withMessage('Los comentarios admiten máximo 500 caracteres'),
];

// Si hubo errores, responde 400 con la lista; si no, continúa
function revisarErrores(req, res, next) {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({
      mensaje: 'Datos inválidos',
      errores: errores.array().map((e) => ({ campo: e.path, mensaje: e.msg })),
    });
  }
  next();
}

const validarId = [reglaId, revisarErrores];

const validarCrear = [
  ...reglasReserva,
  body('estado').optional().isIn(ESTADOS)
    .withMessage(`El estado debe ser: ${ESTADOS.join(', ')}`),
  revisarErrores,
];

const validarActualizar = [
  reglaId,
  ...reglasReserva,
  body('estado').isIn(ESTADOS)
    .withMessage(`El estado debe ser: ${ESTADOS.join(', ')}`),
  revisarErrores,
];

module.exports = { validarId, validarCrear, validarActualizar };