import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  nombre: "",
  porcentaje: "",
};

export function CamposFormulario({ entidad, handleChange, modo }) {
  return (
    <>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={entidad.nombre}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Porcentaje:</label>
        <input
          type="number"
          name="porcentaje"
          value={entidad.porcentaje}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
    </>
  );
}
