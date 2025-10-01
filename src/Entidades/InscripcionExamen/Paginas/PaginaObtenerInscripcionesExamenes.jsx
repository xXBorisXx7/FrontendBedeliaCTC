import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaInscripcionExamen";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerInscripcionesExamenes() {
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
        const respuesta = await obtener(endpoints.obtenerInscripcionesExamenes);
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
      const filtro1 = verificarFiltro(entidad.idInscripcionExamen, filtros.ID);
      const filtro2 = verificarFiltro(entidad.alumnoNombre, filtros.alumno);
      const filtro3 = verificarFiltro(
        entidad.materiaExamenNombre,
        filtros.materia
      );
      const filtro4 = verificarFiltro(
        entidad.programaEstudiantil?.nombre,
        filtros.programa
      );
      const filtro5 = verificarFiltro(
        entidad.estadoInscripcionExamen,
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
        txtAgregar={"Registrar inscripción a examen"}
        txtAgregarLote={"Registrar múltiples inscripciones"}
        rutaAgregarLote={rutas.agregarInscripcionesExamenes}
        rutaModificar={rutas.actualizarInscripcionExamen}
        titulo="Lista de inscripciones a examenes"
      />
    </>
  );
}

export default PaginaObtenerInscripcionesExamenes;
