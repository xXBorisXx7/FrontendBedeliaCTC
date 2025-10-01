import React, { useState, useEffect } from "react";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import { useAuth } from "../../../Componentes/AuthContext";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla as camposTablaAlumno } from "../Campos/CamposTablaAlumno";
import { camposTabla as camposTablaInscripcionDictado } from "../../InscripcionDictadoMateria/Campos/CamposTablaInscripcionDictadoMateria";
import { camposTabla as camposTablaInscripcionExamen } from "../../InscripcionExamen/Campos/CamposTablaInscripcionExamen";
import { camposTabla as camposTablaProgramaEstudiantil } from "../../ProgramaEstudiantil/Campos/CamposTablaProgramaEstudiantil";
import styles from "../../../Estilos/TablaDatos.module.css";
import ObtenerEscolaridadButton from "../../../Componentes/ObtenerEscolaridadButton";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerInscripcionesAlumno() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useAuth();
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

  const camposTablaAlumnoFiltrado = camposTablaAlumno.filter(
    (campo) => campo.name !== "ID"
  );

  const camposTablaInscripcionDictadoFiltrado =
    camposTablaInscripcionDictado.filter(
      (campo) => campo.name !== "ID" && campo.name !== "Alumno"
    );

  const camposTablaInscripcionExamenFiltrado =
    camposTablaInscripcionExamen.filter(
      (campo) => campo.name !== "ID" && campo.name !== "Alumno"
    );

  const camposTablaProgramaEstudiantilFiltrado =
    camposTablaProgramaEstudiantil.filter((campo) => campo.name !== "ID");

  return (
    <>
      {mostrarCargando ? <Cargando /> : null}
      {mostrarAlerta ? (
        <Alerta mostrar={setMostrarAlerta} alertas={alertas} />
      ) : null}
      <div className={styles.headerContainer}>
        <h1 className={styles.header}>Seguimiento académico</h1>
      </div>
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Información personal
      </h2>
      <ObtenerEscolaridadButton id={id} />

      <TablaDatos
        campos={camposTablaAlumnoFiltrado}
        datos={[entidad]}
        quitarPaginacion
      />
      <br />
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Lista de inscripciones de dictados
      </h2>
      <TablaDatos
        campos={camposTablaInscripcionDictadoFiltrado}
        datos={entidad.inscripcionesDictadoMaterias}
      />
      <br />
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Lista de inscripciones de exámenes
      </h2>
      <TablaDatos
        campos={camposTablaInscripcionExamenFiltrado}
        datos={entidad.examenes}
      />
      <br />
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Lista de programas estudiantiles
      </h2>
      <TablaDatos
        campos={camposTablaProgramaEstudiantilFiltrado}
        datos={entidad.programaEstudiantil}
      />
    </>
  );
}

export default PaginaObtenerInscripcionesAlumno;
