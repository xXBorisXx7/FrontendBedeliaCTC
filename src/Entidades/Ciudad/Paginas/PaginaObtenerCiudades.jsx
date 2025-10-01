import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import { obtener } from "../../../Servicios/ServicioCRUD";
import { camposTabla } from "../Campos/CamposTablaCiudad";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

function PaginaObtenerCiudades() {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidades, setEntidades] = useState([]);
  const [filtros, setFiltros] = useState({
    ID: "",
    nombre: "",
    departamento: "",
    pais: "",
  });

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await obtener(endpoints.obtenerCiudades);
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
      const filtro1 = verificarFiltro(entidad.ciudadId, filtros.ID);
      const filtro2 = verificarFiltro(entidad.nombre, filtros.nombre);
      const filtro3 = verificarFiltro(
        entidad.departamento,
        filtros.departamento
      );
      const filtro4 = verificarFiltro(entidad.pais, filtros.pais);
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
        txtAgregar={"Registrar ciudad"}
        rutaAgregar={rutas.agregarCiudad}
        rutaModificar={rutas.actualizarCiudad}
        titulo="Lista de ciudades"
      />
    </>
  );
}

export default PaginaObtenerCiudades;
