import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaInscripcionDictadoMateria";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerInscripcionesDictadosMaterias() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidades, setEntidades] = useState([]);
  const [filtros, setFiltros] = useState({
    ID: "",
    alumno: "",
    materia: "",
    programa: "",
    estado: "",
  });

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await obtener(
          endpoints.obtenerInscripcionesDictadosMaterias
        );
        if (!respuesta.data || respuesta.data.length === 0) {
          setMostrarAlerta(true);
          setAlertas([{ texto: mensajes.sinDatos }]);
          return;
        }
        setEntidades(respuesta.data);
      } catch (error) {
        setMostrarAlerta(true);
        setAlertas([{ texto: mensajes.error, tipo: "ERROR" }]);
      } finally {
        setMostrarCargando(false);
      }
    };
    obtenerDatos();
  }, []);

  // Filtrar
  const filtrar = () => {
    return entidades.filter((entidad) => {
      const filtro1 = verificarFiltro(
        entidad.idInscripcioneDictadoMateria,
        filtros.ID
      );
      const filtro2 = verificarFiltro(
        entidad.alumno?.nombreCompleto,
        filtros.alumno
      );
      const filtro3 = verificarFiltro(entidad.nombreMateria, filtros.materia);
      const filtro4 = verificarFiltro(
        entidad.programaEstudiantil?.nombre,
        filtros.programa
      );
      const filtro5 = verificarFiltro(
        entidad.estadoInscripcionDictado,
        filtros.estado
      );
      return filtro1 && filtro2 && filtro3 && filtro4 && filtro5;
    });
  };

  return (
    <>
      {mostrarCargando ? <Cargando /> : null}
      {mostrarAlerta ? (
        <Alerta mostrar={setMostrarAlerta} alertas={alertas} />
      ) : null}
      <TablaDatos
        campos={camposTabla}
        datos={filtrar()}
        filtros={filtros}
        setFiltros={setFiltros}
        txtAgregarLote={"Registrar múltiples inscripciones"}
        rutaAgregarLote={rutas.agregarInscripcionesDictadosMaterias}
        rutaModificar={rutas.actualizarInscripcionDictadoMateria}
        titulo="Lista de inscripciones a dictados"
      />
    </>
  );
}

export default PaginaObtenerInscripcionesDictadosMaterias;
