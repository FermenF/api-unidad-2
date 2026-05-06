# api-unidad-2

RESTful CRUD API for a `Product` entity built with TypeScript, Express, Sequelize and PostgreSQL.

## Stack

- Node.js + TypeScript
- Express 4
- Sequelize 6 + sequelize-typescript (decorators)
- PostgreSQL
- Zod (request validation)
- Swagger UI (`/api/docs`)
- Helmet, CORS, Morgan

## Project structure

```
src/
  config/        Environment, database and Swagger configuration
  controllers/   HTTP layer, request/response handling
  helpers/       Shared helpers (errors, response builders)
  middlewares/   Cross-cutting concerns (validation, error handling)
  models/        Sequelize models (entities mapped to DB tables)
  repositories/  Data access layer
  routes/        Express routers
  services/      Business logic
  utils/         Generic utilities (logger, http status codes)
  validators/    Zod schemas
  app.ts         Express application factory
  index.ts       Entry point (bootstrap server)
database/
  config.js      Sequelize CLI configuration
  migrations/    Versioned schema migrations
  seeders/       Optional seed data
postman/         Importable Postman collection and environment
```

## Requirements

- Node.js >= 20
- PostgreSQL >= 14 running locally
- A database named `api_unidad_2` (or change `DB_NAME` in `.env`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `DB_USER` and `DB_PASSWORD` to match your local PostgreSQL credentials.
3. Create the database (one-time):
   ```bash
   psql -U postgres -c "CREATE DATABASE api_unidad_2;"
   ```
4. Run migrations to create the schema:
   ```bash
   npm run db:migrate
   ```
5. Run in development mode:
   ```bash
   npm run dev
   ```
6. Build and run in production mode:
   ```bash
   npm run build
   npm start
   ```

## Migrations

The project uses `sequelize-cli` to manage versioned schema changes. Available scripts:

| Script                       | Description                          |
| ---------------------------- | ------------------------------------ |
| `npm run db:migrate`         | Apply all pending migrations         |
| `npm run db:migrate:status`  | Show applied / pending migrations    |
| `npm run db:migrate:undo`    | Roll back the last migration         |
| `npm run db:migrate:undo:all`| Roll back every applied migration    |
| `npm run db:migration:create -- <name>` | Generate a new migration file |

Migration files live in `database/migrations/`. The CLI reads connection settings from `database/config.js`, which loads variables from `.env`.

## Endpoints

Base URL: `http://localhost:3000/api`

| Method | Path             | Description           |
| ------ | ---------------- | --------------------- |
| GET    | `/health`        | Health check          |
| GET    | `/products`      | List all products     |
| GET    | `/products/:id`  | Get product by id     |
| POST   | `/products`      | Create a new product  |
| PUT    | `/products/:id`  | Update a product      |
| DELETE | `/products/:id`  | Soft delete a product |

Swagger UI is available at `http://localhost:3000/api/docs`.

## Postman

A ready-to-import collection lives in `postman/`:

- `postman/api-unidad-2.postman_collection.json`
- `postman/local.postman_environment.json`

Import both files in Postman, select the `api-unidad-2 - Local` environment and run the requests under the `Products` folder.

## Product schema

| Column        | Type           | Notes                  |
| ------------- | -------------- | ---------------------- |
| `id`          | INTEGER        | Primary key, auto inc. |
| `name`        | VARCHAR(150)   | Required               |
| `description` | TEXT           | Optional               |
| `price`       | DECIMAL(12, 2) | Required, >= 0         |
| `created_at`  | TIMESTAMP      | Auto-managed           |
| `updated_at`  | TIMESTAMP      | Auto-managed           |
| `deleted_at`  | TIMESTAMP      | Soft delete (paranoid) |

## Sample requests

Create:
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless Mouse","description":"Ergonomic 2.4 GHz mouse","price":49.9}'
```

Update:
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price":59.9}'
```

Delete:
```bash
curl -X DELETE http://localhost:3000/api/products/1
```
