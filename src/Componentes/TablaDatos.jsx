import React from "react";
import DataTable from "react-data-table-component";
import { Link } from "react-router-dom";
import styles from "../Estilos/TablaDatos.module.css";
import { scrollToTop } from "../Utils/varios";
import { obtenerId } from "../Utils/varios";

const TablaDatos = ({
  campos,
  datos,
  filtros,
  setFiltros,
  titulo,
  txtAgregar,
  txtAgregarLote,
  rutaAgregar,
  rutaAgregarLote,
  rutaModificar,
  rutaAsignarNotas,
  rutaVer,
  rutaInscribir,
  rutaVolver,
  handleChange,
  handleSubmit,
  tipoEntidad, // "InscripcionExamen" - "InscripcionDictado"
  quitarPaginacion,
}) => {
  // Aplica los cambios en los filtros
  const handleFilterChange = (e, filterName) => {
    setFiltros((prev) => ({ ...prev, [filterName]: e.target.value }));
  };

  // Columnas personalizadas
  const columnasPersonalizadas = [
    {
      name: "Nota",
      cell: (fila) => {
        // Obtengo la clave id
        const id = obtenerId(fila);

        return (
          <input
            type="number"
            name="nota"
            value={fila.nota || ""}
            onChange={(e) => {
              handleChange(e, id);
            }}
            required
            className={styles.input}
            style={{
              width: "40%",
              border: "1px solid #ccc",
              borderRadius: "5px",
              marginLeft: "22px",
              padding: "5px",
              paddingLeft: "22px",
              textAlign: "center",
            }}
          />
        );
      },
      ignoreRowClick: true,
      $allowOverflow: true,
    },
    {
      name: "Inasistencias",
      cell: (fila) => {
        // Obtengo la clave id
        const id = obtenerId(fila);

        return (
          <input
            type="number"
            name="inasistencias"
            value={fila.inasistencias || ""}
            onChange={(e) => {
              handleChange(e, id);
            }}
            required
            className={styles.input}
            style={{
              width: "40%",
              border: "1px solid #ccc",
              borderRadius: "5px",
              marginLeft: "22px",
              padding: "5px",
              paddingLeft: "22px",
              textAlign: "center",
            }}
          />
        );
      },
      ignoreRowClick: true,
      $allowOverflow: true,
    },
    {
      name: "Nota final",
      cell: (fila) => {
        // Obtengo la clave id
        const id = obtenerId(fila);

        return (
          <input
            type="number"
            name="notaFinal"
            value={fila.notaFinal || ""}
            onChange={(e) => {
              handleChange(e, id);
            }}
            required
            className={styles.input}
            style={{
              width: "40%",
              border: "1px solid #ccc",
              borderRadius: "5px",
              marginLeft: "22px",
              padding: "5px",
              paddingLeft: "22px",
              textAlign: "center",
            }}
          />
        );
      },
      ignoreRowClick: true,
      $allowOverflow: true,
    },
  ];

  // Filtrar columnas personalizadas según tipoEntidad
  const columnasPersonalizadasFiltradas =
    tipoEntidad === "InscripcionExamen"
      ? [columnasPersonalizadas[0]] // Solo muestra la columna "Nota"
      : tipoEntidad === "InscripcionDictado"
      ? columnasPersonalizadas.slice(1, 3) // Muestra "Nota final" e "Inasistencias"
      : [];

  // Extraer nombres de las columnas personalizadas filtradas
  const nombresPersonalizados = columnasPersonalizadasFiltradas.map(
    (columna) => columna.name
  );

  // Filtrar columnas repetidas solo si handleSubmit y handleChange son válidos
  const camposFiltrados =
    handleSubmit && handleChange
      ? campos.filter(
          (columna) => !nombresPersonalizados.includes(columna.name)
        )
      : campos;

  // Añadir columna con los botones para ese registro
  let cantidad = 0;
  let ancho = "0";
  if (rutaModificar !== "undefined") {
    cantidad++;
  }
  if (rutaVer) {
    cantidad++;
  }
  if (rutaAsignarNotas) {
    cantidad++;
  }
  if (rutaInscribir) {
    cantidad++;
  }
  switch (cantidad) {
    case 0:
      ancho = "200px";
      break;
    case 1:
      ancho = "200px";
      break;
    case 2:
      ancho = "260px";
      break;
    case 3:
      ancho = "320px";
      break;
    case 4:
      ancho = "380px";
      break;
    default:
      ancho = "200px";
  }
  const mostrarAcciones =
    rutaModificar || rutaVer || rutaAsignarNotas || rutaInscribir;
  const campoConAcciones = [
    mostrarAcciones && {
      name: "Acciones",
      cell: (fila) => {
        // Obtengo la clave id
        const id = obtenerId(fila);
        return (
          <>
            <div
              style={{
                marginLeft: "22px",
              }}
            >
              <div style={{ display: "flex", gap: "5px" }}>
                {/* Boton modificar */}
                {rutaModificar && id && (
                  <Link to={rutaModificar + "/" + id}>
                    <button
                      onClick={scrollToTop}
                      className={
                        styles.actionButton + " " + styles.buttonSkyblue
                      }
                    >
                      Modificar
                    </button>
                  </Link>
                )}
                {/* Boton asignar notas */}
                {rutaAsignarNotas && id && (
                  <Link to={rutaAsignarNotas + "/" + id}>
                    <button
                      onClick={scrollToTop}
                      className={styles.actionButton + " " + styles.buttonGreen}
                    >
                      Notas
                    </button>
                  </Link>
                )}
                {/* Boton ver */}
                {rutaVer && id && (
                  <Link to={rutaVer + "/" + id}>
                    <button
                      onClick={scrollToTop}
                      className={
                        styles.actionButton + " " + styles.buttonYellow
                      }
                    >
                      Ver más
                    </button>
                  </Link>
                )}
                {/* Boton inscribir */}
                {rutaInscribir && id && (
                  <Link to={rutaInscribir + "/" + id}>
                    <button
                      onClick={scrollToTop}
                      className={styles.actionButton + " " + styles.buttonGreen}
                    >
                      Inscribir
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </>
        );
      },
      ignoreRowClick: true,
      $allowOverflow: true,
      $button: true,
      width: ancho,
    },
  ];

  // Ajusto el orden y junto todo
  const camposFinales = [
    ...campoConAcciones,
    ...camposFiltrados,
    ...(handleSubmit && handleChange ? columnasPersonalizadasFiltradas : []),
  ].filter(Boolean);

  return (
    <>
      <div className={styles.headerContainer}>
        {/* Titulo */}
        {titulo && <h1 className={styles.header}>{titulo}</h1>}
      </div>
      <div className={styles.container}>
        <div className={styles.filterContainer}>
          <div className={styles.filters}>
            {/* Boton volver */}
            {rutaVolver && (
              <Link to={rutaVolver}>
                <button
                  onClick={scrollToTop}
                  className={`${styles.addButton} ${styles.buttonSkyblue}`}
                >
                  Volver
                </button>
              </Link>
            )}
            {/* Boton enviar */}
            {handleSubmit && handleChange && (
              <button
                onClick={() => {
                  scrollToTop();
                  handleSubmit();
                }}
                className={styles.addButton}
              >
                Enviar
              </button>
            )}
            {/* Boton agregar */}
            {rutaAgregar && (
              <Link to={rutaAgregar}>
                <button onClick={scrollToTop} className={styles.addButton}>
                  {txtAgregar ? txtAgregar : "Registrar"}
                </button>
              </Link>
            )}
            {/* Boton agregar por lote */}
            {rutaAgregarLote && (
              <Link to={rutaAgregarLote}>
                <button onClick={scrollToTop} className={styles.addButton}>
                  {txtAgregarLote ? txtAgregarLote : "Registro múltiple"}
                </button>
              </Link>
            )}

            {/* Genera los inputs para los filtros */}
            {filtros &&
              Object.keys(filtros).map((filterKey) => (
                <input
                  key={filterKey}
                  type="text"
                  placeholder={"Filtrar por " + filterKey}
                  value={filtros[filterKey]}
                  onChange={(e) => handleFilterChange(e, filterKey)}
                  className={styles.input}
                />
              ))}
          </div>
        </div>

        {/* Le paso los datos al DataTable */}
        <div className={styles.tableContainer}>
          <DataTable
            columns={camposFinales}
            data={datos}
            highlightOnHover
            striped
            {...(!quitarPaginacion && {
              pagination: true,
              paginationPerPage: 10,
              paginationRowsPerPageOptions: [10, 20, 30],
              paginationComponentOptions: {
                rowsPerPageText: "Filas por página",
                rangeSeparatorText: "de",
              },
            })}
            customStyles={{
              headCells: {
                style: {
                  fontSize: "16px",
                  padding: "10px 20px 10px 42px",
                  color: "#007bff",
                  justifyContent: "center",
                  width: "200px",
                },
              },
              cells: {
                style: {
                  fontSize: "14px",
                  padding: "10px 20px",
                  justifyContent: "center",
                },
              },
            }}
            noDataComponent={
              <div style={{ fontSize: "17px", padding: "20px" }}>
                {"No hay datos disponibles"}
              </div>
            }
          />
        </div>
      </div>
    </>
  );
};

export default TablaDatos;
