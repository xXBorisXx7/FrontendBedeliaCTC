export const camposTabla = [
  { name: "ID", selector: (row) => row?.descuentosId ?? "", sortable: true },
  { name: "Nombre", selector: (row) => row?.nombre ?? "", sortable: true },
  { name: "Porcentaje", selector: (row) => row?.porcentaje ?? "", sortable: true },
  { name: "Fecha alta", selector: (row) => row?.fechaAlta ?? "", sortable: true },
];
