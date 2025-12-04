import prisma from "./lib/prisma.js";

// Datos iniciales de Pokemones para poblar la base de datos
const initialPokemons = [
  {
    name: "Bulbasaur",
    type: "Grass/Poison",
    hp: 45,
    attack: 49,
    defense: 49,
    speed: 45,
    imageUrl:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  },
  {
    name: "Charmander",
    type: "Fire",
    hp: 39,
    attack: 52,
    defense: 43,
    speed: 65,
    imageUrl:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
  },
  {
    name: "Squirtle",
    type: "Water",
    hp: 44,
    attack: 48,
    defense: 65,
    speed: 43,
    imageUrl:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
  },
  {
    name: "Pikachu",
    type: "Electric",
    hp: 35,
    attack: 55,
    defense: 40,
    speed: 90,
    imageUrl:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  },
];

// Función principal para ejecutar el seed
async function main() {
  console.log("Start seeding ...");
  // Iterar sobre los datos iniciales y crearlos en la base de datos
  for (const p of initialPokemons) {
    const pokemon = await prisma.pokemon.create({
      data: p,
    });
    console.log(`Created pokemon with id: ${pokemon.id}`);
  }
  console.log("Seeding finished.");
}

// Ejecutar la función main y manejar la desconexión de Prisma
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
