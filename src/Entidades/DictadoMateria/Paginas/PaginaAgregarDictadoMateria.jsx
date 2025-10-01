import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import Formulario from "../../../Componentes/Formulario";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import { obtener, agregar } from "../../../Servicios/ServicioCRUD";
import {
  camposEstado,
  CamposFormulario,
} from "../Campos/CamposFormularioDictadoMateria";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaAgregarDictadoMateria = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidad, setEntidad] = useState(camposEstado);
  const [materias, setMaterias] = useState();
  const [docentes, setDocentes] = useState();
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    materias: false,
    docentes: false,
  });
  const [cargarFinalizado, setCargarFinalizado] = useState({
    materias: false,
    docentes: false,
  });

  // Controlar la barra de carga y las alertas grupales
  useEffect(() => {
    // Verificar si TODOS los procesos de carga han finalizado
    const todosFinalizados = Object.values(cargarFinalizado).every(
      (valor) => valor === true
    );

    if (todosFinalizados) {
      setMostrarCargando(false); // Ocultar la barra de carga

      // Ahora que TODO ha finalizado, verificar si algún dato no se cargó
      const algunIncompleto = Object.values(datosCargados).some(
        (valor) => valor === false
      );

      if (algunIncompleto) {
        setMostrarAlerta(true); // Mostrar alerta SOLO si algo falló
      }
    }
  }, [cargarFinalizado]);

  // Cargar materias
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerMaterias);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Materias" },
          ]);
          return;
        }
        setMaterias(datos.data);
        setDatosCargados((prev) => ({ ...prev, materias: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Materias", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, materias: true }));
      }
    };
    obtenerDatos();
  }, []);

  // Cargar docentes
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerDocentes);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Docentes" },
          ]);
          return;
        }
        setDocentes(datos.data);
        setDatosCargados((prev) => ({ ...prev, docentes: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Docentes", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, docentes: true }));
      }
    };
    obtenerDatos();
  }, []);

  // Nombres amigables
  const nombresCampos = {
    materia: "Materia",
    docente: "Docente",
    semestre: "Semestre",
    valorCreditos: "Valor creditos",
    fechaInicio: "Fecha inicio",
    fechaFinal: "Fecha final",
    requiereGanancia: "Requiere ganancia",
    notaMinimaAprovacion: "Nota minima aprovacion",
    exonerable: "Exonerable",
    notaMinimaExonerable: "Nota minima exonerable",
    estadoMateria: "Estado",
  };

  // Validar los campos
  function validarDatos(datos) {
    let camposInvalidos = [];

    for (const [key, value] of Object.entries(datos)) {
      // Obtener el nombre amigable del campo
      const nombreCampo = nombresCampos[key] || key;

      // Si es "" no lo valido porque no lo envio
      if (key === "estadoMateria" && value === "") {
        continue;
      }
      // Nunca validar
      if (key === "programaEstudiantil") {
        continue;
      }
      // Si "exonerable" es false, ignorar "notaMinimaExonerable"
      if (key === "notaMinimaExonerable" && datos["exonerable"] == "false") {
        continue;
      }

      // Validación general
      const { esCorrecto, mensaje } = validacionGeneral(value);
      if (!esCorrecto) camposInvalidos.push(nombreCampo + " - " + mensaje);
    }

    // Si hay campos invalidos, los mostramos todos juntos
    if (camposInvalidos.length > 0) {
      setAlertas([
        {
          texto:
            mensajes.datosInvalidos + "\n\n" + camposInvalidos.join("\n\n"),
        },
      ]);
      setMostrarAlerta(true);
      return false;
    }

    return true;
  }

  // Manejar los cambios en los campos del formulario y actualizar el estado
  const handleChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case "materia":
        setEntidad({
          ...entidad,
          [name]: value === "" ? "" : { idMaterias: value },
        });
        break;
      case "docente":
        setEntidad({
          ...entidad,
          [name]: value === "" ? "" : { id: value },
        });
        break;
      default:
        setEntidad({
          ...entidad,
          [name]: value,
        });
    }
  };

  // Manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Valido los datos
    if (!validarDatos(entidad)) {
      return;
    }

    // Elimino los datos que no deben enviarse vacios
    const entidadFiltrada = { ...entidad };
    if (entidadFiltrada["estadoMateria"] === "") {
      delete entidadFiltrada["estadoMateria"];
    }

    // Nunca enviar
    if ("programaEstudiantil" in entidadFiltrada) {
      delete entidadFiltrada["programaEstudiantil"];
    }

    if (entidadFiltrada["exonerable"] == "false") {
      entidadFiltrada["notaMinimaExonerable"] = "";
    }

    setCargando(true);
    setMostrarCargando(true);
    agregar(endpoints.agregarDictadoMateria, entidadFiltrada)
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
      <Formulario
        titulo="Registrar dictado"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Registrar"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando || !datosCargados.materias || !datosCargados.docentes
        }
        rutaVolver={rutas.obtenerDictadosMaterias}
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"AGREGAR"}
          materias={materias}
          docentes={docentes}
        />
      </Formulario>
    </>
  );
};

export default PaginaAgregarDictadoMateria;
