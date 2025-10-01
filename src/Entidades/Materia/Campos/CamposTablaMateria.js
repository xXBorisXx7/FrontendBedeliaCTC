export const camposTabla = [
  { name: "ID", selector: (row) => row?.idMaterias ?? "", sortable: true },
  { name: "Nombre", selector: (row) => row?.nombre ?? "", sortable: true },
  { name: "Codigo corto", selector: (row) => row?.codigoCorto ?? "", sortable: true },
  { name: "Semestre", selector: (row) => row?.semestrPertenece ?? "", sortable: true },
  { name: "Programa estudiantil", selector: (row) => row?.programaEstudiantil?.nombre ?? "", sortable: true },
];
