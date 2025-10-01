import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import TablaDatos from "../../../Componentes/TablaDatos";
import {
  filtrarDatosObtenidosArray,
  filtrarCamposModificadosArray,
} from "../../../Utils/funcionesModificarEntidad.js";
import { obtener, agregar } from "../../../Servicios/ServicioCRUD";
import { verificarFiltro } from "../../../Utils/varios";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaAsignarNotasInscripcionesExamenes = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidades, setEntidades] = useState([]);
  const [entidadesOriginales, setEntidadesOriginales] = useState();
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    entidades: false,
  });
  const [filtros, setFiltros] = useState({
    ID: "",
    cedula: "",
    alumno: "",
  });

  const camposEstado = {
    idInscripcionExamen: "",
    cedula: "",
    alumnoNombre: "",
    nota: "",
  };
  const camposTabla = [
    {
      name: "ID",
      selector: (row) => row?.idInscripcionExamen ?? "",
      sortable: true,
    },
    { name: "Cédula", selector: (row) => row?.cedula ?? "", sortable: true },
    {
      name: "Alumno",
      selector: (row) => row?.alumnoNombre ?? "",
      sortable: true,
    },
    { name: "Nota", selector: (row) => row?.nota ?? "", sortable: true },
  ];

  // Cargar inscripciones examenes
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(
          endpoints.obtenerInscripcionesPorExamen,
          id
        );
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setMostrarAlerta(true);
          setAlertas([
            { texto: mensajes.sinDatos },
          ]);
          return;
        }
        // Obtengo solo las claves que necesito
        const datosFiltrados = filtrarDatosObtenidosArray(
          camposEstado,
          datos.data
        );
        setEntidades(datosFiltrados);
        setEntidadesOriginales(datosFiltrados);
        setDatosCargados((prev) => ({ ...prev, entidades: true }));
      } catch (error) {
        setMostrarAlerta(true);
        setAlertas([
          {
            texto: mensajes.error,
            tipo: "ERROR",
          },
        ]);
      } finally {
        setMostrarCargando(false);
      }
    };
    obtenerDatos();
  }, []);

  // Validar los datos array
  function validarDatosArray(arrayDatos) {
    for (const datos of arrayDatos) {
      for (const [key, value] of Object.entries(datos)) {
        // Validación específica para la clave "nota"
        if (key === "nota") {
          // Convertir "nota" a número
          const nota = Number(value);
          if (
            !Number.isInteger(nota) || // Validar que sea un entero
            nota < 0 || // Validar que sea mayor o igual a 0
            nota > 100 // Validar que sea menor o igual a 100
          ) {
            return false;
          }
        }
      }
    }

    return true;
  }

  // Filtrar
  const filtrar = () => {
    return entidades.filter((entidad) => {
      const filtro1 = verificarFiltro(entidad.idInscripcionExamen, filtros.ID);
      const filtro2 = verificarFiltro(entidad.cedula, filtros.cedula);
      const filtro3 = verificarFiltro(entidad.alumnoNombre, filtros.alumno);
      return filtro1 && filtro2 && filtro3;
    });
  };

  // Manejar los cambios en los campos de la tabla y actualizar el estado
  const handleChange = (e, id) => {
    const { name, value } = e.target;

    // Buscar el índice del objeto con el id correspondiente
    const index = entidades.findIndex(
      (entidad) => entidad.idInscripcionExamen === id
    );

    if (index !== -1) {
      // Actualizar el array con el nuevo valor
      setEntidades((prevEntidades) =>
        prevEntidades.map((entidad, idx) =>
          idx === index ? { ...entidad, [name]: value } : entidad
        )
      );
    }
  };

  // Manejar el envío del formulario
  const handleSubmit = () => {
    // Obtengo los datos modificados
    let camposModificados = filtrarCamposModificadosArray(
      entidades,
      entidadesOriginales,
      "idInscripcionExamen"
    );

    // Valido los datos
    if (!validarDatosArray(camposModificados)) {
      setAlertas([
        {
          texto: mensajes.datosInvalidos,
        },
      ]);
      setMostrarAlerta(true);
      return;
    }

    // Ver si los datos cambiaron
    if (Object.keys(camposModificados).length === 0) {
      alert("No se realizaron cambios");
      return;
    }

    // Guardo esos datos para luego decidir si ponerlos como originales
    const datosOriginales = [...entidades];

    // El "filtrarCamposModificadosArray" envia solo los datos de inputs y su id
    setCargando(true);
    setMostrarCargando(true);
    agregar(endpoints.asignarNotasInscripcionesExamenes, camposModificados)
      .then(() => {
        setAlertas([{ texto: mensajes.exito, tipo: "EXITO" }]);
      })
      .catch(() => {
        setAlertas([{ texto: mensajes.error, tipo: "ERROR" }]);
      })
      .finally(() => {
        setCargando(false);
        setMostrarCargando(false);
        setMostrarAlerta(true);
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
        titulo="Asignar notas a los examenes"
        rutaVolver={rutas.obtenerExamenes}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        tipoEntidad={"InscripcionExamen"}
        textoBoton={cargando ? "Cargando..." : "Guardar Cambios"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={cargando || !datosCargados.entidades}
      />
    </>
  );
};

export default PaginaAsignarNotasInscripcionesExamenes;
