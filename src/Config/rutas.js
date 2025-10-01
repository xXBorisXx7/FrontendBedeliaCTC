const rutaBase = "/inicio";
export const rutas = {
  login: "/login",
  inicio: "/inicio",
  cambiarContraseña: rutaBase + "/cambiar-contraseña",

  // Admin
  agregarAdmin: rutaBase + "/agregar-admin",
  actualizarAdmin: rutaBase + "/actualizar-admin",
  obtenerAdmins: rutaBase + "/obtener-admins",

  // Docente
  agregarDocente: rutaBase + "/agregar-docente",
  actualizarDocente: rutaBase + "/actualizar-docente",
  obtenerDocentes: rutaBase + "/obtener-docentes",

  // Alumno
  agregarAlumno: rutaBase + "/agregar-alumno",
  actualizarAlumno: rutaBase + "/actualizar-alumno",
  obtenerAlumnos: rutaBase + "/obtener-alumnos",
  verAlumno: rutaBase + "/ver-alumno",
  obtenerInscripcionesAlumno: rutaBase + "/obtener-inscripciones-alumno",

  // Programa Estudiantil
  agregarProgramaEstudiantil: rutaBase + "/agregar-programa-estudiantil",
  actualizarProgramaEstudiantil: rutaBase + "/actualizar-programa-estudiantil",
  obtenerProgramasEstudiantiles: rutaBase + "/obtener-programas-estudiantiles",

  // Materia
  agregarMateria: rutaBase + "/agregar-materia",
  actualizarMateria: rutaBase + "/actualizar-materia",
  obtenerMaterias: rutaBase + "/obtener-materias",
  verMateria: rutaBase + "/ver-materia",

  // Previa
  agregarPrevia: rutaBase + "/agregar-previa",
  actualizarPrevia: rutaBase + "/actualizar-previa",
  obtenerPrevias: rutaBase + "/obtener-previas",

  // DictadoMateria
  agregarDictadoMateria: rutaBase + "/agregar-dictado-materia",
  actualizarDictadoMateria: rutaBase + "/actualizar-dictado-materia",
  obtenerDictadosMaterias: rutaBase + "/obtener-dictados-materias",
  verDictadoMateria: rutaBase + "/ver-dictado-materia",
  
  // InscripcionDictadoMateria
  agregarInscripcionesDictadosMaterias:
    rutaBase + "/agregar-inscripciones-dictados-materias",
  actualizarInscripcionDictadoMateria:
    rutaBase + "/actualizar-inscripcion-dictado-materia",
  asignarNotasInscripcionesDictadosMaterias:
    rutaBase + "/asignar-notas-inscripciones-dictados-materias",
  obtenerInscripcionesDictadosMaterias:
    rutaBase + "/obtener-inscripciones-dictados-materias",

  // Examen
  agregarExamen: rutaBase + "/agregar-examen",
  actualizarExamen: rutaBase + "/actualizar-examen",
  obtenerExamenes: rutaBase + "/obtener-examenes",
  verExamen: rutaBase + "/ver-examen",

  // InscripcionExamen
  agregarInscripcionesExamenes : rutaBase + "/agregar-inscripciones-examenes",
  inscribirseExamenes : rutaBase + "/inscribirse-examenes",
  actualizarInscripcionExamen: rutaBase + "/actualizar-inscripcion-examen",
  asignarNotasInscripcionesExamenes : rutaBase + "/asignar-notas-inscripciones-examenes",
  obtenerInscripcionesExamenes: rutaBase + "/obtener-inscripciones-examenes",

  // Descuento
  agregarDescuento: rutaBase + "/agregar-descuento",
  actualizarDescuento: rutaBase + "/actualizar-descuento",
  obtenerDescuentos: rutaBase + "/obtener-descuentos",

  // Ciudad
  agregarCiudad: rutaBase + "/agregar-ciudad",
  actualizarCiudad: rutaBase + "/actualizar-ciudad",
  obtenerCiudades: rutaBase + "/obtener-ciudades",

  // Revalida
  agregarRevalida: rutaBase + "/agregar-revalida",
  actualizarRevalida: rutaBase + "/actualizar-revalida",
  obtenerRevalidas: rutaBase + "/obtener-revalidas",
};

export function rutaRelativa(ruta) {
  return ruta.replace(rutaBase + "/", "");
}
