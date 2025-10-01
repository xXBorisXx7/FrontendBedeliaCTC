import { jwtDecode } from "jwt-decode";

// Validaciones generales
export function validacionGeneral(value) {
  // Si el valor es undefined
  if (value === undefined)
    return { esCorrecto: false, mensaje: "El campo no puede estar vacío." };

  // Si el valor es un string vacío o excede la longitud permitida
  if (typeof value === "string") {
    const valorLimpio = value.trim();
    if (valorLimpio === "")
      return { esCorrecto: false, mensaje: "El campo no puede estar vacío." };
    if (valorLimpio.length > 255)
      return {
        esCorrecto: false,
        mensaje: "El valor no puede exceder los 255 caracteres.",
      };
  }

  // Si el valor es NaN o excede la longitud permitida
  else if (typeof value === "number") {
    if (isNaN(value))
      return {
        esCorrecto: false,
        mensaje: "El valor debe ser un número válido.",
      };
    if (value.toString().length > 20)
      return {
        esCorrecto: false,
        mensaje: "El número no puede exceder los 20 dígitos.",
      };
  }

  // Si el valor es un array vacío
  else if (Array.isArray(value)) {
    if (value.length === 0)
      return { esCorrecto: false, mensaje: "El campo no puede estar vacío." };
  }

  // Si el valor es un objeto vacío o null
  else if (typeof value === "object" && value !== null) {
    if (Object.keys(value).length === 0)
      return { esCorrecto: false, mensaje: "El campo no puede estar vacío." };
  }

  // Si no pasa ninguna de las validaciones anteriores
  else {
    return { esCorrecto: false, mensaje: "Valor no válido." };
  }

  // Si todo está bien
  return { esCorrecto: true, mensaje: "" };
}

// Validar token
export const validarToken = (token) => {
  if (!token) {
    return false;
  }
  try {
    const decoded = jwtDecode(token);
    const resultado = decoded.exp ? Date.now() < decoded.exp * 1000 : false; // Devuelve true si el token es válido, false si expiró
    return resultado;
  } catch (error) {
    return false; // Si hay error, considerar expirado
  }
};
