# Aplicación Full-Stack de Pokémon

Una aplicación web full-stack completa para gestionar Pokémon, construida con Node.js, Express, Prisma, React y [NES.css](https://nostalgic-css.github.io/NES.css/).

## Cómo Ejecutar

- Base de datos: `docker-compose up -d`
- Backend: `cd server && npm run dev`
- Frontend: `cd client && npm run dev`
- Abre <http://localhost:5173> para ver la aplicación.

## Características

- **Backend**: API REST con Express.js y PostgreSQL (Prisma ORM).
- **Frontend**: Aplicación React con TanStack Router y SWR.
- **Base de datos**: PostgreSQL ejecutándose en Docker.

## Requisitos Previos

- Node.js (v18+)
- [Docker](https://www.docker.com/get-started/) y [Docker Compose](https://docs.docker.com/compose/)

## Instalación

1. **Clonar el repositorio** (si corresponde)

2. **Configurar Backend**

    ```bash
    cd server
    npm install
    ```

3. **Configurar Base de Datos**

    Iniciar el contenedor de PostgreSQL:

    ```bash
    # Desde el directorio raíz
    docker-compose up -d
    ```

    Ejecutar migraciones y datos de semilla:

    ```bash
    cd server
    npx prisma migrate dev --name init
    node src/seed.js
    ```

4. **Configurar Frontend**

    ```bash
    cd client
    npm install
    ```

## Ejecutando la Aplicación

1. **Iniciar Servidor Backend**

    ```bash
    cd server
    npm run dev
    ```

    La API estará disponible en `http://localhost:3000`.

2. **Iniciar Cliente Frontend**

    ```bash
    cd client
    npm run dev
    ```

    La aplicación estará disponible en `http://localhost:5173`.

## Endpoints de la API

- `GET /api/pokemon`: Listar todos los Pokémon
- `GET /api/pokemon/:id`: Obtener un Pokémon específico
- `POST /api/pokemon`: Crear un nuevo Pokémon
- `PUT /api/pokemon/:id`: Actualizar un Pokémon
- `DELETE /api/pokemon/:id`: Eliminar un Pokémon

## Estructura del Proyecto

- `server/`: Código del backend (Express, Prisma)
- `client/`: Código del frontend (React, Vite)
- `docker-compose.yml`: Configuración de la base de datos
