import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { rutas } from "../Config/rutas";
import { validarToken } from "../Utils/funcionesValidarDatos";

const RutaPrivada = ({ rolesPermitidos }) => {
  const { token, rol } = useAuth();

  // Si el token es inválido, redirige inmediatamente al login
  if (!validarToken(token)) {
    return <Navigate to={rutas.login} replace />;
  }

  // Si no se pasa rolesPermitidos, permite acceso a todos
  if (rolesPermitidos && !rolesPermitidos.includes(rol)) {
    return <Navigate to={rutas.inicio} replace />;
  }

  return <Outlet />;
};

export default RutaPrivada;
