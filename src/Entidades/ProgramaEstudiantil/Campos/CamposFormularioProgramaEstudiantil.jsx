import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  nombre: "",
  codCarrera: "",
  tipoPE: "",
  descripcion: "",
  duracionMeses: "",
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
        <label className={styles.label}>Codigo corto:</label>
        <input
          type="text"
          name="codCarrera"
          value={entidad.codCarrera}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Tipo PE:</label>
        <select
          name="tipoPE"
          value={entidad.tipoPE}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value="CURSO_CORTO">CURSO CORTO</option>
          <option value="CURSO_INTERMEDIO">CURSO INTERMEDIO</option>
          <option value="TECNICATURA">TECNICATURA</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Descripción:</label>
        <textarea
          name="descripcion"
          value={entidad.descripcion}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Duración (meses):</label>
        <input
          type="number"
          name="duracionMeses"
          value={entidad.duracionMeses}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
    </>
  );
}