import React, { useState } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import Formulario from "../../../Componentes/Formulario";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import { agregar } from "../../../Servicios/ServicioCRUD";
import {
  camposEstado,
  CamposFormulario,
} from "../Campos/CamposFormularioProgramaEstudiantil";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaAgregarProgramaEstudiantil = () => {
  const [mostrarCargando, setMostrarCargando] = useState(false);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidad, setEntidad] = useState(camposEstado);
  const [cargando, setCargando] = useState(false);

  // Nombres amigables
  const nombresCampos = {
    nombre: "Nombre",
    codCarrera: "Código corto",
    tipoPE: "Tipo PE",
    descripcion: "Descripción",
    duracionMeses: "Duración",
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

  // Maneja los cambios en los campos del formulario y actualiza el estado
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEntidad({ ...entidad, [name]: value });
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
    agregar(endpoints.agregarProgramaEstudiantil, entidad)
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
        titulo="Registrar programa estudiantil"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Registrar"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={cargando}
        rutaVolver={rutas.obtenerProgramasEstudiantiles}
      >
        <CamposFormulario
          entidad={entidad}
          handleChange={handleChange}
          modo={"AGREGAR"}
        />
      </Formulario>
    </>
  );
};

export default PaginaAgregarProgramaEstudiantil;
