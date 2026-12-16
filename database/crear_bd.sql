-- =============================================================
-- Proyecto: Visita Seúl - Reservas de tours (Full Stack con API REST)
-- Script: crear_bd.sql
-- Motor: PostgreSQL 16
-- Uso con Docker: se ejecuta solo al crear el contenedor "db".
-- Uso sin Docker (pgAdmin o psql):
-- CREATE DATABASE visita_seul;
-- \c visita_seul
-- y luego ejecutar este archivo.
-- =============================================================
SET client_encoding = 'UTF8';
DROP TABLE IF EXISTS reservas;
CREATE TABLE reservas (
 id_reserva SERIAL PRIMARY KEY,
 nombre_cliente VARCHAR(60) NOT NULL
 CHECK (char_length(trim(nombre_cliente)) >= 3),
 email VARCHAR(120) NOT NULL
 CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
 telefono VARCHAR(15) NOT NULL
 CHECK (telefono ~ '^[0-9+ ]{7,15}$'),
 paquete VARCHAR(30) NOT NULL
 CHECK (paquete IN ('Esencial Seúl', 'Seúl Completo', 'Cultura y Descanso')),
 fecha_viaje DATE NOT NULL,
 num_viajeros INTEGER NOT NULL
 CHECK (num_viajeros BETWEEN 1 AND 12),
 estado VARCHAR(15) NOT NULL DEFAULT 'pendiente'
 CHECK (estado IN ('pendiente', 'confirmada', 'cancelada')),
 comentarios VARCHAR(500),
 creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
-- Datos de ejemplo para la demo
INSERT INTO reservas (nombre_cliente, email, telefono, paquete,
 fecha_viaje, num_viajeros, estado, comentarios)
VALUES
 ('María Pérez', 'maria.perez@ejemplo.com', '+593 991234567', 'Seúl Completo',
 '2027-04-10', 2, 'confirmada', 'Viaje de aniversario'),
 ('Carlos Ruiz', 'carlos.ruiz@ejemplo.com', '0987654321', 'Esencial Seúl',
 '2027-05-22', 1, 'pendiente', NULL),
 ('Ana Torres', 'ana.torres@ejemplo.com', '+593 987654321', 'Cultura y Descanso',
 '2027-09-15', 4, 'pendiente', 'Viajamos con dos niños');
SELECT * FROM reservas;
