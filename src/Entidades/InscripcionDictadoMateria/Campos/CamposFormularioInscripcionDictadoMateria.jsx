import React from "react";
import styles from "../../../Estilos/Formulario.module.css";
import Select from "react-select";

export const camposEstado = {
  dictadoMateria: "",
  alumno: "",
  inasistencias: "",
  notaFinal: "",
  estadoInscripcionDictado: "",
};

export function CamposFormulario({
  entidad,
  handleChange,
  modo,
  idDictado,
  dictadosMaterias,
  alumnos,
  alumnosCargados,
}) {
  return (
    <>
      {/* Controlo la visualizacion*/}
      {modo === "AGREGAR" && (
        <>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Dictado:</label>
            <select
              name="dictadoMateria"
              value={idDictado ? idDictado : entidad.dictadoMateria.id || ""}
              onChange={handleChange}
              className={styles.input}
              required
              disabled={idDictado}
            >
              <option value="">Seleccionar una opción</option>
              {Array.isArray(dictadosMaterias) &&
                dictadosMaterias.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nombre +
                      " - " +
                      item.nombreDocente +
                      " - " +
                      item.programaEstudiantilNombre}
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
            <label className={styles.label}>Dictado:</label>
            <input
              type="text"
              name="dictadoMateria"
              value={
                entidad.dictadoMateria.nombre +
                " - " +
                entidad.dictadoMateria.nombreDocente +
                " - " +
                entidad.dictadoMateria.programaEstudiantilNombre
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
            <label className={styles.label}>Inasistencias:</label>
            <input
              type="number"
              name="inasistencias"
              value={entidad.inasistencias}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Nota final:</label>
            <input
              type="number"
              name="notaFinal"
              value={entidad.notaFinal}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Estado:</label>
            <select
              name="estadoInscripcionDictado"
              value={entidad.estadoInscripcionDictado}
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
