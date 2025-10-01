import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../Estilos/Formulario.module.css";
import { scrollToTop } from "../Utils/varios";

const Formulario = ({
  children,
  titulo,
  onSubmit,
  textoBoton,
  deshabilitado,
  rutaVolver,
  login,
}) => {
  const navigate = useNavigate();
  return (
    <form onSubmit={onSubmit} className={`${styles.formContainer} ${login ? styles.formContainerCentrado : ''}`}>
      <h2 className={styles.title}>{titulo}</h2>
      {children}
      <div className={styles.buttonContainer}>
        {rutaVolver && (
          <button
            type="button"
            className={styles.button}
            onClick={() => {
              scrollToTop();
              navigate(rutaVolver);
            }}
          >
            Volver
          </button>
        )}
        <button
          type="submit"
          className={`${styles.button} ${login ? styles.buttonSkyblue : styles.buttonGreen}`}
          disabled={deshabilitado}
        >
          {textoBoton}
        </button>
      </div>
    </form>
  );
};

export default Formulario;
