import { useNavigate, useParams, Link } from "@tanstack/react-router";
import { useState } from "react";
import useSWR from "swr";
import client, { fetcher } from "../../api/client";
import styles from "./edit.module.css";

// Componente de formulario para editar (separado para manejar el estado inicial)
const EditPokemonForm = ({ pokemon, id }) => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  // Inicializar el estado del formulario con los datos del pokemon recibido
  const [formData, setFormData] = useState({
    name: pokemon.name,
    type: pokemon.type,
    hp: pokemon.hp,
    attack: pokemon.attack,
    defense: pokemon.defense,
    speed: pokemon.speed,
    imageUrl: pokemon.imageUrl,
  });

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "name" || name === "type" || name === "imageUrl"
          ? value
          : parseInt(value),
    }));
  };

  // Manejar el envío del formulario de actualización
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Enviar petición PUT para actualizar el pokemon
      await client.put(`/pokemon/${id}`, formData);
      // Redirigir al detalle del pokemon actualizado
      navigate({ to: `/pokemon/${id}` });
    } catch (err) {
      setError(err.response?.data?.error || "Error al actualizar pokémon");
    }
  };

  return (
    <div className="nes-container with-title is-dark">
      <p className="title">Editar Pokémon</p>
      <Link to={`/pokemon/${id}`} className={`nes-btn ${styles.backLink}`}>
        &larr; Volver
      </Link>

      {error && (
        <div className={`nes-text is-error ${styles.error}`}>
          {JSON.stringify(error)}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className="nes-field">
          <label htmlFor="name">Nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            className="nes-input is-dark"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="nes-field">
          <label htmlFor="type">Tipo</label>
          <input
            id="type"
            name="type"
            type="text"
            className="nes-input is-dark"
            value={formData.type}
            onChange={handleChange}
            required
          />
        </div>

        <div className="nes-field">
          <label htmlFor="imageUrl">URL de Imagen</label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            className="nes-input is-dark"
            value={formData.imageUrl}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.statsRow}>
          <div className={`nes-field ${styles.statsField}`}>
            <label htmlFor="hp">PS</label>
            <input
              id="hp"
              name="hp"
              type="number"
              min="1"
              className="nes-input is-dark"
              value={formData.hp}
              onChange={handleChange}
            />
          </div>
          <div className={`nes-field ${styles.statsField}`}>
            <label htmlFor="attack">Ataque</label>
            <input
              id="attack"
              name="attack"
              type="number"
              min="1"
              className="nes-input is-dark"
              value={formData.attack}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={`nes-field ${styles.statsField}`}>
            <label htmlFor="defense">Defensa</label>
            <input
              id="defense"
              name="defense"
              type="number"
              min="1"
              className="nes-input is-dark"
              value={formData.defense}
              onChange={handleChange}
            />
          </div>
          <div className={`nes-field ${styles.statsField}`}>
            <label htmlFor="speed">Velocidad</label>
            <input
              id="speed"
              name="speed"
              type="number"
              min="1"
              className="nes-input is-dark"
              value={formData.speed}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={styles.submitContainer}>
          <button type="submit" className="nes-btn is-primary">
            Actualizar
          </button>
        </div>
      </form>
    </div>
  );
};

// Componente contenedor que carga los datos antes de mostrar el formulario
export const EditPokemon = () => {
  // Obtener el ID de la URL
  const { id } = useParams({ from: "/pokemon/$id/edit" });
  // Cargar los datos del pokemon
  const { data: pokemon, error: fetchError } = useSWR(
    `/pokemon/${id}`,
    fetcher
  );

  // Mostrar estados de carga o error
  if (fetchError)
    return <div className="nes-text is-error">Error al cargar pokémon</div>;
  if (!pokemon) return <div className="nes-text is-primary">Cargando...</div>;

  // Renderizar el formulario solo cuando los datos estén listos
  return <EditPokemonForm pokemon={pokemon} id={id} />;
};
