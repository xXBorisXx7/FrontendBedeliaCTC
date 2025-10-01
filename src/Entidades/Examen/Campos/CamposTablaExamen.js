export const camposTabla = [
  { name: "ID", selector: (row) => row?.idExamen ?? "", sortable: true },
  { name: "Materia", selector: (row) => row?.materiaNombre ?? "", sortable: true },
  { name: "Docente", selector: (row) => row?.docenteNombre ?? "", sortable: true },
  { name: "Estado", selector: (row) => row?.estadoExamen ?? "", sortable: true },
  { name: "Nota mínima aprobación", selector: (row) => row?.notaMinimaAprovacion ?? "", sortable: true },
  { name: "Fecha examen", selector: (row) => row?.fechaExamen ?? "", sortable: true },
  { name: "Hora examen", selector: (row) => row?.horaExamen ?? "", sortable: true },
  { name: "Fecha clase de consulta", selector: (row) => row?.fechaClaseConsulta ?? "", sortable: true },
  { name: "Hora clase de consulta", selector: (row) => row?.horaClaseConsulta ?? "", sortable: true },
];
