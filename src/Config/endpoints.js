const urlBase = "https://api-bedelia.fly.dev";
export const endpoints = {
  login : urlBase + "/auth/login",

  // Admin
  agregarAdmin: urlBase + "/api/v1/administrativo/saveAdministrativo",
  actualizarAdmin: urlBase + "/api/v1/administrativo/saveAdministrativo",
  obtenerAdmins: urlBase + "/api/v1/administrativo/getAllAdministrativo",
  obtenerAdminPorId: urlBase + "/api/v1/administrativo/findAdministrativoById",

  // Docente
  agregarDocente: urlBase + "/api/v1/docente/saveDocente",
  actualizarDocente: urlBase + "/api/v1/docente/saveDocente",
  obtenerDocentes: urlBase + "/api/v1/docente/getAllDocente",
  obtenerDocentePorId: urlBase + "/api/v1/docente/findDocenteById",

  // Alumno
  agregarAlumno: urlBase + "/api/v1/alumnos/saveAlumno",
  actualizarAlumno: urlBase + "/api/v1/alumnos/saveAlumno",
  obtenerAlumnos: urlBase + "/api/v1/alumnos/getAllAlumnos",
  obtenerAlumnoPorId: urlBase + "/api/v1/alumnos/findAlumnoById",
  obtenerAlumnosParaDictado: urlBase + "/api/v1/alumnos/getAlumnosPorPg",
  obtenerAlumnosParaExamen: urlBase + "/api/v1/alumnos/getAlumnosAvilitadosParaExamen",
  obtenerEscolaridad: urlBase + "/api/v1/alumnos/getEscolaridadByAlumnoId",
  
  // ProgramaEstudiantil
  agregarProgramaEstudiantil: urlBase + "/api/v1/programaEstudiantil/saveProgramaEstudiantil",
  actualizarProgramaEstudiantil: urlBase + "/api/v1/programaEstudiantil/saveProgramaEstudiantil",
  obtenerProgramasEstudiantiles: urlBase + "/api/v1/programaEstudiantil/getAllProgramaEstudiantil",
  obtenerProgramaEstudiantilPorId: urlBase + "/api/v1/programaEstudiantil/findProgramaEstuidiantilById",
  
  // Materia
  agregarMateria: urlBase + "/api/v1/materia/saveMaterias",
  actualizarMateria: urlBase + "/api/v1/materia/saveMaterias",
  obtenerMaterias: urlBase + "/api/v1/materia/getAllMaterias",
  obtenerMateriaPorId: urlBase + "/api/v1/materia/findMateriaById",
  
  // Previa
  agregarPrevia: urlBase + "/api/v1/previa/savePrevias",
  actualizarPrevia: urlBase + "/api/v1/previa/savePrevias",
  obtenerPrevias: urlBase + "/api/v1/previa/getAllPrevias",
  obtenerPreviaPorId: urlBase + "/api/v1/previa/findPreviasById",
  
  // DictadoMateria
  agregarDictadoMateria: urlBase + "/api/v1/dictadoMateria/saveDictadoMateria",
  actualizarDictadoMateria: urlBase + "/api/v1/dictadoMateria/saveDictadoMateria",
  obtenerDictadosMaterias: urlBase + "/api/v1/dictadoMateria/getAllDictadoMateria",
  obtenerDictadoMateriaPorId: urlBase + "/api/v1/dictadoMateria/findDictadosMateriaById",
  obtenerDictadosPorDocente: urlBase + "/api/v1/docente/getDictadoMateriaByDocenteId",
  obtenerDictadosCreadosIniciados: urlBase + "/api/v1/dictadoMateria/getByEstadoMateriaCreadoAndIniciado",
  
  // InscripcionDictadoMateria
  agregarInscripcionesDictadosMaterias: urlBase + "/api/v1/inscripcionDictadoMateria/inscrivirDictadosMasivo",
  actualizarInscripcionDictadoMateria: urlBase + "/api/v1/inscripcionDictadoMateria/saveInscripcioneDictadoMateria",
  asignarNotasInscripcionesDictadosMaterias: urlBase + "/api/v1/inscripcionDictadoMateria/calificarInscripcionDicatdoMasivo",
  obtenerInscripcionesDictadosMaterias: urlBase + "/api/v1/inscripcionDictadoMateria/getAllInscripcionDictadoMateria",
  obtenerInscripcionDictadoMateriaPorId: urlBase + "/api/v1/inscripcionDictadoMateria/findInscripcioneDictadoMateriaById",
  obtenerInscripcionesPorDictado: urlBase + "/api/v1/docente/findByDocenteAndDictadoMateria",
  
  // Examen
  agregarExamen: urlBase + "/api/v1/examen/saveExamen",
  actualizarExamen: urlBase + "/api/v1/examen/saveExamen",
  obtenerExamenes: urlBase + "/api/v1/examen/getAllExamenes",
  obtenerExamenPorId: urlBase + "/api/v1/examen/findExamenesById",
  obtenerExamenesPorDocente: urlBase + "/api/v1/docente/getExamenesByDocenteId",
  obtenerExamenesParaAlumno: urlBase + "/api/v1/examen/getExamnesParaAlumnos",
  obtenerExamenesPendientes: urlBase + "/api/v1/examen/getByEstadoExamenPendiente",
  
  // InscripcionExamen
  agregarInscripcionExamen: urlBase + "/api/v1/inscripcionExamen/saveInscripcionExamen",
  agregarInscripcionesExamenes: urlBase + "/api/v1/inscripcionExamen/inscrivirExamenMasivo",
  actualizarInscripcionExamen: urlBase + "/api/v1/inscripcionExamen/saveInscripcionExamen",
  asignarNotasInscripcionesExamenes: urlBase + "/api/v1/inscripcionExamen/calificarInscripcionExamenMasiva",
  obtenerInscripcionesExamenes: urlBase + "/api/v1/inscripcionExamen/getAllInscripcionExamen",
  obtenerInscripcionExamenPorId: urlBase + "/api/v1/inscripcionExamen/findInscripcionExamenById",
  obtenerInscripcionesPorExamen: urlBase + "/api/v1/docente/getInscripcionesExamenByExamenId",

  // Descuento
  agregarDescuento: urlBase + "/api/v1/descuentos/saveDescuento",
  actualizarDescuento: urlBase + "/api/v1/descuentos/saveDescuento",
  obtenerDescuentos: urlBase + "/api/v1/descuentos/getAllDescuento",
  obtenerDescuentoPorId: urlBase + "/api/v1/descuentos/findDescuentoById",
  
  // Ciudad
  agregarCiudad: urlBase + "/api/v1/ciudad/saveCiudad",
  actualizarCiudad: urlBase + "/api/v1/ciudad/saveCiudad",
  obtenerCiudades: urlBase + "/api/v1/ciudad/getAllCiudad",
  obtenerCiudadPorId: urlBase + "/api/v1/ciudad/findCiudadById",

  // Revalida
  agregarRevalida: urlBase + "/api/v1/revalidas/saveRevalida",
  actualizarRevalida: urlBase + "/api/v1/revalidas/saveRevalida",
  obtenerRevalidas: urlBase + "/api/v1/revalidas/getAllRevalida",
  obtenerRevalidaPorId: urlBase + "/api/v1/revalidas/findRevalidaById",
};
