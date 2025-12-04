// Importar Router de express para definir rutas
import { Router } from "express";
// Importar los controladores que manejan la lógica de cada ruta
import {
  getPokemons,
  getPokemonById,
  createPokemon,
  updatePokemon,
  deletePokemon,
} from "../controllers/pokemon.controller.js";

// Crear una instancia del router
const router = Router();

// Definir las rutas y asociarlas a sus controladores
router.get("/", getPokemons); // GET / - Obtener todos
router.get("/:id", getPokemonById); // GET /:id - Obtener uno por ID
router.post("/", createPokemon); // POST / - Crear uno nuevo
router.put("/:id", updatePokemon); // PUT /:id - Actualizar uno existente
router.delete("/:id", deletePokemon); // DELETE /:id - Eliminar uno

// Exportar el router para usarlo en app.js
export default router;
