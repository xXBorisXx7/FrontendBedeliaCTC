import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla as camposTablaAlumno } from "../Campos/CamposTablaAlumno";
import { camposTabla as camposTablaDescuento } from "../../../Entidades/Descuento/Campos/CamposTablaDescuento";
import { camposTabla as camposTablaPE } from "../../../Entidades/ProgramaEstudiantil/Campos/CamposTablaProgramaEstudiantil";
import styles from "../../../Estilos/TablaDatos.module.css";
import { scrollToTop } from "../../../Utils/varios";
import ObtenerEscolaridadButton from "../../../Componentes/ObtenerEscolaridadButton";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaVerAlumno() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidad, setEntidad] = useState([]);

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await obtener(endpoints.obtenerAlumnoPorId, id);
        // Controlar si esta vacio
        if (respuesta.data && Object.keys(respuesta.data).length === 0) {
          setMostrarAlerta(true);
          setAlertas([{ texto: mensajes.sinDatos }]);
          return;
        }
        setEntidad(respuesta.data);
      } catch (error) {
        setMostrarAlerta(true);
        setAlertas([{ texto: mensajes.error, tipo: "ERROR" }]);
      } finally {
        setMostrarCargando(false);
      }
    };
    obtenerDatos();
  }, []);

  return (
    <>
      {mostrarCargando ? <Cargando /> : null}
      {mostrarAlerta ? (
        <Alerta mostrar={setMostrarAlerta} alertas={alertas} />
      ) : null}
      <div className={styles.headerContainer}>
        <h1 className={styles.header}>Ver más información del alumno</h1>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <Link
          to={rutas.obtenerAlumnos}
          style={{ position: "absolute", left: 0 }}
        >
          <button
            onClick={scrollToTop}
            className={`${styles.addButton} ${styles.buttonSkyblue}`}
          >
            Volver
          </button>
        </Link>
        <h2 style={{ margin: "5px", color: "#333" }}>Información del alumno</h2>
      </div>
      <ObtenerEscolaridadButton id={id} />
      <TablaDatos
        campos={camposTablaAlumno}
        datos={[entidad]}
        quitarPaginacion
      />
      <br />
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Lista de descuentos
      </h2>
      <TablaDatos campos={camposTablaDescuento} datos={entidad.descuentos} />
      <br />
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Lista de programas estudiantiles
      </h2>
      <TablaDatos campos={camposTablaPE} datos={entidad.programaEstudiantil} />
    </>
  );
}

export default PaginaVerAlumno;
