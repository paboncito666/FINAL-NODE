// Importar Outlet para renderizar rutas hijas y Link para navegación
import { Outlet, Link } from "@tanstack/react-router";
import styles from "./root.module.css";

// Componente Root: Layout principal de la aplicación
export const Root = () => {
  return (
    <div className={styles.container}>
      {/* Cabecera de la aplicación */}
      <header className={styles.header}>
        <div className="nes-container is-dark with-title">
          <p className="title">Pokemon App</p>
          <p>Atrapalos a todos!</p>
        </div>
        {/* Navegación principal */}
        <nav>
          <div
            className={`nes-container is-rounded is-dark ${styles.navContainer}`}
          >
            <div className={styles.navLinks}>
              {/* Enlace a la página de inicio */}
              <Link to="/" className="nes-btn is-primary">
                Inicio
              </Link>
              {/* Enlace a la página de crear */}
              <Link to="/create" className="nes-btn is-success">
                Crear
              </Link>
            </div>
          </div>
        </nav>
      </header>
      {/* Contenido principal: Aquí se renderizan las rutas hijas */}
      <main>
        <Outlet />
      </main>
    </div>
  );
};
