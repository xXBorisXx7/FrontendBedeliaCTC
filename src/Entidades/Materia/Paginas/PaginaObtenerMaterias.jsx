import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaMateria";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerMaterias() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidades, setEntidades] = useState([]);
  const [filtros, setFiltros] = useState({
    ID: "",
    nombre: "",
    codigo: "",
    semestre: "",
    programa: "",
  });

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await obtener(endpoints.obtenerMaterias);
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
      const filtro1 = verificarFiltro(entidad.idMaterias, filtros.ID);
      const filtro2 = verificarFiltro(entidad.nombre, filtros.nombre);
      const filtro3 = verificarFiltro(entidad.codigoCorto, filtros.codigo);
      const filtro4 = verificarFiltro(
        entidad.semestrPertenece,
        filtros.semestre
      );
      const filtro5 = verificarFiltro(
        entidad.programaEstudiantil?.nombre,
        filtros.programa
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
        txtAgregar={"Registrar materia"}
        rutaAgregar={rutas.agregarMateria}
        rutaModificar={rutas.actualizarMateria}
        rutaVer={rutas.verMateria}
        titulo="Lista de materias"
      />
    </>
  );
}

export default PaginaObtenerMaterias;
