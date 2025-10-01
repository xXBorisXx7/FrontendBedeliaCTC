import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import Formulario from "../../../Componentes/Formulario";
import {
  filtrarDatosObtenidos,
  filtrarCamposModificados,
} from "../../../Utils/funcionesModificarEntidad.js";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import { obtener, actualizar } from "../../../Servicios/ServicioCRUD";
import {
  camposEstado,
  CamposFormulario,
} from "../Campos/CamposFormularioAlumno";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaActualizarAlumno = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useParams();
  const [entidad, setEntidad] = useState(camposEstado);
  const [entidadOriginal, setEntidadOriginal] = useState(camposEstado);
  const [programasEstudiantiles, setProgramasEstudiantiles] = useState();
  const [programasFiltrados, setProgramasFiltrados] = useState();
  const [programasNuevos, setProgramasNuevos] = useState();
  const [ciudades, setCiudades] = useState();
  const [descuentos, setDescuentos] = useState();
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    entidad: false,
    programasEstudiantiles: false,
    ciudades: false,
    descuentos: false,
  });
  const [cargarFinalizado, setCargarFinalizado] = useState({
    entidad: false,
    programasEstudiantiles: false,
    ciudades: false,
    descuentos: false,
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
        const datos = await obtener(endpoints.obtenerAlumnoPorId, id);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Alumno" },
          ]);
          return;
        }
        // Obtener solo las claves que necesito
        const datosFiltrados = filtrarDatosObtenidos(camposEstado, datos.data);
        // Poner la contraseña como ""
        if (datosFiltrados.password) {
          datosFiltrados.password = "";
        }
        // Transformar los datos para que sean entendibles por React-Select
        const opcionesTransformadasProgramas =
          datosFiltrados.programaEstudiantil.map((item) => ({
            value: item.pgEstudiantilId,
            label: item.nombre,
          }));
        datosFiltrados.programaEstudiantil = opcionesTransformadasProgramas;
        // Transformar los datos para que sean entendibles por React-Select
        const opcionesTransformadasDescuentos = datosFiltrados.descuentos.map(
          (item) => ({
            value: item.descuentosId,
            label:
              item.nombre + " - " + item.porcentaje + "% - " + item.fechaAlta,
          })
        );
        datosFiltrados.descuentos = opcionesTransformadasDescuentos;
        setEntidad(datosFiltrados);
        setEntidadOriginal(datosFiltrados);
        setDatosCargados((prev) => ({ ...prev, entidad: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Alumno", tipo: "ERROR" },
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
        // Transformar los datos para que sean entendibles por React-Select
        const opcionesTransformadas = datos.data.map((item) => ({
          value: item.pgEstudiantilId,
          label: item.nombre,
        }));
        setProgramasEstudiantiles(opcionesTransformadas);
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

  // Cargar ciudades
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerCiudades);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Ciudades" },
          ]);
          return;
        }
        setCiudades(datos.data);
        setDatosCargados((prev) => ({ ...prev, ciudades: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Ciudades", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, ciudades: true }));
      }
    };
    obtenerDatos();
  }, []);

  // Cargar descuentos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const datos = await obtener(endpoints.obtenerDescuentos);
        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setAlertas((prev) => [
            ...prev,
            { texto: mensajes.sinDatos + " - Descuentos" },
          ]);
          return;
        }
        // Transformar los datos para que sean entendibles por React-Select
        const opcionesTransformadas = datos.data.map((item) => ({
          value: item.descuentosId,
          label:
            item.nombre + " - " + item.porcentaje + "% - " + item.fechaAlta,
        }));
        setDescuentos(opcionesTransformadas);
        setDatosCargados((prev) => ({ ...prev, descuentos: true }));
      } catch (error) {
        setAlertas((prev) => [
          ...prev,
          { texto: mensajes.error + " - Descuentos", tipo: "ERROR" },
        ]);
      } finally {
        setCargarFinalizado((prev) => ({ ...prev, descuentos: true }));
      }
    };
    obtenerDatos();
  }, []);

  // Obtener los programas que no se an seleccionado
  useEffect(() => {
    if (datosCargados.programasEstudiantiles && datosCargados.entidad) {
      const programasFiltrados = programasEstudiantiles.filter((programa) => {
        return !entidad.programaEstudiantil.some(
          (item) => item.value === programa.value
        );
      });
      setProgramasFiltrados(programasFiltrados);
    }
  }, [datosCargados.programasEstudiantiles, datosCargados.entidad]);

  // Nombres amigables
  const nombresCampos = {
    cedula: "Cédula",
    password: "Contraseña",
    nombreCompleto: "Nombre",
    programaEstudiantil: "Programas estudiantiles",
    celular: "Celular",
    mail: "Email",
    domicilio: "Domicilio",
    ciudad: "Ciudad",
    institucionProveniente: "Institución proveniente",
    ultimoAñoCursado: "Último año cursado",
    ultimoAñoAprobado: "Último año aprobado",
    fechaNacimiento: "Fecha de nacimiento",
    descuentos: "Descuentos",
    cuotaAlDia: "Cuota al día",
  };

  // Validar los campos
  function validarDatos(datos) {
    let camposInvalidos = [];

    for (const [key, value] of Object.entries(datos)) {
      // Obtener el nombre amigable del campo
      const nombreCampo = nombresCampos[key] || key;

      // Excluir los campos opcionales si estan vacios
      if (key === "password" && value === "") {
        continue;
      }
      if (key === "descuentos" && Array.isArray(value) && value.length === 0) {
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
  const handleChange = (e, campo) => {
    if (campo === "descuentos") {
      setEntidad({
        ...entidad,
        [campo]: e || [],
      });
    } else if (campo === "programasNuevos") {
      setProgramasNuevos(e || []);
    } else {
      const { name, value } = e.target;
      switch (name) {
        case "ciudad":
          setEntidad({
            ...entidad,
            [name]: value === "" ? "" : { ciudadId: value },
          });
          break;
        default:
          setEntidad({
            ...entidad,
            [name]: value,
          });
      }
    }
  };

  // Manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Uno los programas nuevos con los viejos
    const entidadConProgramas = { ...entidad };

    if ("programaEstudiantil" in entidadConProgramas) {
      // Solo realizar la unión si programasNuevos no está vacío
      if (programasNuevos && programasNuevos.length > 0) {
        const programasExistentes =
          entidadConProgramas.programaEstudiantil || [];
        entidadConProgramas.programaEstudiantil = [
          ...programasExistentes,
          ...programasNuevos,
        ];
      }
    }

    // Obtengo los datos modificados
    let camposModificados = filtrarCamposModificados(
      entidadConProgramas,
      entidadOriginal
    );

    // Valido los datos
    if (!validarDatos(camposModificados)) {
      return;
    }

    // Elimino los datos que no deben enviarse vacios
    if (camposModificados["password"] === "") {
      delete camposModificados["password"];
    }

    // Enviar solo los id de descuentos
    if ("descuentos" in camposModificados) {
      camposModificados.descuentos = camposModificados.descuentos.map(
        (item) => ({
          descuentosId: item.value,
        })
      );
    }

    // Enviar solo los id de programas estudiantiles
    if ("programaEstudiantil" in camposModificados) {
      camposModificados.programaEstudiantil =
        camposModificados.programaEstudiantil.map((item) => ({
          pgEstudiantilId: item.value,
        }));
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
    const datosOriginales = entidadConProgramas;

    setCargando(true);
    setMostrarCargando(true);
    actualizar(endpoints.actualizarAlumno, id, camposModificados)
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
        titulo="Modificar alumno"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Guardar Cambios"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando ||
          !datosCargados.entidad ||
          !datosCargados.programasEstudiantiles ||
          !datosCargados.ciudades ||
          !datosCargados.descuentos
        }
        rutaVolver={rutas.obtenerAlumnos}
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"ACTUALIZAR"}
          programasEstudiantiles={programasEstudiantiles}
          programasFiltrados={programasFiltrados}
          programasNuevos={programasNuevos}
          ciudades={ciudades}
          descuentos={descuentos}
        />
      </Formulario>
    </>
  );
};

export default PaginaActualizarAlumno;
