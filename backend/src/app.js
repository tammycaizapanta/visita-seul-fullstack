// Punto de entrada de la API REST de reservas
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const reservasRoutes = require('./routes/reservas.routes');

const app = express();

app.use(cors()); // permite que el frontend (otro puerto) consuma la API
app.use(express.json()); // convierte el cuerpo JSON en req.body

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Visita Seúl funcionando', recurso: '/api/reservas' });
});

app.use('/api/reservas', reservasRoutes);

// 404 para cualquier ruta que no exista
app.use((req, res) => {
  res.status(404).json({ mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// Manejo central de errores
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ mensaje: 'El cuerpo de la petición no es un JSON válido' });
  }
  if (err.code === '23514' || err.code === '22P02' || err.code === '22007') {
    return res.status(400).json({ mensaje: 'Los datos no cumplen las reglas de la base de datos' });
  }
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});