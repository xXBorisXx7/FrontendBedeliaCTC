import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  materia: "",
  alumnos: "",
  valorCreditos: "",
  institucionCursada: "",
  estadoRivalida: "PENDIENTE",
  inscripciones: "",
};

export function CamposFormulario({
  entidad,
  handleChange,
  modo,
  materias,
  alumnos,
}) {
  return (
    <>
      {/* Controlo la visualizacion*/}
      {modo === "AGREGAR" && (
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
            <label className={styles.label}>Alumno:</label>
            <select
              name="alumnos"
              value={entidad.alumnos.id || ""}
              onChange={handleChange}
              required={modo === "AGREGAR"}
              className={styles.input}
            >
              <option value="">Seleccionar una opción</option>
              {Array.isArray(alumnos) &&
                alumnos.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nombreCompleto + " - " + item.cedula}
                  </option>
                ))}
            </select>
          </div>
        </>
      )}
      {/* Controlo la visualizacion*/}
      {modo === "ACTUALIZAR" && (
        <>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Materia:</label>
            <input
              type="text"
              name="materia"
              value={entidad.materia.nombre || ""}
              onChange={handleChange}
              disabled
              className={styles.input}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Alumno:</label>
            <input
              type="text"
              name="alumnos"
              value={
                Array.isArray(entidad.inscripciones) &&
                entidad.inscripciones.length > 0
                  ? entidad.inscripciones[0].nombreAlumno +
                    " - " +
                    entidad.inscripciones[0].cedula
                  : ""
              }
              onChange={handleChange}
              disabled
              className={styles.input}
            />
          </div>
        </>
      )}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Valor creditos:</label>
        <input
          type="number"
          name="valorCreditos"
          value={entidad.valorCreditos}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Institucion cursada:</label>
        <input
          type="text"
          name="institucionCursada"
          value={entidad.institucionCursada}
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
          name="estadoRivalida"
          value={entidad.estadoRivalida}
          onChange={handleChange}
          className={styles.input}
        >
          <option value={"PENDIENTE"}>PENDIENTE</option>
          <option value={"CONFIRMADO"}>CONFIRMADO</option>
        </select>
      </div>)}
    </>
  );
}
