import React, { useState, useEffect } from "react";
import { rutas } from "../../../Config/rutas";
import { endpoints } from "../../../Config/endpoints";
import { mensajes } from "../../../Config/mensajes";
import Formulario from "../../../Componentes/Formulario";
import { validacionGeneral } from "../../../Utils/funcionesValidarDatos.js";
import { agregar } from "../../../Servicios/ServicioCRUD";
import {
  camposEstado,
  CamposFormulario,
} from "../Campos/CamposFormularioDescuento";
import Cargando from "../../../Componentes/Cargando";
import Alerta from "../../../Componentes/Alerta";

const PaginaAgregarDescuento = () => {
  const [mostrarCargando, setMostrarCargando] = useState(false);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertas, setAlertas] = useState([]);
  const [entidad, setEntidad] = useState(camposEstado);
  const [cargando, setCargando] = useState(false);

  // Nombres amigables
  const nombresCampos = {
    nombre: "Nombre",
    porcentaje: "Porcentaje",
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
    agregar(endpoints.agregarDescuento, entidad)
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
        titulo="Registrar descuento"
        onSubmit={handleSubmit}
        textoBoton={cargando ? "Cargando..." : "Registrar"}
        // Si todos los datos NO fueron cargados, deshabilito el boton
        deshabilitado={cargando}
        rutaVolver={rutas.obtenerDescuentos}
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

export default PaginaAgregarDescuento;
