import { Link } from "@tanstack/react-router";
import useSWR from "swr";
import { fetcher } from "../../api/client";
import styles from "./index.module.css";

// Componente Index: Página principal que lista los pokemones
export const Index = () => {
  // Usar SWR para obtener los datos de la API
  // fetcher es la función que hace la petición HTTP
  const { data: pokemons, error } = useSWR("/pokemon", fetcher);

  // Manejo de estados de carga y error
  if (error) return <div className="nes-text is-error">Error al cargar</div>;
  if (!pokemons) return <div className="nes-text is-primary">Cargando...</div>;

  return (
    <div className="nes-container with-title is-dark">
      <p className="title">Pokedex</p>
      <div className={styles.container}>
        {/* Iterar sobre la lista de pokemones y renderizar una tarjeta por cada uno */}
        {pokemons.map((pokemon) => (
          <div
            key={pokemon.id}
            className={`nes-container is-rounded is-dark ${styles.card}`}
          >
            <img
              src={pokemon.imageUrl}
              alt={pokemon.name}
              className={styles.image}
            />
            <span className={styles.name}>{pokemon.name}</span>
            {/* Enlace al detalle del pokemon */}
            <Link
              to={`/pokemon/${pokemon.id}`}
              className="nes-btn is-primary is-small"
            >
              Ver
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
