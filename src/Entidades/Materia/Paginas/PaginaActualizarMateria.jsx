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
} from "../Campos/CamposFormularioMateria";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaActualizarMateria = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidad, setEntidad] = useState(camposEstado);
  const [entidadOriginal, setEntidadOriginal] = useState(camposEstado);
  const [programasEstudiantiles, setProgramasEstudiantiles] = useState();
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    entidad: false,
    programasEstudiantiles: false,
  });
  const [cargarFinalizado, setCargarFinalizado] = useState({
    entidad: false,
    programasEstudiantiles: false,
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
        const datos = await obtener(endpoints.obtenerMateriaPorId, id);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Materia" },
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
          { texto: mensajes.error + " - Materia", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, entidad: true }));
      }
    };
    obtenerDatos();
  }, [id]);

  // Cargar programas estudiantiles
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerProgramasEstudiantiles);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Programas estudiantiles" },
          ]);
          return;
        }
        setProgramasEstudiantiles(datos.data);
        setDatosCargados((prev) => ({ ...prev, programasEstudiantiles: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          {
            texto: mensajes.error + " - Programas estudiantiles",
            tipo: "ERROR",
          },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({
          ...prev,
          programasEstudiantiles: true,
        }));
      }
    };
    obtenerDatos();
  }, []);

  // Nombres amigables
  const nombresCampos = {
    nombre: "Nombre",
    codigoCorto: "Codigo corto",
    semestrPertenece: "Semestre",
    programaEstudiantil: "Programa estudiantil",
  };

  // Validar los campos
  function validarDatos(datos) {
    let camposInvalidos = [];

    for (const [key, value] of Object.entries(datos)) {
      // Obtener el nombre amigable del campo
      const nombreCampo = nombresCampos[key] || key;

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
      case "programaEstudiantil":
        setEntidad({
          ...entidad,
          [name]: value === "" ? "" : { pgEstudiantilId: value },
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
    actualizar(
      endpoints.actualizarMateria,
      { idMaterias: id },
      camposModificados
    )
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
        titulo="Modificar materia"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Guardar Cambios"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando ||
          !datosCargados.entidad ||
          !datosCargados.programasEstudiantiles
        }
        rutaVolver={rutas.obtenerMaterias}
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"ACTUALIZAR"}
          programasEstudiantiles={programasEstudiantiles}
        />
      </Formulario>
    </>
  );
};

export default PaginaActualizarMateria;
