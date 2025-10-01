export const camposTabla = [
  { name: "ID", selector: (row) => row?.pgEstudiantilId ?? "", sortable: true },
  { name: "Nombre", selector: (row) => row?.nombre ?? "", sortable: true },
  { name: "Codigo corto", selector: (row) => row?.codCarrera ?? "", sortable: true },
  { name: "Tipo de PE", selector: (row) => row?.tipoPE ?? "", sortable: true },
  { name: "Duración (meses)", selector: (row) => row?.duracionMeses ?? "", sortable: true },
  { name: "Descripción", selector: (row) => row?.descripcion ?? "", sortable: true },
];
