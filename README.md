# Visita Seúl · Reservas de tours (Full Stack con API REST)

Aplicación web que gestiona las **reservas de tours** del sitio Visita Seúl.
Proyecto del Segundo Parcial de Programación Web (NRC 202651_36875).

**Equipo:** Tammy Caizapanta · Mario · Daniela

## Tecnologías

| Capa          | Tecnología                                   |
|---------------|----------------------------------------------|
| Base de datos | PostgreSQL 16 (Docker)                       |
| Backend       | Node.js + Express, `pg`, `express-validator` |
| Frontend      | HTML5, CSS3 y JavaScript (`fetch`)           |
| Pruebas       | Postman                                      |

## Estructura

```
visita-seul-fullstack/
├── backend/            API REST (Express)
├── database/           crear_bd.sql
├── frontend/           index.html, reservas.html, gracias.html, css/, js/, img/
├── postman/            colección de pruebas
├── docs/               informe y presentación
└── docker-compose.yml
```

## Cómo ejecutarlo

**Opción A · todo con Docker (demo):**

```bash
docker compose up -d --build
```

**Opción B · desarrollo (la API se reinicia sola al guardar):**

1. Levantar solo la base de datos y el sitio:

   ```bash
   docker compose up -d db web
   ```

2. Ejecutar la API en otra terminal:

   ```bash
   cd backend
   cp .env.example .env      # en Windows: copy .env.example .env
   npm install
   npm run dev
   ```

Luego abrir:
   - Sitio público: http://localhost:8080
   - Panel de reservas: http://localhost:8080/reservas.html
   - API: http://localhost:3000/api/reservas

## Endpoints

| Método | Ruta                 | Descripción              | Éxito |
|--------|----------------------|--------------------------|-------|
| GET    | `/api/reservas`      | Lista todas las reservas | 200   |
| GET    | `/api/reservas/:id`  | Obtiene una reserva      | 200   |
| POST   | `/api/reservas`      | Crea una reserva         | 201   |
| PUT    | `/api/reservas/:id`  | Actualiza una reserva    | 200   |
| DELETE | `/api/reservas/:id`  | Elimina una reserva      | 200   |

Errores: `400` datos inválidos, `404` reserva o ruta inexistente, `500` error del servidor.
