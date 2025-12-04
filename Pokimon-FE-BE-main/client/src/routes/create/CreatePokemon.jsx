import { useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import client from "../../api/client";
import styles from "./create.module.css";

// Componente para crear un nuevo Pokemon
export const CreatePokemon = () => {
  const navigate = useNavigate(); // Hook para navegación programática
  const [error, setError] = useState(null); // Estado para manejar errores
  // Estado para los datos del formulario
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    hp: 50,
    attack: 50,
    defense: 50,
    speed: 50,
    imageUrl: "",
  });

  // Manejar cambios en los inputs del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      // Si es nombre, tipo o imagen, usar el valor tal cual.
      // Si es una estadística numérica, convertir a entero.
      [name]:
        name === "name" || name === "type" || name === "imageUrl"
          ? value
          : parseInt(value),
    }));
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevenir recarga de la página
    try {
      // Enviar petición POST para crear el pokemon
      await client.post("/pokemon", formData);
      // Redirigir a la página de inicio si es exitoso
      navigate({ to: "/" });
    } catch (err) {
      // Mostrar mensaje de error si falla
      setError(err.response?.data?.error || "Error al crear pokémon");
    }
  };

  return (
    <div className="nes-container with-title is-dark">
      <p className="title">Crear Nuevo Pokémon</p>
      <Link to="/" className={`nes-btn ${styles.backLink}`}>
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
            Crear
          </button>
        </div>
      </form>
    </div>
  );
};
