import React from "react";
import styles from "../../../Estilos/Formulario.module.css";
import Select from "react-select";

export const camposEstado = {
  examen: "",
  alumno: "",
  nota: "",
  estadoInscripcionExamen: "",
};

export function CamposFormulario({
  entidad,
  handleChange,
  modo,
  idExamen,
  examenes,
  alumnos,
  alumnosCargados,
}) {
  return (
    <>
      {/* Controlo la visualizacion*/}
      {modo === "AGREGAR" && (
        <>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Examen:</label>
            <select
              name="examen"
              value={idExamen ? idExamen : entidad.examen.idExamen || ""}
              onChange={handleChange}
              required
              disabled={idExamen}
              className={styles.input}
            >
              <option value="">Seleccionar una opción</option>
              {Array.isArray(examenes) &&
                examenes.map((item) => (
                  <option key={item.idExamen} value={item.idExamen}>
                    {item.materiaNombre +
                      " - " +
                      item.docenteNombre +
                      " - " +
                      item.fechaExamen}
                  </option>
                ))}
            </select>
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Alumnos:</label>
            <Select
              isMulti
              options={alumnos}
              value={entidad.alumno}
              onChange={(opcionesSeleccionadas) =>
                handleChange(opcionesSeleccionadas, "alumno")
              }
              isDisabled={!alumnosCargados}
              placeholder="Selecciona algunas opciones"
            />
          </div>
        </>
      )}
      {/* Controlo la visualizacion de todos estos*/}
      {modo === "ACTUALIZAR" && (
        <>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Examen:</label>
            <input
              type="text"
              name="examen"
              value={
                entidad.examen.materiaNombre +
                " - " +
                entidad.examen.docenteNombre +
                " - " +
                entidad.examen.fechaExamen
              }
              onChange={handleChange}
              disabled
              className={styles.input}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Alumno:</label>
            <input
              type="text"
              name="alumno"
              value={
                entidad.alumno.nombreCompleto + " - " + entidad.alumno.cedula
              }
              onChange={handleChange}
              disabled
              className={styles.input}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Nota:</label>
            <input
              type="number"
              name="nota"
              value={entidad.nota}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Estado:</label>
            <select
              name="estadoInscripcionExamen"
              value={entidad.estadoInscripcionExamen}
              onChange={handleChange}
              className={styles.input}
            >
              <option value="">Seleccionar una opción</option>
              <option value="INACTIVO">INACTIVO</option>
            </select>
          </div>
        </>
      )}
    </>
  );
}
