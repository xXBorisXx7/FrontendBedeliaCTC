export const camposTabla = [
  { name: "ID", selector: (row) => row?.ciudadId ?? "", sortable: true },
  { name: "Nombre", selector: (row) => row?.nombre ?? "", sortable: true },
  { name: "Departamento", selector: (row) => row?.departamento ?? "", sortable: true },
  { name: "País", selector: (row) => row?.pais ?? "", sortable: true },
];
