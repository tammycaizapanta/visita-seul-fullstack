// Conexión a PostgreSQL con un "pool" de conexiones
const { Pool, types } = require('pg');

// Las columnas DATE (código 1082) se devuelven como texto 'AAAA-MM-DD'.
// Así la fecha no se desplaza un día por la zona horaria.
types.setTypeParser(1082, (valor) => valor);

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5433,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'visita_seul',
});

module.exports = pool;
