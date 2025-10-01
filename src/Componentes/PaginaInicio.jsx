import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import BarraLateral from "./BarraLateral";
import BarraEncabezado from "./BarraEncabezado";
import styles from "../Estilos/PaginaInicio.module.css";

function PaginaInicio() {
  const location = useLocation();

  // Verificar si estamos en /inicio
  const esInicio = location.pathname === "/inicio";
  return (
    <>
      <BarraEncabezado />
      <div className={styles.container}>
        <BarraLateral />
        <div className={styles.content}>
          {/* Si es /inicio puedo mostrar algo */}
          {esInicio ? (
            <p className={styles.textoDeFondo}>CTC Salto</p>
          ) : (
            <Outlet />
          )}
        </div>
      </div>
    </>
  );
}

export default PaginaInicio;
