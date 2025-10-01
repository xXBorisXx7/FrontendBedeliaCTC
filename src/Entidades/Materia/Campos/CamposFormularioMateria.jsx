import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  nombre: "",
  codigoCorto: "",
  semestrPertenece: "",
  programaEstudiantil: "",
};

export function CamposFormulario({ entidad, handleChange, modo, programasEstudiantiles }) {
  return (
    <>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nombre:</label>
        <textarea
          type="text"
          name="nombre"
          value={entidad.nombre}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Codigo corto:</label>
        <input
          type="text"
          name="codigoCorto"
          value={entidad.codigoCorto}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Semestre al que pertenece:</label>
        <input
          type="number"
          name="semestrPertenece"
          value={entidad.semestrPertenece}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Programa estudiantil:</label>
        <select
          name="programaEstudiantil"
          value={entidad.programaEstudiantil.pgEstudiantilId || ""}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          {Array.isArray(programasEstudiantiles) &&
            programasEstudiantiles.map((item) => (
              <option key={item.pgEstudiantilId} value={item.pgEstudiantilId}>
                {item.nombre}
              </option>
            ))}
        </select>
      </div>
    </>
  );
}