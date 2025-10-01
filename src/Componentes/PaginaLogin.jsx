import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { rutas } from "../Config/rutas";
import Formulario from "../Componentes/Formulario";
import styles from "../Estilos/Formulario.module.css";
import Cargando from "./Cargando";
import Alerta from "./Alerta";

const PaginaLogin = () => {
  const [mostrarCargando, setMostrarCargando] = useState(false);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [cedula, setCedula] = useState("");
  const [contraseña, setContraseña] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      setMostrarCargando(true);
      await login(cedula, contraseña);
      navigate(rutas.inicio);
    } catch (error) {
      setCedula("");
      setContraseña("");
      if (error.response) {
        setMostrarAlerta(true);
        setAlertas([
          { texto: "Error en la autenticación, verifica tus credenciales", tipo: "ERROR" },
        ]);
      } else if (error.request) {
        setMostrarAlerta(true);
        setAlertas([
          { texto: "No se pudo conectar al servidor, intenta más tarde", tipo: "ERROR" },
        ]);
      } else {
        setMostrarAlerta(true);
        setAlertas([{ texto: "Se produjo un error inesperado", tipo: "ERROR" }]);
      }
    } finally {
      setCargando(false);
      setMostrarCargando(false);
    }
  };

  const campos = (
    <>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Cedula:</label>
        <input
          type="text"
          value={cedula}
          onChange={(e) => setCedula(e.target.value)}
          className={styles.input}
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Contraseña:</label>
        <input
          type="password"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          className={styles.input}
          required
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
        titulo="Iniciar sesión"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Iniciar sesión"}
        deshabilitado={cargando}
        login={true}
      >
        {campos}
      </Formulario>
    </>
  );
};

export default PaginaLogin;
