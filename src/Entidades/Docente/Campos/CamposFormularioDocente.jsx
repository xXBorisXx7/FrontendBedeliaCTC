import React from "react";
import styles from "../../../Estilos/Formulario.module.css";

export const camposEstado = {
  cedula: "",
  password: "",
  nombreCompleto: "",
  celular: "",
  mail: "",
  domicilio: "",
  ciudad: "",
  estadoEmpleado: "",
};

export function CamposFormulario({ entidad, handleChange, modo, ciudades }) {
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
        <label className={styles.label}>Estado:</label>
        <select
          name="estadoEmpleado"
          value={entidad.estadoEmpleado}
          onChange={handleChange}
          required={modo === "AGREGAR"}
          className={styles.input}
        >
          <option value="">Seleccionar una opción</option>
          <option value="ACTIVO">ACTIVO</option>
          <option value="INACTIVO">INACTIVO</option>
        </select>
      </div>
    </>
  );
}
