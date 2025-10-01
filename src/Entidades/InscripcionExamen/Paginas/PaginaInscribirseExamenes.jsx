import React, { useState, useEffect } from "react";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import { useAuth } from "../../../Componentes/AuthContext";
import Formulario from "../../../Componentes/Formulario";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import { obtener, agregar } from "../../../Servicios/ServicioCRUD";
import styles from "../../../Estilos/Formulario.module.css";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaInscribirseExamenes = () => {
  const [mostrarCargando, setMostrarCargando] = useState(true);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const { id } = useAuth();
  const [entidad, setEntidad] = useState({ examen: "", alumno: "" });
  const [examenes, setExamenes] = useState([]);
  const [recargarExamenes, setRecargarExamenes] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [datosCargados, setDatosCargados] = useState({
    examenes: false,
  });

  function CamposFormulario({ entidad, handleChange, examenes }) {
    return (
      <>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Examen:</label>
          <select
            name="examen"
            value={entidad.examen.idExamen || ""}
            onChange={handleChange}
            required
            disabled={examenes.length === 0}
            className={styles.input}
          >
            <option value="">Seleccionar una opción</option>
            {Array.isArray(examenes) &&
              examenes.map((item) => (
                <option key={item.idExamen} value={item.idExamen}>
                  {item.materiaNombre +
                    " - " +
                    item.docenteNombre +
                    " - " +
                    item.fechaExamen}
                </option>
              ))}
          </select>
        </div>
      </>
    );
  }

  // Asignar id
  useEffect(() => {
    if (id) {
      setEntidad((prev) => ({ ...prev, alumno: { id } }));
    }
  }, [id]);

  // Cargar datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        setMostrarCargando(true);
        const datos = await obtener(endpoints.obtenerExamenesParaAlumno, id);

        // Controlar si esta vacio
        if (datos.data && Object.keys(datos.data).length === 0) {
          setMostrarAlerta(true);
          setAlertas([{ texto: mensajes.sinDatos + " - Examenes" }]);
          return;
        }

        setExamenes(datos.data);
        setDatosCargados((prev) => ({ ...prev, examenes: true }));
      } catch (error) {
        setMostrarAlerta(true);
        setAlertas([
          { texto: mensajes.error + " - Descuentos", tipo: "ERROR" },
        ]);
      } finally {
        setMostrarCargando(false);
      }
    };
    obtenerDatos();
  }, [recargarExamenes]);

  // Nombres amigables
  const nombresCampos = {
    examen: "Examen",
  };

  // Validar los campos
  function validarDatos(datos) {
    let camposInvalidos = [];

    for (const [key, value] of Object.entries(datos)) {
      // Obtener el nombre amigable del campo
      const nombreCampo = nombresCampos[key] || key;

      // Nunca validar
      if (key === "alumno") {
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
    setEntidad({
      ...entidad,
      [name]: value === "" ? "" : { idExamen: value },
    });
  };

  // Manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Valido los datos
    if (!validarDatos(entidad)) {
      return;
    }

    setCargando(true);
    setMostrarCargando(true);
    agregar(endpoints.agregarInscripcionExamen, entidad)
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
        titulo="Inscribirse a un examen"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Registrarse"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={
          cargando || !datosCargados.examenes || examenes.length === 0
        }
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"AGREGAR"}
          examenes={examenes}
        />
      </Formulario>
    </>
  );
};

export default PaginaInscribirseExamenes;
