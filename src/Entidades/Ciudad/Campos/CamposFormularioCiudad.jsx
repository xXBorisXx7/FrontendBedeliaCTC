import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  nombre: "",
  departamento: "",
  pais: "",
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
        <label className={styles.label}>Departamento:</label>
        <input
          type="text"
          name="departamento"
          value={entidad.departamento}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>País:</label>
        <input
          type="text"
          name="pais"
          value={entidad.pais}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
    </>
  );
}