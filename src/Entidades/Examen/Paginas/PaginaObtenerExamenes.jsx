import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaExamen";
import { useAuth } from "../../../Componentes/AuthContext";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerExamenes() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidades, setEntidades] = useState([]);
  const { rol, id } = useAuth();
  const [filtros, setFiltros] = useState({
    ID: "",
    materia: "",
    ...(rol === "ADMINISTRATIVO" && { docente: "" }),
    programa: "",
    estado: "",
    fecha: "",
  });

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const endpoint =
          rol === "ADMINISTRATIVO"
            ? endpoints.obtenerExamenes
            : endpoints.obtenerExamenesPorDocente;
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
      const filtro1 = verificarFiltro(entidad.idExamen, filtros.ID);
      const filtro2 = verificarFiltro(entidad.materiaNombre, filtros.materia);
      const filtro3 = filtros.docente
        ? verificarFiltro(entidad.docenteNombre, filtros.docente)
        : true;
      const filtro4 = verificarFiltro(
        entidad.programaEstudiantil?.nombre,
        filtros.programa
      );
      const filtro5 = verificarFiltro(entidad.estadoExamen, filtros.estado);
      const filtro6 = verificarFiltro(entidad.fechaExamen, filtros.fecha);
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
        txtAgregar={"Registrar examen"}
        rutaAgregar={rol === "ADMINISTRATIVO" ? rutas.agregarExamen : undefined}
        rutaModificar={
          rol === "ADMINISTRATIVO" ? rutas.actualizarExamen : undefined
        }
        rutaAsignarNotas={rutas.asignarNotasInscripcionesExamenes}
        rutaVer={rol === "ADMINISTRATIVO" ? rutas.verExamen : undefined}
        rutaInscribir={
          rol === "ADMINISTRATIVO"
            ? rutas.agregarInscripcionesExamenes
            : undefined
        }
        titulo="Lista de examenes"
      />
    </>
  );
}

export default PaginaObtenerExamenes;
