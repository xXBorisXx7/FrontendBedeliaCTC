export const camposTabla = [
  { name: "ID", selector: (row) => row?.id ?? "", sortable: true },
  { name: "Materia", selector: (row) => row?.materia?.nombre ?? "", sortable: true },
  { name: "Previa", selector: (row) => row?.previa?.nombre ?? "", sortable: true },
  { name: "Tipo previa", selector: (row) => row?.eTipoPrevia ?? "", sortable: true },
];
