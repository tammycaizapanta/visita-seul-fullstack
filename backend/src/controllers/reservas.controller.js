// Lógica de cada operación CRUD sobre la tabla reservas
const pool = require('../db');

const COLUMNAS =
  'id_reserva, nombre_cliente, email, telefono, paquete, fecha_viaje, num_viajeros, estado, comentarios, creado_en';

// GET /api/reservas -> 200 con la lista
async function listar(req, res) {
  const resultado = await pool.query(
    `SELECT ${COLUMNAS} FROM reservas ORDER BY id_reserva`
  );
  res.status(200).json(resultado.rows);
}

// GET /api/reservas/:id -> 200 con la reserva o 404
async function obtener(req, res) {
  const { id } = req.params;
  const resultado = await pool.query(
    `SELECT ${COLUMNAS} FROM reservas WHERE id_reserva = $1`,
    [id]
  );
  if (resultado.rowCount === 0) {
    return res.status(404).json({ mensaje: `No existe la reserva con id ${id}` });
  }
  res.status(200).json(resultado.rows[0]);
}

// POST /api/reservas -> 201 con la reserva creada
async function crear(req, res) {
  const r = req.body;
  const resultado = await pool.query(
    `INSERT INTO reservas (nombre_cliente, email, telefono, paquete, fecha_viaje, num_viajeros, estado, comentarios)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING ${COLUMNAS}`,
    [
      r.nombre_cliente,
      r.email,
      r.telefono,
      r.paquete,
      r.fecha_viaje,
      r.num_viajeros,
      r.estado || 'pendiente',
      r.comentarios || null,
    ]
  );
  res.status(201).json(resultado.rows[0]);
}

// PUT /api/reservas/:id -> 200 con la reserva actualizada o 404
async function actualizar(req, res) {
  const { id } = req.params;
  const r = req.body;
  const resultado = await pool.query(
    `UPDATE reservas
     SET nombre_cliente = $1,
         email = $2,
         telefono = $3,
         paquete = $4,
         fecha_viaje = $5,
         num_viajeros = $6,
         estado = $7,
         comentarios = $8
     WHERE id_reserva = $9
     RETURNING ${COLUMNAS}`,
    [
      r.nombre_cliente,
      r.email,
      r.telefono,
      r.paquete,
      r.fecha_viaje,
      r.num_viajeros,
      r.estado,
      r.comentarios || null,
      id,
    ]
  );
  if (resultado.rowCount === 0) {
    return res.status(404).json({ mensaje: `No existe la reserva con id ${id}` });
  }
  res.status(200).json(resultado.rows[0]);
}

// DELETE /api/reservas/:id -> 200 con mensaje o 404
async function eliminar(req, res) {
  const { id } = req.params;
  const resultado = await pool.query(
    'DELETE FROM reservas WHERE id_reserva = $1',
    [id]
  );
  if (resultado.rowCount === 0) {
    return res.status(404).json({ mensaje: `No existe la reserva con id ${id}` });
  }
  res.status(200).json({ mensaje: `Reserva ${id} eliminada correctamente` });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };