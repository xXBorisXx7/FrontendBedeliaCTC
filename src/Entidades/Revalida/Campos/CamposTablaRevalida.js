export const camposTabla = [
  { name: "ID", selector: (row) => row?.id ?? "", sortable: true },
  { name: "Materia", selector: (row) => row?.nombreMateria ?? "", sortable: true },
  { name: "Alumno", selector: (row) => row?.nombreAlumno ?? "", sortable: true },
  { name: "Estado", selector: (row) => row?.estadoRivalida ?? "", sortable: true },
  { name: "Programa estudiantil", selector: (row) => row?.programaEstudiantilNombre ?? "", sortable: true },
  { name: "Valor creditos", selector: (row) => row?.valorCreditos ?? "", sortable: true },
  { name: "Institución cursada", selector: (row) => row?.institucionCursada ?? "", sortable: true },
  { name: "Fecha reválida", selector: (row) => row?.fechaRivalida ?? "", sortable: true },
];

