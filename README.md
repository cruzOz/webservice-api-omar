# webservice

# Web Service API - Omar Cruz

## 📌 Descripción
Este proyecto es un Web Service desarrollado con Bun, Elysia y Drizzle ORM conectado a una base de datos MariaDB.

## ⚙️ Tecnologías
- Bun
- Elysia
- Drizzle ORM
- MariaDB
- TypeScript

## 📦 Funcionalidades
- CRUD de Clientes (Customers)
- CRUD de Productos (Products)

## 🔗 Endpoints

### Customers
- GET /customers
- GET /customers/:id
- POST /customers
- PUT /customers/:id
- DELETE /customers/:id

### Products
- GET /products
- GET /products/:code
- POST /products
- PUT /products/:code
- DELETE /products/:code

## 🚀 Ejecución
```bash
bun install
bun run src/server.ts
