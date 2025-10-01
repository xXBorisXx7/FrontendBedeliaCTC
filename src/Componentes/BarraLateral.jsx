import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import styles from "../Estilos/BarraLateral.module.css";
import { rutas } from "../Config/rutas";
import { scrollToTop, scrollToTopContainer } from "../Utils/varios";

function BarraLateral() {
  const { rol, logout } = useAuth();
  const barraRef = useRef(null);
  const navigate = useNavigate();

  // Estado inicial de la barra lateral desde sessionStorage
  const [barraAbierta, setBarraAbierta] = useState(() => {
    const estadoGuardado = sessionStorage.getItem("estadoBarra");
    return estadoGuardado !== null ? JSON.parse(estadoGuardado) : true;
  });

  // Actualizar sessionStorage cuando el estado cambie
  useEffect(() => {
    sessionStorage.setItem("estadoBarra", JSON.stringify(barraAbierta));
  }, [barraAbierta]);

  // Ejecutar scrollToTopContainer cuando la barra se abre
  useEffect(() => {
    if (barraAbierta) {
      scrollToTopContainer(barraRef);
    }
  }, [barraAbierta]);

  // Cerrar sesion
  const handleLogout = () => {
    logout();
    navigate(rutas.login);
  };

  // Cerrar la barra lateral al hacer clic fuera de ella
  useEffect(() => {
    const handleClickFuera = (event) => {
      if (barraRef.current && !barraRef.current.contains(event.target)) {
        setBarraAbierta(false);
      }
    };
    document.addEventListener("mousedown", handleClickFuera);
    return () => {
      document.removeEventListener("mousedown", handleClickFuera);
    };
  }, []);

  return (
    <>
      {/* Botón de hamburguesa */}
      <button
        className={`${styles["sidebar-toggle"]} ${
          barraAbierta ? styles.hidden : ""
        }`}
        onClick={() => setBarraAbierta(true)}
      >
        ≡
      </button>

      {/* Contenedor de la barra lateral */}
      <div
        ref={barraRef}
        className={`${styles.container} ${barraAbierta ? styles.open : ""}`}
      >
        <h2 className={styles.heading}>Menu</h2>
        <ul>
          <li>
            <Link to={rutas.inicio} onClick={scrollToTop}>
              Inicio
            </Link>
          </li>
          {rol === "ADMINISTRATIVO" && (
            <>
              <li>
                <Link to={rutas.obtenerAlumnos} onClick={scrollToTop}>
                  Alumnos
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerDocentes} onClick={scrollToTop}>
                  Docentes
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerAdmins} onClick={scrollToTop}>
                  Administradores
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerMaterias} onClick={scrollToTop}>
                  Materias
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerPrevias} onClick={scrollToTop}>
                  Previas
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerRevalidas} onClick={scrollToTop}>
                  Revalidas
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerDictadosMaterias} onClick={scrollToTop}>
                  Dictados
                </Link>
              </li>
              <li>
                <Link
                  to={rutas.obtenerInscripcionesDictadosMaterias}
                  onClick={scrollToTop}
                >
                  Inscripciones a dictados
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerExamenes} onClick={scrollToTop}>
                  Examenes
                </Link>
              </li>
              <li>
                <Link
                  to={rutas.obtenerInscripcionesExamenes}
                  onClick={scrollToTop}
                >
                  Inscripciones a examenes
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerDescuentos} onClick={scrollToTop}>
                  Descuentos
                </Link>
              </li>
              <li>
                <Link
                  to={rutas.obtenerProgramasEstudiantiles}
                  onClick={scrollToTop}
                >
                  Programas estudiantiles
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerCiudades} onClick={scrollToTop}>
                  Ciudades
                </Link>
              </li>
            </>
          )}
          {rol === "DOCENTE" && (
            <>
              <li>
                <Link to={rutas.obtenerDictadosMaterias} onClick={scrollToTop}>
                  Dictados
                </Link>
              </li>
              <li>
                <Link to={rutas.obtenerExamenes} onClick={scrollToTop}>
                  Examenes
                </Link>
              </li>
            </>
          )}
          {rol === "ALUMNO" && (
            <>
              <li>
                <Link
                  to={rutas.obtenerInscripcionesAlumno}
                  onClick={scrollToTop}
                >
                  Ver inscripciones
                </Link>
              </li>
              <li>
                <Link to={rutas.inscribirseExamenes} onClick={scrollToTop}>
                  Inscribirse a exámenes
                </Link>
              </li>
            </>
          )}
        </ul>
        <hr className={styles["hr"]} />
        {/* Botón de cambiar contraseña */}
        <button
          className={styles["button"]}
          onClick={() => {
            scrollToTop();
            navigate(rutas.cambiarContraseña);
          }}
        >
          Cambiar contraseña
        </button>
        {/* Botón de cerrar sesión */}
        <button className={styles["logout-button"]} onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </>
  );
}

export default BarraLateral;
