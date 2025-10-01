import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaAlumno";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerAlumnos() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidades, setEntidades] = useState([]);
  const [filtros, setFiltros] = useState({
    ID: "",
    cedula: "",
    nombre: "",
    ciudad: "",
  });

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await obtener(endpoints.obtenerAlumnos);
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
      const filtro2 = verificarFiltro(entidad.cedula, filtros.cedula);
      const filtro3 = verificarFiltro(entidad.nombreCompleto, filtros.nombre);
      const filtro4 = verificarFiltro(entidad.ciudadNombre, filtros.ciudad);
      return filtro1 && filtro2 && filtro3 && filtro4;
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
        txtAgregar={"Registrar alumno"}
        rutaAgregar={rutas.agregarAlumno}
        rutaModificar={rutas.actualizarAlumno}
        rutaVer={rutas.verAlumno}
        titulo="Lista de alumnos"
      />
    </>
  );
}

export default PaginaObtenerAlumnos;
