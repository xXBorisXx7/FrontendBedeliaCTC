import React from "react";
import { useAuth } from "./AuthContext";
import styles from "../Estilos/BarraEncabezado.module.css";

const BarraEncabezado = () => {
  const { nombreCompleto, rol } = useAuth();
  let mensajeRol;
  switch (rol) {
    case "ADMINISTRATIVO":
      mensajeRol = "Administrador";
      break;
    case "DOCENTE":
      mensajeRol = "Docente";
      break;
    case "ALUMNO":
      mensajeRol = "Alumno";
      break;
    default:
      mensajeRol = "Rol no reconocido";
  }

  return (
    <header className={styles.stickyBar}>
      <div className={styles.container}>
        <h1 className={styles.logo}>CTC Salto - Bedelía</h1>
        <p>{nombreCompleto + " - " + mensajeRol}</p>
      </div>
    </header>
  );
};

export default BarraEncabezado;
