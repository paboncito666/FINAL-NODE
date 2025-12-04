// Importar componentes necesarios de React y TanStack Router
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import {
  RouterProvider,
  createRouter,
  createRoute,
  createRootRoute,
} from "@tanstack/react-router";
// Importar los componentes de las rutas
import { Root } from "./routes/root/Root";
import { Index } from "./routes/index/Index";
import { CreatePokemon } from "./routes/create/CreatePokemon";
import { PokemonDetail } from "./routes/pokemon/PokemonDetail";
import { EditPokemon } from "./routes/edit/EditPokemon";
// Importar estilos globales y de la librería NES.css
import "nes.css/css/nes.min.css";
import "./index.css";

// Crear la ruta raíz (layout principal)
const rootRoute = createRootRoute({
  component: Root,
});

// Crear la ruta de índice (página de inicio)
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Index,
});

// Crear la ruta para crear un nuevo pokemon
const createPokemonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/create",
  component: CreatePokemon,
});

// Crear la ruta para ver el detalle de un pokemon (con parámetro dinámico $id)
const pokemonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pokemon/$id",
  component: PokemonDetail,
});

// Crear la ruta para editar un pokemon
const editPokemonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pokemon/$id/edit",
  component: EditPokemon,
});

// Construir el árbol de rutas agregando los hijos a la ruta raíz
const routeTree = rootRoute.addChildren([
  indexRoute,
  createPokemonRoute,
  pokemonRoute,
  editPokemonRoute,
]);

// Crear la instancia del router con el árbol de rutas
const router = createRouter({ routeTree });

// Register the router for type safety
// declare module '@tanstack/react-router' {
//   interface Register {
//     router: typeof router
//   }
// }

// Renderizar la aplicación en el elemento root del DOM
const rootElement = document.getElementById("root");
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}
