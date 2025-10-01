import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaMateria";
import styles from "../../../Estilos/TablaDatos.module.css";
import { scrollToTop } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaVerMateria() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidad, setEntidad] = useState([]);

  const camposTablaPrevia = [
    { name: "ID", selector: (row) => row?.id ?? "", sortable: true },
    {
      name: "Previa",
      selector: (row) => row?.previa?.nombre ?? "",
      sortable: true,
    },
    {
      name: "Tipo previa",
      selector: (row) => row?.eTipoPrevia ?? "",
      sortable: true,
    },
  ];

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await obtener(endpoints.obtenerMateriaPorId, id);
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
        <h1 className={styles.header}>Ver más información de la materia</h1>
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
          to={rutas.obtenerMaterias}
          style={{ position: "absolute", left: 0 }}
        >
          <button
            onClick={scrollToTop}
            className={`${styles.addButton} ${styles.buttonSkyblue}`}
          >
            Volver
          </button>
        </Link>
        <h2 style={{ margin: "5px", color: "#333" }}>
          Información de la materia
        </h2>
      </div>

      <TablaDatos campos={camposTabla} datos={[entidad]} quitarPaginacion />
      <br />
      <h2 style={{ margin: "5px", color: "#333", textAlign: "center" }}>
        Lista de previas
      </h2>
      <TablaDatos campos={camposTablaPrevia} datos={entidad.materiasPrevias} />
    </>
  );
}

export default PaginaVerMateria;
