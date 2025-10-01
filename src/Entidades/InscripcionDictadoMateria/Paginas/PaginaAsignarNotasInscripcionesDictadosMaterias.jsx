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

const PaginaAsignarNotasInscripcionesDictadosMaterias = () => {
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
    idInscripcioneDictadoMateria: "",
    cedula: "",
    nombreAlumno: "",
    inasistencias: "",
    notaFinal: "",
  };

  const camposTabla = [
    {
      name: "ID",
      selector: (row) => row?.idInscripcioneDictadoMateria ?? "",
      sortable: true,
    },
    { name: "Cédula", selector: (row) => row?.cedula ?? "", sortable: true },
    {
      name: "Alumno",
      selector: (row) => row?.nombreAlumno ?? "",
      sortable: true,
    },
    {
      name: "Inasistencias",
      selector: (row) => row?.inasistencias ?? "",
      sortable: true,
    },
    {
      name: "Nota final",
      selector: (row) => row?.notaFinal ?? "",
      sortable: true,
    },
  ];

  // Cargar inscripciones dictados
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(
          endpoints.obtenerInscripcionesPorDictado,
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

  // Validar los inputs del array
  function validarDatosArray(arrayDatos) {
    for (const datos of arrayDatos) {
      let inasistencias = null;
      let notaFinal = null;

      for (const [key, value] of Object.entries(datos)) {
        // Convertir el valor a número
        const valueConvertido = Number(value);

        // Validación específica para la clave "inasistencias"
        if (key === "inasistencias") {
          if (value === "") {
            inasistencias = null;
            continue;
          }
          inasistencias = valueConvertido;
          if (!Number.isInteger(inasistencias) || inasistencias < 0) {
            return false;
          }
        }

        // Validación específica para la clave "notaFinal"
        if (key === "notaFinal") {
          if (value === "") {
            notaFinal = null;
            continue;
          }
          notaFinal = valueConvertido;
          if (
            !Number.isInteger(notaFinal) ||
            notaFinal < 0 ||
            notaFinal > 100
          ) {
            return false;
          }
        }
      }

      // Validación de inasistencias y notaFinal: si uno tiene valor, el otro debe tenerlo también
      if (
        (inasistencias !== null && notaFinal === null) || // Inasistencias tiene valor, pero notaFinal está vacío
        (notaFinal !== null && inasistencias === null) // notaFinal tiene valor, pero inasistencias está vacío
      ) {
        return false; // Si uno tiene valor y el otro no, es inválido
      }
    }

    return true;
  }

  // Filtrar
  const filtrar = () => {
    return entidades.filter((entidad) => {
      const filtro1 = verificarFiltro(
        entidad.idInscripcioneDictadoMateria,
        filtros.ID
      );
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
      (entidad) => entidad.idInscripcioneDictadoMateria === id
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
      "idInscripcioneDictadoMateria"
    );

    // Valido los datos
    if (!validarDatosArray(camposModificados)) {
      setAlertas([
        {
          texto:
            mensajes.datosInvalidos +
            " Si ingresaste un dato, asegúrate de completar el campo relacionado",
        },
      ]);
      setMostrarAlerta(true);
      return;
    }

    // Elimino los datos que no deben enviarse vacios
    camposModificados = camposModificados.filter(
      (obj) => !(obj.notaFinal === "" && obj.inasistencias === "")
    );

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
    agregar(
      endpoints.asignarNotasInscripcionesDictadosMaterias,
      camposModificados
    )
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
        titulo="Asignar notas a los dictados"
        rutaVolver={rutas.obtenerDictadosMaterias}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        tipoEntidad={"InscripcionDictado"}
        textoBoton={cargando ? "Cargando..." : "Guardar Cambios"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={cargando || !datosCargados.entidades}
      />
    </>
  );
};

export default PaginaAsignarNotasInscripcionesDictadosMaterias;
