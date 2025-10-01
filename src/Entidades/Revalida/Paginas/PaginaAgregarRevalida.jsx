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
} from "../Campos/CamposFormularioRevalida";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaAgregarRevalida = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidad, setEntidad] = useState(camposEstado);
  const [materias, setMaterias] = useState();
  const [alumnos, setAlumnos] = useState();
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    materias: false,
    alumnos: false,
  });
  const [cargarFinalizado, setCargarFinalizado] = useState({
    materias: false,
    alumnos: false,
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

  // Cargar alumnos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerAlumnos);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Alumnos" },
          ]);
          return;
        }
        setAlumnos(datos.data);
        setDatosCargados((prev) => ({ ...prev, alumnos: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Alumnos", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, alumnos: true }));
      }
    };
    obtenerDatos();
  }, []);

  // Nombres amigables
  const nombresCampos = {
    materia: "Materia",
    alumnos: "Alumno",
    institucionCursada: "Institución cursada",
    estadoRivalida: "Estado",
  };

  // Validar los campos
  function validarDatos(datos) {
    let camposInvalidos = [];

    for (const [key, value] of Object.entries(datos)) {
      // Obtener el nombre amigable del campo
      const nombreCampo = nombresCampos[key] || key;

      // Si es "" no lo valido porque no lo envio
      if (key === "estadoRivalida" && value === "") {
        continue;
      }
      // No validar
      if (key === "inscripciones") {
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

  // Maneja los cambios en los campos del formulario y actualiza el estado
  const handleChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case "materia":
        setEntidad({
          ...entidad,
          [name]: value === "" ? "" : { idMaterias: value },
        });
        break;
      case "alumnos":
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
    if (entidadFiltrada["estadoRivalida"] === "") {
      delete entidadFiltrada["estadoRivalida"];
    }

    // Obtengo el alumno
    const alumnosObjeto = entidad.alumnos;

    // Elimino el alumno
    if ("alumnos" in entidadFiltrada) {
      delete entidadFiltrada["alumnos"];
    }

    // Elimino los datos auxiliares
    if ("inscripciones" in entidadFiltrada) {
      delete entidadFiltrada["inscripciones"];
    }

    // Enviar en x formato
    const entidadFormateada = {
      revalida: entidadFiltrada,
      alumnos: alumnosObjeto,
    };

    setCargando(true);
    setMostrarCargando(true);
    agregar(endpoints.agregarRevalida, entidadFormateada)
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
        titulo="Registrar reválida"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Registrar"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando || !datosCargados.materias || !datosCargados.alumnos
        }
        rutaVolver={rutas.obtenerRevalidas}
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"AGREGAR"}
          materias={materias}
          alumnos={alumnos}
        />
      </Formulario>
    </>
  );
};

export default PaginaAgregarRevalida;
