import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaDictadoMateria";
import { useAuth } from "../../../Componentes/AuthContext";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerDictadosMaterias() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidades, setEntidades] = useState([]);
  const { rol, id } = useAuth();
  const [filtros, setFiltros] = useState({
    ID: "",
    materia: "",
    ...(rol !== "DOCENTE" && { docente: "" }),
    programa: "",
    semestre: "",
    estado: "",
  });

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const endpoint =
          rol === "DOCENTE"
            ? endpoints.obtenerDictadosPorDocente
            : endpoints.obtenerDictadosMaterias;
        const respuesta = await obtener(endpoint, rol === "DOCENTE" && id);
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
      const filtro1 = verificarFiltro(entidad.id, filtros.ID);
      const filtro2 = verificarFiltro(entidad.materiaNombre, filtros.materia);
      const filtro3 = filtros.docente
        ? verificarFiltro(entidad.nombreDocente, filtros.docente)
        : true;
      const filtro4 = verificarFiltro(
        entidad.programaEstudiantilNombre,
        filtros.programa
      );
      const filtro5 = verificarFiltro(entidad.semestre, filtros.semestre);
      const filtro6 = verificarFiltro(entidad.estadoMateria, filtros.estado);
      return filtro1 && filtro2 && filtro3 && filtro4 && filtro5 && filtro6;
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
        txtAgregar={"Registrar dictado"}
        rutaAgregar={
          rol === "ADMINISTRATIVO" ? rutas.agregarDictadoMateria : undefined
        }
        rutaModificar={
          rol === "ADMINISTRATIVO" ? rutas.actualizarDictadoMateria : undefined
        }
        rutaAsignarNotas={rutas.asignarNotasInscripcionesDictadosMaterias}
        rutaVer={rol === "ADMINISTRATIVO" ? rutas.verDictadoMateria : undefined}
        rutaInscribir={
          rol === "ADMINISTRATIVO"
            ? rutas.agregarInscripcionesDictadosMaterias
            : undefined
        }
        titulo="Lista de dictados"
      />
    </>
  );
}

export default PaginaObtenerDictadosMaterias;
