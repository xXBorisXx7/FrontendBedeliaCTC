export const camposTabla = [
  { name: "ID", selector: (row) => row?.id ?? "", sortable: true },
  { name: "Materia", selector: (row) => row?.nombre ?? "", sortable: true },
  { name: "Docente", selector: (row) => row?.nombreDocente ?? "", sortable: true },
  { name: "Estado", selector: (row) => row?.estadoMateria ?? "", sortable: true },
  { name: "Programa estudiantil", selector: (row) => row?.programaEstudiantilNombre ?? "", sortable: true },
  { name: "Semestre", selector: (row) => row?.semestre ?? "", sortable: true },
  { name: "Fecha inicio", selector: (row) => row?.fechaInicio ?? "", sortable: true },
  { name: "Fecha final", selector: (row) => row?.fechaFinal ?? "", sortable: true },
  { name: "Valor créditos", selector: (row) => row?.valorCreditos ?? "", sortable: true },
  { 
    name: "Requiere ganancia", 
    selector: (row) => row?.requiereGanancia === true ? "Sí" : row?.requiereGanancia === false ? "No" : "", 
    sortable: true 
  },
  { name: "Nota mínima aprobación", selector: (row) => row?.notaMinimaAprovacion ?? "", sortable: true },
  { 
    name: "Exonerable", 
    selector: (row) => row?.exonerable === true ? "Sí" : row?.exonerable === false ? "No" : "", 
    sortable: true 
  },
  { name: "Nota mínima exonerable", selector: (row) => row?.notaMinimaExonerable ?? "", sortable: true },
  { 
    name: "Examen obligatorio", 
    selector: (row) => row?.examenObligatorio === true ? "Sí" : row?.examenObligatorio === false ? "No" : "", sortable: true 
  },
];
