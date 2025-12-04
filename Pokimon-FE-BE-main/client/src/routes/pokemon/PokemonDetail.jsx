import { useParams, Link, useNavigate } from "@tanstack/react-router";
import useSWR from "swr";
import client, { fetcher } from "../../api/client";
import styles from "./pokemon.module.css";

// Componente para ver el detalle de un Pokemon
export const PokemonDetail = () => {
  // Obtener el ID de la URL
  const { id } = useParams({ from: "/pokemon/$id" });
  const navigate = useNavigate();
  // Cargar los datos del pokemon
  const { data: pokemon, error } = useSWR(`/pokemon/${id}`, fetcher);

  // Función para manejar la eliminación
  const handleDelete = async () => {
    // Confirmar antes de eliminar
    if (window.confirm("¿Estás seguro de que quieres eliminar este pokémon?")) {
      try {
        // Enviar petición DELETE
        await client.delete(`/pokemon/${id}`);
        // Redirigir a inicio
        navigate({ to: "/" });
      } catch (err) {
        console.error("Failed to delete pokemon:", err);
        alert("Error al eliminar pokémon");
      }
    }
  };

  if (error) return <div className="nes-text is-error">Error al cargar</div>;
  if (!pokemon) return <div className="nes-text is-primary">Cargando...</div>;

  return (
    <div className="nes-container with-title is-dark">
      <p className="title">{pokemon.name}</p>
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/" className={`nes-btn ${styles.backLink}`}>
          &larr; Volver
        </Link>
        <Link
          to={`/pokemon/${id}/edit`}
          className="nes-btn is-warning"
          style={{ marginLeft: "1rem" }}
        >
          Editar
        </Link>
        <button
          type="button"
          className="nes-btn is-error"
          onClick={handleDelete}
          style={{ marginLeft: "1rem" }}
        >
          Eliminar
        </button>
      </div>

      <div className={styles.detailContainer}>
        <div
          className={`nes-container is-rounded is-dark ${styles.imageContainer}`}
        >
          <img
            src={pokemon.imageUrl}
            alt={pokemon.name}
            className={styles.image}
          />
        </div>

        <div className={`nes-container is-dark ${styles.statsContainer}`}>
          <p>Estadísticas</p>
          <div className="nes-table-responsive">
            <table className={`nes-table is-bordered is-dark ${styles.table}`}>
              <tbody>
                <tr>
                  <td>Tipo</td>
                  <td>{pokemon.type}</td>
                </tr>
                <tr>
                  <td>PS</td>
                  <td>
                    <progress
                      className="nes-progress is-success"
                      value={pokemon.hp}
                      max="100"
                    ></progress>
                  </td>
                </tr>
                <tr>
                  <td>Ataque</td>
                  <td>
                    <progress
                      className="nes-progress is-error"
                      value={pokemon.attack}
                      max="100"
                    ></progress>
                  </td>
                </tr>
                <tr>
                  <td>Defensa</td>
                  <td>
                    <progress
                      className="nes-progress is-warning"
                      value={pokemon.defense}
                      max="100"
                    ></progress>
                  </td>
                </tr>
                <tr>
                  <td>Velocidad</td>
                  <td>
                    <progress
                      className="nes-progress is-primary"
                      value={pokemon.speed}
                      max="100"
                    ></progress>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
