// Importar el cliente de Prisma para interactuar con la base de datos
import { PrismaClient } from "@prisma/client";
// Importar zod para validación de datos
import { z } from "zod";

// Importar la instancia de prisma configurada
import prisma from "../lib/prisma.js";

// Esquema de validación para los datos de un Pokemon
const pokemonSchema = z.object({
  name: z.string().min(1), // El nombre debe ser un string no vacío
  type: z.string().min(1), // El tipo debe ser un string no vacío
  hp: z.number().int().positive(), // HP debe ser un número entero positivo
  attack: z.number().int().positive(), // Ataque debe ser un número entero positivo
  defense: z.number().int().positive(), // Defensa debe ser un número entero positivo
  speed: z.number().int().positive(), // Velocidad debe ser un número entero positivo
  imageUrl: z.string().url(), // La URL de la imagen debe ser válida
});

// Obtener todos los pokemones
export const getPokemons = async (req, res) => {
  try {
    // Buscar todos los registros en la tabla pokemon ordenados por ID
    const pokemons = await prisma.pokemon.findMany({
      orderBy: { id: "asc" },
    });
    // Responder con la lista de pokemones en formato JSON
    res.json(pokemons);
  } catch (error) {
    // Manejar errores del servidor
    res.status(500).json({ error: "Error al obtener pokémones" });
  }
};

// Obtener un pokemon por su ID
export const getPokemonById = async (req, res) => {
  const { id } = req.params; // Obtener el ID de los parámetros de la URL
  try {
    // Buscar un pokemon único por su ID
    const pokemon = await prisma.pokemon.findUnique({
      where: { id: parseInt(id) },
    });
    // Si no se encuentra, devolver error 404
    if (!pokemon) {
      return res.status(404).json({ error: "Pokémon no encontrado" });
    }
    // Responder con el pokemon encontrado
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener pokémon" });
  }
};

// Crear un nuevo pokemon
export const createPokemon = async (req, res) => {
  try {
    // Validar los datos del cuerpo de la petición con el esquema de Zod
    const data = pokemonSchema.parse(req.body);
    // Crear el nuevo registro en la base de datos
    const pokemon = await prisma.pokemon.create({
      data,
    });
    // Responder con el pokemon creado y código 201 (Created)
    res.status(201).json(pokemon);
  } catch (error) {
    // Si hay error de validación, devolver 400 con los detalles
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: "Error al crear pokémon" });
  }
};

// Actualizar un pokemon existente
export const updatePokemon = async (req, res) => {
  const { id } = req.params;
  try {
    // Validar los datos (partial permite campos opcionales para actualizaciones parciales)
    const data = pokemonSchema.partial().parse(req.body);
    // Actualizar el registro en la base de datos
    const pokemon = await prisma.pokemon.update({
      where: { id: parseInt(id) },
      data,
    });
    res.json(pokemon);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    // Código de error de Prisma para "Registro no encontrado"
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Pokémon no encontrado" });
    }
    res.status(500).json({ error: "Error al actualizar pokémon" });
  }
};

// Eliminar un pokemon
export const deletePokemon = async (req, res) => {
  const { id } = req.params;
  try {
    // Eliminar el registro de la base de datos
    await prisma.pokemon.delete({
      where: { id: parseInt(id) },
    });
    // Responder con 204 (No Content) indicando éxito sin cuerpo de respuesta
    res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Pokémon no encontrado" });
    }
    res.status(500).json({ error: "Error al eliminar pokémon" });
  }
};
