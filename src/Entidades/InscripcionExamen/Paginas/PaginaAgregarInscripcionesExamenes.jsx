import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import Formulario from "../../../Componentes/Formulario";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import { obtener, agregar } from "../../../Servicios/ServicioCRUD";
import { CamposFormulario } from "../Campos/CamposFormularioInscripcionExamen";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaAgregarInscripcionesExamenes = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidades, setEntidades] = useState({ examen: "", alumno: "" }); // Guardo un examen y un array de alumnos, despues debo transformarlo en un array de examen y alumno para cada objeto
  const [examenes, setExamenes] = useState();
  const [alumnos, setAlumnos] = useState();
  const [recargarAlumnos, setRecargarAlumnos] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    examenes: false,
    alumnos: false,
  });

  // Cargar examenes
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerExamenesPendientes);

        // Controlar si esta vacio
        if (!datos.data || datos.data.length === 0) {
          setMostrarAlerta(true);
          setAlertas([{ texto: mensajes.sinDatos + " - Examenes" }]);
          return;
        }

        // Uso el id por parametro
        if (id) {
          setEntidades((prev) => ({ ...prev, examen: { idExamen: id } }));
        }

        setExamenes(datos.data);
        setDatosCargados((prev) => ({ ...prev, examenes: true }));
      } catch (error) {
        setMostrarAlerta(true);
        setAlertas([{ texto: mensajes.error + " - Examenes", tipo: "ERROR" }]);
      } finally {
        setMostrarCargando(false);
      }
    };
    obtenerDatos();
  }, []);

  // Cargar alumnos
  useEffect(() => {
    const obtenerDatos = async () => {
      setDatosCargados((prev) => ({ ...prev, alumnos: false }));
      setEntidades((prev) => ({ ...prev, alumno: [] }));
      setAlumnos([]);
      // Para cuando la seleccion es "", tambien se fija si alguna entidad de la lista tiene ese id
      if (
        !entidades.examen.idExamen ||
        !examenes.some((examen) => examen.idExamen == entidades.examen.idExamen)
      ) {
        return;
      }
      try {
        setMostrarCargando(true);
        const datos = await obtener(
          endpoints.obtenerAlumnosParaExamen,
          entidades.examen.idExamen
        );

        // Controlar si esta vacio
        if (!datos.data || datos.data.length === 0) {
          setMostrarAlerta(true);
          setAlertas([{ texto: mensajes.sinDatos + " - Alumnos" }]);
          return;
        }

        // Transformar los datos para que sean entendibles por React-Select
        const opcionesTransformadas = datos.data.map((item) => ({
          value: item.id,
          label: item.nombreCompleto + " - " + item.cedula,
        }));

        setAlumnos(opcionesTransformadas);
        setDatosCargados((prev) => ({ ...prev, alumnos: true }));
      } catch (error) {
        setMostrarAlerta(true);
        setAlertas([{ texto: mensajes.error + " - Alumnos", tipo: "ERROR" }]);
      } finally {
        setMostrarCargando(false);
      }
    };
    obtenerDatos();
  }, [entidades.examen.idExamen, recargarAlumnos]);

  // Nombres amigables
  const nombresCampos = {
    examen: "Examen",
    alumno: "Alumno",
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
  const handleChange = (e, campo) => {
    if (campo === "alumno") {
      setEntidades({
        ...entidades,
        [campo]: e || [],
      });
    } else {
      const { name, value } = e.target;
      switch (name) {
        case "examen":
          setEntidades({
            ...entidades,
            [name]: value === "" ? "" : { idExamen: value },
          });
          break;
        default:
          setEntidades({
            ...entidades,
            [name]: value,
          });
      }
    }
  };

  // Manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Valido los datos
    if (!validarDatos(entidades)) {
      return;
    }

    // Enviar solo los id de alumnos
    const entidadCopia = { ...entidades };
    if ("alumno" in entidadCopia) {
      entidadCopia.alumno = entidadCopia.alumno.map((item) => ({
        id: item.value,
      }));
    }

    // Enviar en x formato
    const arrayFormateado = entidadCopia.alumno.map((item) => ({
      examen: entidades.examen,
      alumno: { id: item.id },
    }));

    setCargando(true);
    setMostrarCargando(true);
    agregar(endpoints.agregarInscripcionesExamenes, arrayFormateado)
      .then(() => {
        setAlertas([{ texto: mensajes.exito, tipo: "EXITO" }]);
      })
      .catch(() => {
        setAlertas([{ texto: mensajes.error, tipo: "ERROR" }]);
      })
      .finally(() => {
        setCargando(false);
        setRecargarAlumnos((prev) => !prev);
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
        titulo="Registrar múltiples inscripciones a un examen"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Registrar"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando || !datosCargados.examenes || !datosCargados.alumnos
        }
        rutaVolver={
          id ? rutas.obtenerExamenes : rutas.obtenerInscripcionesExamenes
        }
      >
        <CamposFormulario
          entidad={entidades}
          handleChange={handleChange}
          modo={"AGREGAR"}
          idExamen={id} // Controlo la visualizacion
          examenes={examenes}
          alumnos={alumnos}
          alumnosCargados={datosCargados.alumnos}
        />
      </Formulario>
    </>
  );
};

export default PaginaAgregarInscripcionesExamenes;
