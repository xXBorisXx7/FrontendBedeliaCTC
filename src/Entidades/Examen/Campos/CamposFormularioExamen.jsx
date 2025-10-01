import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  materia: "",
  docente: "",
  fechaExamen: "",
  horaExamen: "",
  fechaClaseConsulta: "",
  horaClaseConsulta: "",
  notaMinimaAprovacion: "",
  estadoExamen: "",
  programaEstudiantil: "",
};

export function CamposFormulario({
  entidad,
  handleChange,
  modo,
  materias,
  docentes,
}) {
  return (
    <>
      {/* Controlo la visualizacion*/}
      {modo === "AGREGAR" && (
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
      )}
      {/* Controlo la visualizacion*/}
      {modo === "ACTUALIZAR" && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Materia:</label>
          <input
            type="text"
            name="materia"
            value={
              entidad.materia.nombre +
              " - " +
              entidad.programaEstudiantil.nombre
            }
            onChange={handleChange}
            disabled
            className={styles.input}
          />
        </div>
      )}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Docente:</label>
        <select
          name="docente"
          value={entidad.docente.id || ""}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          {Array.isArray(docentes) &&
            docentes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nombreCompleto + " - " + item.cedula}
              </option>
            ))}
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Fecha examen:</label>
        <input
          type="date"
          name="fechaExamen"
          value={entidad.fechaExamen}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Hora examen:</label>
        <input
          type="time"
          name="horaExamen"
          value={entidad.horaExamen}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Fecha clase de consulta:</label>
        <input
          type="date"
          name="fechaClaseConsulta"
          value={entidad.fechaClaseConsulta}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Hora clase de consulta:</label>
        <input
          type="time"
          name="horaClaseConsulta"
          value={entidad.horaClaseConsulta}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nota minima aprovación</label>
        <input
          type="number"
          name="notaMinimaAprovacion"
          value={entidad.notaMinimaAprovacion}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      {/* Controlo la visualizacion*/}
      {modo === "ACTUALIZAR" && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Estado:</label>
          <select
            name="estadoExamen"
            value={entidad.estadoExamen}
            onChange={handleChange}
            className={styles.input}
          >
            <option value="">Seleccionar una opción</option>
            <option value={"CONCLUIDO"}>Concluido</option>
            <option value={"CANCELADO"}>Cancelado</option>
          </select>
        </div>
      )}
    </>
  );
}
