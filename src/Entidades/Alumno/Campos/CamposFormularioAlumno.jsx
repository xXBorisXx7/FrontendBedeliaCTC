import React from "react";
import styles from "../../../Estilos/Formulario.module.css";
import Select from "react-select";

export const camposEstado = {
  cedula: "",
  password: "",
  nombreCompleto: "",
  programaEstudiantil: [],
  celular: "",
  mail: "",
  domicilio: "",
  ciudad: "",
  institucionProveniente: "",
  ultimoAñoCursado: "",
  ultimoAñoAprobado: "",
  fechaNacimiento: "",
  descuentos: [],
  cuotaAlDia: "",
};

export function CamposFormulario({
  entidad,
  handleChange,
  modo,
  programasEstudiantiles,
  programasFiltrados,
  programasNuevos,
  ciudades,
  descuentos,
}) {
  return (
    <>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Cédula:</label>
        <input
          type="text"
          name="cedula"
          value={entidad.cedula}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Contraseña:</label>
        <input
          type="password"
          name="password"
          value={entidad.password}
          onChange={handleChange}
          pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W)[A-Za-z\d\W]{12,64}$"
          title="La contraseña debe tener entre 12 y 64 caracteres, incluir al menos una mayúscula, una minúscula, un número y un carácter especial."
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nombre completo:</label>
        <input
          type="text"
          name="nombreCompleto"
          value={entidad.nombreCompleto}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      {/* Controlo la visualizacion*/}
      {modo === "ACTUALIZAR" && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Programas estudiantiles actuales:</label>
          <textarea
            name="programaEstudiantil"
            value={entidad.programaEstudiantil
              .map((programa) => programa.label)
              .join(", ")}
            onChange={handleChange}
            disabled
            className={styles.input}
            rows={4}
            cols={50}
          />
        </div>
      )}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Asignar programas estudiantiles:</label>
        <Select
          isMulti
          options={
            modo === "AGREGAR" ? programasEstudiantiles : programasFiltrados
          }
          value={
            modo === "AGREGAR" ? entidad.programaEstudiantil : programasNuevos
          }
          onChange={(opcionesSeleccionadas) =>
            handleChange(
              opcionesSeleccionadas,
              modo === "AGREGAR" ? "programaEstudiantil" : "programasNuevos"
            )
          }
          placeholder="Selecciona algunas opciones"
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Celular:</label>
        <input
          type="tel"
          name="celular"
          value={entidad.celular}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Email:</label>
        <input
          type="email"
          name="mail"
          value={entidad.mail}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Domicilio:</label>
        <input
          type="text"
          name="domicilio"
          value={entidad.domicilio}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Ciudad:</label>
        <select
          name="ciudad"
          value={entidad.ciudad.ciudadId || ""}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          {Array.isArray(ciudades) &&
            ciudades.map((item) => (
              <option key={item.ciudadId} value={item.ciudadId}>
                {item.nombre + " - " + item.pais}
              </option>
            ))}
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Institución proveniente:</label>
        <select
          name="institucionProveniente"
          value={entidad.institucionProveniente}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value="LICEO">LICEO</option>
          <option value="UTU">UTU</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Último año cursado:</label>
        <input
          type="text"
          name="ultimoAñoCursado"
          value={entidad.ultimoAñoCursado}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Último año aprobado:</label>
        <input
          type="text"
          name="ultimoAñoAprobado"
          value={entidad.ultimoAñoAprobado}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Fecha de nacimiento:</label>
        <input
          type="date"
          name="fechaNacimiento"
          value={entidad.fechaNacimiento}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Descuentos:</label>
        <Select
          isMulti
          options={descuentos}
          value={entidad.descuentos}
          onChange={(opcionesSeleccionadas) =>
            handleChange(opcionesSeleccionadas, "descuentos")
          }
          placeholder="Selecciona algunas opciones"
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Cuota al día:</label>
        <select
          name="cuotaAlDia"
          value={entidad.cuotaAlDia}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value={true}>Si</option>
          <option value={false}>No</option>
        </select>
      </div>
    </>
  );
}
