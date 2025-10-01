// Obtiene las claves que quiero
export function filtrarDatosObtenidos(claves, datos) {
  return Object.keys(claves).reduce((acumulador, clave) => {
    // Verificamos si el valor de la clave en los datos es null o undefined
    // Si es null o undefined, mantenemos el valor por defecto de `claves`
    acumulador[clave] =
      datos && datos[clave] !== undefined && datos[clave] !== null
        ? datos[clave] // Asignar el valor de la respuesta de la API si está presente
        : claves[clave]; // Si no está o es null/undefined, usamos el valor por defecto
    return acumulador;
  }, {});
}

// Obtiene las claves que quiero pero de un array
export function filtrarDatosObtenidosArray(claves, datos) {
  return datos.map((objeto) =>
    Object.keys(claves).reduce((acumulador, clave) => {
      acumulador[clave] =
        objeto && objeto[clave] !== undefined && objeto[clave] !== null
          ? objeto[clave]
          : claves[clave];
      return acumulador;
    }, {})
  );
}

// Filtrar solo las claves que han cambiado
export const filtrarCamposModificados = (datos, datosOriginales) => {
  const cambios = {};
  for (let clave in datos) {
    if (datos[clave] !== datosOriginales[clave]) {
      cambios[clave] = datos[clave];
    }
  }
  return cambios;
};

// Filtrar solo las claves que han cambiado pero de un array
export const filtrarCamposModificadosArray = (
  datos,
  datosOriginales,
  nombreId = "id"
) => {
  const cambios = datos.reduce((result, obj) => {
    const original = datosOriginales.find(
      (item) => item[nombreId] === obj[nombreId]
    );
    if (original) {
      const cambiosObjeto = {};
      let campoModificado = false; // Para saber si hubo algún cambio real
      let incluirInasistencias = false;
      let incluirNotaFinal = false;

      // Comprobamos los campos normales
      for (let clave in obj) {
        if (obj[clave] !== original[clave]) {
          cambiosObjeto[clave] = obj[clave];
          campoModificado = true;
        }
      }

      // Verificamos si inasistencias o notaFinal han cambiado
      if (
        obj.hasOwnProperty("inasistencias") &&
        obj["inasistencias"] !== original["inasistencias"]
      ) {
        cambiosObjeto["inasistencias"] = obj["inasistencias"];
        incluirInasistencias = true;
        campoModificado = true;
      }

      if (
        obj.hasOwnProperty("notaFinal") &&
        obj["notaFinal"] !== original["notaFinal"]
      ) {
        cambiosObjeto["notaFinal"] = obj["notaFinal"];
        incluirNotaFinal = true;
        campoModificado = true;
      }

      // Solo incluimos los campos inasistencias y notaFinal si al menos uno ha cambiado
      if (incluirInasistencias || incluirNotaFinal) {
        cambiosObjeto["inasistencias"] = obj["inasistencias"];
        cambiosObjeto["notaFinal"] = obj["notaFinal"];
      }

      // Si hubo algún cambio, agregamos el objeto al resultado
      if (campoModificado) {
        cambiosObjeto[nombreId] = obj[nombreId];
        result.push(cambiosObjeto);
      }
    }
    return result;
  }, []);

  return cambios;
};
