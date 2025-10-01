export const camposTabla = [
  { name: "ID", selector: (row) => row?.idInscripcionExamen ?? "", sortable: true },
  { name: "Alumno", selector: (row) => row?.alumnoNombre ?? "", sortable: true },
  { name: "Materia", selector: (row) => row?.materiaExamenNombre ?? "", sortable: true },
  { name: "Estado inscripcion", selector: (row) => row?.estadoInscripcionExamen ?? "", sortable: true },
  { name: "Fecha inscripcion", selector: (row) => row?.fechaInscripcion ?? "", sortable: true },
  { name: "Nota", selector: (row) => row?.nota ?? "", sortable: true },
  { name: "Resultado", selector: (row) => row?.resultado ?? "", sortable: true },
];
