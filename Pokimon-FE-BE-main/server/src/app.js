// Importar express para crear el servidor web
import express from "express";
// Importar cors para permitir peticiones desde otros dominios (como el frontend)
import cors from "cors";
// Importar las rutas de pokemon
import pokemonRoutes from "./routes/pokemon.routes.js";

// Inicializar la aplicación de Express
const app = express();

// Middleware para habilitar CORS (Cross-Origin Resource Sharing)
app.use(cors());
// Middleware para parsear el cuerpo de las peticiones como JSON
app.use(express.json());

// Usar las rutas de pokemon bajo el prefijo /api/pokemon
app.use("/api/pokemon", pokemonRoutes);

// Endpoint de salud para verificar que el servidor está corriendo
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Definir el puerto en el que correrá el servidor
const PORT = process.env.PORT || 3000;

// Iniciar el servidor y escuchar en el puerto definido
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
