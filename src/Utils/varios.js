// Función para hacer scroll al inicio de la página
export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "auto" });
};

// Función para hacer scroll al inicio del contenedor
export const scrollToTopContainer = (ref) => {
  if (ref.current) {
    ref.current.scrollTo({ top: 0, behavior: "auto" });
  }
};

// Función aux para filtrar
export const verificarFiltro = (valorEntidad, valorFiltro) => {
  // Si no hay filtro, pasa todo
  if (!valorFiltro) return true;
  // No se aplica filtro si el valor no es string o número
  if (typeof valorEntidad !== 'string' && typeof valorEntidad !== 'number') {
    return false;
  }
  const valorEntidadCadena = String(valorEntidad);
  // Comparamos el valor convertido con el filtro
  return valorEntidadCadena.toLowerCase().includes(valorFiltro.toLowerCase());
};


// Función para obtener el id de la fila
export const obtenerId = (fila) => {
  // Primero intento obtener la clave id directamente
  const id =
    fila.id ||
    // Si no existe, busco una clave que termine con "Id"
    (Object.keys(fila).find((key) => key.endsWith("Id")) &&
      fila[Object.keys(fila).find((key) => key.endsWith("Id"))]) ||
    // Si no se encuentra, busco una clave que empiece con "id"
    (Object.keys(fila).find((key) => key.startsWith("id")) &&
      fila[
        Object.keys(fila).find((key) => key.toLowerCase().startsWith("id"))
      ]);
  return id;
};