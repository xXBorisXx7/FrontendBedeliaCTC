import React, { createContext, useContext, useState } from "react";
import { login as loginDelServicio } from "../Servicios/ServicioLogin";
import { endpoints } from "../Config/endpoints";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [rol, setRol] = useState(() => localStorage.getItem("rol") || null);
  const [id, setId] = useState(() => localStorage.getItem("id") || null);
  const [cedula, setCedula] = useState(() => localStorage.getItem("cedula") || null);
  const [nombreCompleto, setNombreCompleto] = useState(() => localStorage.getItem("nombreCompleto") || null);

  const login = async (cedula, contraseña) => {
    const datos = { cedula: cedula, password: contraseña };
    try {
      const datosRespuesta = await loginDelServicio(endpoints.login, datos);

      localStorage.setItem("token", datosRespuesta.token);
      localStorage.setItem("rol", datosRespuesta.user.tipoUsuario);
      localStorage.setItem("id", datosRespuesta.user.id);
      localStorage.setItem("cedula", datosRespuesta.user.cedula);
      localStorage.setItem("nombreCompleto", datosRespuesta.user.nombreCompleto);

      setToken(datosRespuesta.token);
      setRol(datosRespuesta.user.tipoUsuario);
      setId(datosRespuesta.user.id);
      setCedula(datosRespuesta.user.cedula);
      setNombreCompleto(datosRespuesta.user.nombreCompleto);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rol");
    localStorage.removeItem("id");
    localStorage.removeItem("cedula");
    localStorage.removeItem("nombreCompleto");

    setToken(null);
    setRol(null);
    setId(null);
    setCedula(null);
    setNombreCompleto(null);
  };

  return (
    <AuthContext.Provider value={{ token, rol, id, cedula, nombreCompleto, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
