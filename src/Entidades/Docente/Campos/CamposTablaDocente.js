export const camposTabla = [
  { name: "ID", selector: (row) => row?.id ?? "", sortable: true },
  { name: "Cédula", selector: (row) => row?.cedula ?? "", sortable: true },
  { name: "Nombre", selector: (row) => row?.nombreCompleto ?? "", sortable: true },
  { name: "Estado", selector: (row) => row?.estadoEmpleado ?? "", sortable: true },
  { name: "Celular", selector: (row) => row?.celular ?? "", sortable: true },
  { name: "Email", selector: (row) => row?.mail ?? "", sortable: true },
  { name: "Domicilio", selector: (row) => row?.domicilio ?? "", sortable: true },
  { name: "Ciudad", selector: (row) => row?.ciudadNombre ?? "", sortable: true },
];
