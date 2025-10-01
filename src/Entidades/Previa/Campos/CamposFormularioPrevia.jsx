import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  materia: "",
  previa: "",
  eTipoPrevia: "",
};

export function CamposFormulario({ entidad, handleChange, modo, materias }) {
  return (
    <>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Materia:</label>
        <select
          name="materia"
          value={entidad.materia.idMaterias || ""}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          {Array.isArray(materias) &&
            materias.map((item) => (
              <option key={item.idMaterias} value={item.idMaterias}>
                {item.nombre + " - " + item.programaEstudiantil.nombre}
              </option>
            ))}
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Previa:</label>
        <select
          name="previa"
          value={entidad.previa.idMaterias || ""}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          {Array.isArray(materias) &&
            materias.map((item) => (
              <option key={item.idMaterias} value={item.idMaterias}>
                {item.nombre + " - " + item.programaEstudiantil.nombre}
              </option>
            ))}
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Tipo previa:</label>
        <select
          name="eTipoPrevia"
          value={entidad.eTipoPrevia}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value="PREVIA_TOTAL">PREVIA TOTAL</option>
          <option value="PREVIA_PARCIAL">PREVIA PARCIAL</option>
        </select>
      </div>
    </>
  );
}
