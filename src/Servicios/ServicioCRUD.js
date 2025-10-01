import axios from "axios";
import { rutas } from "../Config/rutas";
import { validarToken } from "../Utils/funcionesValidarDatos";

const token = () => {
  return localStorage.getItem("token");
};

const encabezados = () => {
  return token()
    ? { Authorization: "Bearer " + token(), "Content-Type": "application/json" }
    : {};
};

// Todos los recursos o uno por id
export const obtener = async (url, id = null) => {
  try {
    const urlFinal = id ? url + "/" + id : url;
    const respuesta = await axios.get(urlFinal, {
      headers: encabezados(),
      withCredentials: true,
      timeout: 30000,
    });
    return respuesta.data;
  } catch (error) {
    // Si el token es inválido, redirige inmediatamente al login
    if (!validarToken(token())) {
      alert("Sesión expirada");
      window.location.href = rutas.login;
    }
    throw error;
  }
};

export const agregar = async (url, datos) => {
  try {
    const respuesta = await axios.post(url, datos, {
      headers: encabezados(),
      withCredentials: true,
      timeout: 30000,
    });
    return respuesta.data;
  } catch (error) {
    // Si el token es inválido, redirige inmediatamente al login
    if (!validarToken(token())) {
      alert("Sesión expirada");
      window.location.href = rutas.login;
    }
    throw error;
  }
};

// Actualizar con el ID en el cuerpo
export const actualizar = async (url, id, datos) => {
  try {
    let datosConId;
    if (typeof id === "object") {
      const clave = Object.keys(id)[0];
      datosConId = { ...datos, [clave]: id[clave] };
    } else {
      datosConId = { ...datos, id };
    }
    const respuesta = await axios.post(url, datosConId, {
      headers: encabezados(),
      withCredentials: true,
      timeout: 30000,
    });
    return respuesta.data;
  } catch (error) {
    // Si el token es inválido, redirige inmediatamente al login
    if (!validarToken(token())) {
      alert("Sesión expirada");
      window.location.href = rutas.login;
    }
    throw error;
  }
};
