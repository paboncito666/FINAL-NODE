# Servidor Backend de Pokémon

Este es el servidor backend para la aplicación de Pokémon. Proporciona una API REST para gestionar la información de los Pokémon almacenada en una base de datos PostgreSQL.

## Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución para JavaScript en el servidor.
- **Express**: Framework web para crear la API y manejar rutas.
- **Prisma**: ORM (Object-Relational Mapping) para interactuar con la base de datos de manera sencilla.
- **PostgreSQL**: Base de datos relacional donde se guardan los datos.
- **Zod**: Librería para validación de datos.

## Estructura del Proyecto

- `src/app.js`: **Punto de entrada**. Configura el servidor, los middlewares (CORS, JSON) y conecta las rutas.
- `src/routes/`: Define las **rutas** (URLs) de la API (ej. `/api/pokemon`). Asocia cada ruta con una función del controlador.
- `src/controllers/`: Contiene la **lógica** de la aplicación. Aquí están las funciones que reciben las peticiones, consultan la base de datos y envían las respuestas.
- `src/lib/prisma.js`: Inicializa y exporta el cliente de **Prisma** para conectar con la base de datos.
- `src/seed.js`: Script para **poblar** la base de datos con datos iniciales.

## Cómo Funciona

1. **Petición**: El cliente (frontend) envía una petición HTTP (GET, POST, PUT, DELETE) a una URL (ej. `GET /api/pokemon`).
2. **Ruta**: Express recibe la petición y busca en `src/routes/pokemon.routes.js` qué función debe ejecutar.
3. **Controlador**: La función correspondiente en `src/controllers/pokemon.controller.js` se ejecuta.
4. **Base de Datos**: El controlador usa `prisma` para consultar o modificar la base de datos PostgreSQL.
5. **Respuesta**: El controlador envía una respuesta JSON al cliente con los datos o un mensaje de error.

## Comandos Útiles

- `npm run dev`: Inicia el servidor en modo desarrollo (se reinicia automáticamente al guardar cambios).
- `npx prisma studio`: Abre una interfaz web para ver y editar los datos de la base de datos directamente.
