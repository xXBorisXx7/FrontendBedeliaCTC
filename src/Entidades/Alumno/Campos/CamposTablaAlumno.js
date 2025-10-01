export const camposTabla = [
  { name: "ID", selector: (row) => row?.id ?? "", sortable: true },
  { name: "Cédula", selector: (row) => row?.cedula ?? "", sortable: true },
  { name: "Nombre", selector: (row) => row?.nombreCompleto ?? "", sortable: true },
  { 
    name: "Cuotas al día", 
    selector: (row) => row?.cuotaAlDia === true ? "Sí" : row?.cuotaAlDia === false ? "No" : "", 
    sortable: true 
  },
  { name: "Celular", selector: (row) => row?.celular ?? "", sortable: true },
  { name: "Email", selector: (row) => row?.mail ?? "", sortable: true },
  { name: "Domicilio", selector: (row) => row?.domicilio ?? "", sortable: true },
  { name: "Ciudad", selector: (row) => row?.ciudadNombre ?? "", sortable: true },
  { name: "Institución proveniente", selector: (row) => row?.institucionProveniente ?? "", sortable: true },
  { name: "Último año cursado", selector: (row) => row?.ultimoAñoCursado ?? "", sortable: true },
  { name: "Último año aprobado", selector: (row) => row?.ultimoAñoAprobado ?? "", sortable: true },
  { name: "Fecha de nacimiento", selector: (row) => row?.fechaNacimiento ?? "", sortable: true },
];
