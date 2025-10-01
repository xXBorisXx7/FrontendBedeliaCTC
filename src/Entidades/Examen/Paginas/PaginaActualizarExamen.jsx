import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import Formulario from "../../../Componentes/Formulario";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import {
  filtrarDatosObtenidos,
  filtrarCamposModificados,
} from "../../../Utils/funcionesModificarEntidad.js";
import { obtener, actualizar } from "../../../Servicios/ServicioCRUD";
import {
  camposEstado,
  CamposFormulario,
} from "../Campos/CamposFormularioExamen";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaActualizarExamen = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidad, setEntidad] = useState(camposEstado);
  const [entidadOriginal, setEntidadOriginal] = useState(camposEstado);
  const [docentes, setDocentes] = useState();
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    entidad: false,
    docentes: false,
  });
  const [cargarFinalizado, setCargarFinalizado] = useState({
    entidad: false,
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

  // Cargar entidad
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerExamenPorId, id);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Examen" },
          ]);
          return;
        }
        // Obtener solo las claves que necesito
        const datosFiltrados = filtrarDatosObtenidos(camposEstado, datos.data);
        setEntidad(datosFiltrados);
        setEntidadOriginal(datosFiltrados);
        setDatosCargados((prev) => ({ ...prev, entidad: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Examen", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, entidad: true }));
      }
    };
    obtenerDatos();
  }, [id]);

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
    docente: "Docente",
    fechaExamen: "Fecha examen",
    horaExamen: "Hora examen",
    fechaClaseConsulta: "Fecha clase de consulta",
    horaClaseConsulta: "Hora clase de consulta",
    notaMinimaAprovacion: "Nota minima aprovación",
    estadoExamen: "Estado",
  };

  // Validar los campos
  function validarDatos(datos) {
    let camposInvalidos = [];

    for (const [key, value] of Object.entries(datos)) {
      // Obtener el nombre amigable del campo
      const nombreCampo = nombresCampos[key] || key;

      // Si es "" no lo valido porque no lo envio
      if (key === "estadoExamen" && value === "") {
        continue;
      }
      // Nunca validar
      if (key === "programaEstudiantil") {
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

    // Obtengo los datos modificados
    let camposModificados = filtrarCamposModificados(entidad, entidadOriginal);

    // Valido los datos
    if (!validarDatos(camposModificados)) {
      return;
    }

    // Elimino los datos que no deben enviarse vacios
    if (camposModificados["estadoExamen"] === "") {
      delete camposModificados["estadoExamen"];
    }

    // Nunca enviar
    if ("programaEstudiantil" in camposModificados) {
      delete camposModificados["programaEstudiantil"];
    }

    // Ver si los datos cambiaron
    if (Object.keys(camposModificados).length === 0) {
      setAlertas([
        {
          texto: mensajes.sinCambios,
        },
      ]);
      setMostrarAlerta(true);
      return;
    }

    // Guardo esos datos para luego decidir si ponerlos como originales
    const datosOriginales = { ...entidad };

    setCargando(true);
    setMostrarCargando(true);
    actualizar(endpoints.actualizarExamen, { idExamen: id }, camposModificados)
      .then(() => {
        setEntidadOriginal((prev) => ({
          ...prev,
          ...datosOriginales,
        }));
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
        titulo="Modificar examen"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Guardar Cambios"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando || !datosCargados.entidad || !datosCargados.docentes
        }
        rutaVolver={rutas.obtenerExamenes}
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"ACTUALIZAR"}
          docentes={docentes}
        />
      </Formulario>
    </>
  );
};

export default PaginaActualizarExamen;
