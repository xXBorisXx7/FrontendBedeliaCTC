import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  materia: "",
  docente: "",
  semestre: "",
  valorCreditos: "",
  fechaInicio: "",
  fechaFinal: "",
  requiereGanancia: "",
  notaMinimaAprovacion: "",
  exonerable: "",//quitar nota exonerable
  notaMinimaExonerable: "",
  examenObligatorio: "",//quitar exonerable y nota exonerable
  estadoMateria: "",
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
        <label className={styles.label}>Semestre:</label>
        <input
          type="number"
          name="semestre"
          value={entidad.semestre}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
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
        <label className={styles.label}>Fecha inicio:</label>
        <input
          type="date"
          name="fechaInicio"
          value={entidad.fechaInicio}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Fecha final:</label>
        <input
          type="date"
          name="fechaFinal"
          value={entidad.fechaFinal}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Requiere ganancia:</label>
        <select
          name="requiereGanancia"
          value={entidad.requiereGanancia}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value={true}>Si</option>
          <option value={false}>No</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nota minima aprovacion:</label>
        <input
          type="number"
          name="notaMinimaAprovacion"
          value={entidad.notaMinimaAprovacion}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Exonerable:</label>
        <select
          name="exonerable"
          value={entidad.exonerable}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value={true}>Si</option>
          <option value={false}>No</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nota minima exonerable:</label>
        <input
          type="number"
          name="notaMinimaExonerable"
          value={entidad.notaMinimaExonerable}
          onChange={handleChange}
          required={modo === "AGREGAR" && entidad.exonerable == true}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Examen obligatorio:</label>
        <select
          name="examenObligatorio"
          value={entidad.examenObligatorio}
          onChange={handleChange}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value={true}>Si</option>
          <option value={false}>No</option>
        </select>
      </div>
      {/* Controlo la visualizacion*/}
      {modo === "ACTUALIZAR" && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Estado:</label>
          <select
            name="estadoMateria"
            value={entidad.estadoMateria}
            onChange={handleChange}
            className={styles.input}
          >
            <option value="">Seleccionar una opción</option>
            <option value={"INICIADA"}>Iniciada</option>
            <option value={"FINALIZADA"}>Finalizada</option>
          </select>
        </div>
      )}
    </>
  );
}
