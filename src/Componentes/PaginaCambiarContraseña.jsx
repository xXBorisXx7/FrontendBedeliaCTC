import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { rutas } from "../Config/rutas";
import { endpoints } from "../Config/endpoints";
import Formulario from "../Componentes/Formulario";
import { actualizar } from "../Servicios/ServicioCRUD";
import { validacionGeneral } from "../Utils/funcionesValidarDatos";
import styles from "../Estilos/Formulario.module.css";
import Cargando from "./Cargando";
import Alerta from "./Alerta";

const PaginaCambiarContraseña = () => {
  const [mostrarCargando, setMostrarCargando] = useState(false);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [contraseña, setContraseña] = useState("");
  const [repetirContraseña, setRepetirContraseña] = useState("");
  const { rol, id } = useAuth();
  const [cargando, setCargando] = useState(false);
  let url = "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    const { esCorrecto } = validacionGeneral(contraseña);
    if (!esCorrecto) {
      setMostrarAlerta(true);
      setAlertas([{ texto: "La contraseña no es valida" }]);
      setCargando(false);
      return;
    }
    if (contraseña !== repetirContraseña) {
      setMostrarAlerta(true);
      setAlertas([{ texto: "Las contraseñas no coinciden" }]);
      setCargando(false);
      return;
    }
    switch (rol) {
      case "ADMINISTRATIVO":
        url = endpoints.actualizarAdmin;
        break;
      case "DOCENTE":
        url = endpoints.actualizarDocente;
        break;
      case "ALUMNO":
        url = endpoints.actualizarAlumno;
        break;
      default:
        setMostrarAlerta(true);
        setAlertas([
          { texto: "Error, inicie sesion nuevamente", tipo: "ERROR" },
        ]);
        setCargando(false);
        return;
    }
    try {
      setMostrarCargando(true);
      await actualizar(url, id, { password: contraseña });
      setMostrarAlerta(true);
      setAlertas([{ texto: "La contraseña ha sido actualizada" }]);
    } catch (error) {
      setContraseña("");
      setRepetirContraseña("");
      if (error.response) {
        setMostrarAlerta(true);
        setAlertas([
          { texto: "El servidor rechazó la modificación", tipo: "ERROR" },
        ]);
      } else if (error.request) {
        setMostrarAlerta(true);
        setAlertas([
          {
            texto: "No se pudo conectar al servidor, intenta más tarde",
            tipo: "ERROR",
          },
        ]);
      } else {
        setMostrarAlerta(true);
        setAlertas([
          { texto: "Se produjo un error inesperado", tipo: "ERROR" },
        ]);
      }
    } finally {
      setCargando(false);
      setMostrarCargando(false);
    }
  };

  const campos = (
    <>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Nueva contraseña:</label>
        <input
          type="password"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W)[A-Za-z\d\W]{12,64}$"
          title="La contraseña debe tener entre 12 y 64 caracteres, incluir al menos una mayúscula, una minúscula, un número y un carácter especial."
          required
          className={styles.input}
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Repetir nueva contraseña:</label>
        <input
          type="password"
          value={repetirContraseña}
          onChange={(e) => setRepetirContraseña(e.target.value)}
          pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W)[A-Za-z\d\W]{12,64}$"
          title="La contraseña debe tener entre 12 y 64 caracteres, incluir al menos una mayúscula, una minúscula, un número y un carácter especial."
          required
          className={styles.input}
        />
      </div>
    </>
  );

  return (
    <>
      {mostrarCargando ? <Cargando /> : null}
      {mostrarAlerta ? (
        <Alerta mostrar={setMostrarAlerta} alertas={alertas} />
      ) : null}
      <Formulario
        titulo="Cambiar contraseña"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Cambiar"}
        deshabilitado={cargando}
      >
        {campos}
      </Formulario>
    </>
  );
};

export default PaginaCambiarContraseña;
