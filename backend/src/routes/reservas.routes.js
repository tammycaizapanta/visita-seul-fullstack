// Rutas de la API: método HTTP + ruta -> validación -> controlador
const { Router } = require('express');
const controlador = require('../controllers/reservas.controller');
const { validarId, validarCrear, validarActualizar } = require('../validators/reservas.validator');

const router = Router();

router.get('/', controlador.listar);
router.get('/:id', validarId, controlador.obtener);
router.post('/', validarCrear, controlador.crear);
router.put('/:id', validarActualizar, controlador.actualizar);
router.delete('/:id', validarId, controlador.eliminar);

module.exports = router;