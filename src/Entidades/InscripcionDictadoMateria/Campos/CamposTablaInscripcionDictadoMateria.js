export const camposTabla = [
  { name: "ID", selector: (row) => row?.idInscripcioneDictadoMateria ?? "", sortable: true },
  { name: "Alumno", selector: (row) => row?.nombreAlumno ?? "", sortable: true },
  { name: "Dictado", selector: (row) => row?.nombre ?? "", sortable: true },
  { name: "Estado inscripción", selector: (row) => row?.estadoInscripcionDictado ?? "", sortable: true },
  { name: "Fecha de inscripción", selector: (row) => row?.fechaInscripcion ?? "", sortable: true },
  { name: "Inasistencias", selector: (row) => row?.inasistencias ?? "", sortable: true },
  { name: "Nota final", selector: (row) => row?.notaFinal ?? "", sortable: true },
  { name: "Resultado", selector: (row) => row?.resultado ?? "", sortable: true },
  { 
    name: "Es revalida", 
    selector: (row) => row?.esRivalida === true ? "Sí" : row?.esRivalida === false ? "No" : "", 
    sortable: true 
  },
  { name: "Creditos ganados", selector: (row) => row?.creditosGanados ?? "", sortable: true },
];
