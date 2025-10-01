import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RutaPrivada from "./Componentes/RutaPrivada";
import { rutas, rutaRelativa } from "./Config/rutas";
import PaginaLogin from "./Componentes/PaginaLogin";
import PaginaInicio from "./Componentes/PaginaInicio";
import PaginaCambiarContraseña from "./Componentes/PaginaCambiarContraseña";

{
  /* Admin */
}
import PaginaAgregarAdmin from "./Entidades/Admin/Paginas/PaginaAgregarAdmin";
import PaginaActualizarAdmin from "./Entidades/Admin/Paginas/PaginaActualizarAdmin";
import PaginaObtenerAdmins from "./Entidades/Admin/Paginas/PaginaObtenerAdmins";

{
  /* Docente */
}
import PaginaAgregarDocente from "./Entidades/Docente/Paginas/PaginaAgregarDocente";
import PaginaActualizarDocente from "./Entidades/Docente/Paginas/PaginaActualizarDocente";
import PaginaObtenerDocentes from "./Entidades/Docente/Paginas/PaginaObtenerDocentes";

{
  /* Alumno */
}
import PaginaAgregarAlumno from "./Entidades/Alumno/Paginas/PaginaAgregarAlumno";
import PaginaActualizarAlumno from "./Entidades/Alumno/Paginas/PaginaActualizarAlumno";
import PaginaObtenerAlumnos from "./Entidades/Alumno/Paginas/PaginaObtenerAlumnos";
import PaginaVerAlumno from "./Entidades/Alumno/Paginas/PaginaVerAlumno";
import PaginaObtenerInscripcionesAlumno from "./Entidades/Alumno/Paginas/PaginaObtenerInscripcionesAlumno";

{
  /* ProgramaEstudiantil */
}
import PaginaAgregarProgramaEstudiantil from "./Entidades/ProgramaEstudiantil/Paginas/PaginaAgregarProgramaEstudiantil";
import PaginaActualizarProgramaEstudiantil from "./Entidades/ProgramaEstudiantil/Paginas/PaginaActualizarProgramaEstudiantil";
import PaginaObtenerProgramasEstudiantiles from "./Entidades/ProgramaEstudiantil/Paginas/PaginaObtenerProgramasEstudiantiles";

{
  /* Materia */
}
import PaginaAgregarMateria from "./Entidades/Materia/Paginas/PaginaAgregarMateria";
import PaginaActualizarMateria from "./Entidades/Materia/Paginas/PaginaActualizarMateria";
import PaginaObtenerMaterias from "./Entidades/Materia/Paginas/PaginaObtenerMaterias";
import PaginaVerMateria from "./Entidades/Materia/Paginas/PaginaVerMateria";

{
  /* Previa */
}
import PaginaAgregarPrevia from "./Entidades/Previa/Paginas/PaginaAgregarPrevia";
import PaginaActualizarPrevia from "./Entidades/Previa/Paginas/PaginaActualizarPrevia";
import PaginaObtenerPrevias from "./Entidades/Previa/Paginas/PaginaObtenerPrevias";

{
  /* DictadoMateria */
}
import PaginaAgregarDictadoMateria from "./Entidades/DictadoMateria/Paginas/PaginaAgregarDictadoMateria";
import PaginaActualizarDictadoMateria from "./Entidades/DictadoMateria/Paginas/PaginaActualizarDictadoMateria";
import PaginaObtenerDictadosMaterias from "./Entidades/DictadoMateria/Paginas/PaginaObtenerDictadosMaterias";
import PaginaVerDictadoMateria from "./Entidades/DictadoMateria/Paginas/PaginaVerDictadoMateria";

{
  /* InscripcionDictadoMateria */
}
import PaginaAgregarInscripcionesDictadosMaterias from "./Entidades/InscripcionDictadoMateria/Paginas/PaginaAgregarInscripcionesDictadosMaterias";
import PaginaActualizarInscripcionDictadoMateria from "./Entidades/InscripcionDictadoMateria/Paginas/PaginaActualizarInscripcionDictadoMateria";
import PaginaAsignarNotasInscripcionesDictadosMaterias from "./Entidades/InscripcionDictadoMateria/Paginas/PaginaAsignarNotasInscripcionesDictadosMaterias";
import PaginaObtenerInscripcionesDictadosMaterias from "./Entidades/InscripcionDictadoMateria/Paginas/PaginaObtenerInscripcionesDictadosMaterias";

{
  /* Examen */
}
import PaginaAgregarExamen from "./Entidades/Examen/Paginas/PaginaAgregarExamen";
import PaginaActualizarExamen from "./Entidades/Examen/Paginas/PaginaActualizarExamen";
import PaginaObtenerExamenes from "./Entidades/Examen/Paginas/PaginaObtenerExamenes";
import PaginaVerExamen from "./Entidades/Examen/Paginas/PaginaVerExamen";

{
  /* InscripcionExamen */
}
import PaginaInscribirseExamenes from "./Entidades/InscripcionExamen/Paginas/PaginaInscribirseExamenes";
import PaginaAgregarInscripcionesExamenes from "./Entidades/InscripcionExamen/Paginas/PaginaAgregarInscripcionesExamenes";
import PaginaActualizarInscripcionExamen from "./Entidades/InscripcionExamen/Paginas/PaginaActualizarInscripcionExamen";
import PaginaAsignarNotasInscripcionesExamenes from "./Entidades/InscripcionExamen/Paginas/PaginaAsignarNotasInscripcionesExamenes";
import PaginaObtenerInscripcionesExamenes from "./Entidades/InscripcionExamen/Paginas/PaginaObtenerInscripcionesExamenes";

{
  /* Descuento */
}
import PaginaAgregarDescuento from "./Entidades/Descuento/Paginas/PaginaAgregarDescuento";
import PaginaActualizarDescuento from "./Entidades/Descuento/Paginas/PaginaActualizarDescuento";
import PaginaObtenerDescuentos from "./Entidades/Descuento/Paginas/PaginaObtenerDescuentos";

{
  /* Ciudad */
}
import PaginaAgregarCiudad from "./Entidades/Ciudad/Paginas/PaginaAgregarCiudad";
import PaginaActualizarCiudad from "./Entidades/Ciudad/Paginas/PaginaActualizarCiudad";
import PaginaObtenerCiudades from "./Entidades/Ciudad/Paginas/PaginaObtenerCiudades";

{
  /* Revalida */
}
import PaginaAgregarRevalida from "./Entidades/Revalida/Paginas/PaginaAgregarRevalida";
import PaginaActualizarRevalida from "./Entidades/Revalida/Paginas/PaginaActualizarRevalida";
import PaginaObtenerRevalidas from "./Entidades/Revalida/Paginas/PaginaObtenerRevalidas";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirigir a inicio */}
        <Route path="/" element={<Navigate to={rutas.inicio} replace />} />

        {/* Ruta de Login */}
        <Route path={rutas.login} element={<PaginaLogin />} />

        {/* Rutas protegidas */}
        <Route element={<RutaPrivada />}>
          {/* Ruta inicio */}
          <Route path={rutas.inicio} element={<PaginaInicio />}>
            <Route
              path={rutas.cambiarContraseña}
              element={<PaginaCambiarContraseña />}
            ></Route>

            {/* Rutas del admin */}
            <Route
              element={<RutaPrivada rolesPermitidos={["ADMINISTRATIVO"]} />}
            >
              {/* Admin */}
              <Route
                path={rutaRelativa(rutas.agregarAdmin)}
                element={<PaginaAgregarAdmin />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarAdmin) + "/:id"}
                element={<PaginaActualizarAdmin />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerAdmins)}
                element={<PaginaObtenerAdmins />}
              />

              {/* Docente */}
              <Route
                path={rutaRelativa(rutas.agregarDocente)}
                element={<PaginaAgregarDocente />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarDocente) + "/:id"}
                element={<PaginaActualizarDocente />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerDocentes)}
                element={<PaginaObtenerDocentes />}
              />

              {/* Alumno */}
              <Route
                path={rutaRelativa(rutas.agregarAlumno)}
                element={<PaginaAgregarAlumno />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarAlumno) + "/:id"}
                element={<PaginaActualizarAlumno />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerAlumnos)}
                element={<PaginaObtenerAlumnos />}
              />
              <Route
                path={rutaRelativa(rutas.verAlumno) + "/:id"}
                element={<PaginaVerAlumno />}
              />

              {/* Programa Estudiantil */}
              <Route
                path={rutaRelativa(rutas.agregarProgramaEstudiantil)}
                element={<PaginaAgregarProgramaEstudiantil />}
              />
              <Route
                path={
                  rutaRelativa(rutas.actualizarProgramaEstudiantil) + "/:id"
                }
                element={<PaginaActualizarProgramaEstudiantil />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerProgramasEstudiantiles)}
                element={<PaginaObtenerProgramasEstudiantiles />}
              />

              {/* Materia */}
              <Route
                path={rutaRelativa(rutas.agregarMateria)}
                element={<PaginaAgregarMateria />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarMateria) + "/:id"}
                element={<PaginaActualizarMateria />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerMaterias)}
                element={<PaginaObtenerMaterias />}
              />
              <Route
                path={rutaRelativa(rutas.verMateria) + "/:id"}
                element={<PaginaVerMateria />}
              />

              {/* Previa */}
              <Route
                path={rutaRelativa(rutas.agregarPrevia)}
                element={<PaginaAgregarPrevia />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarPrevia) + "/:id"}
                element={<PaginaActualizarPrevia />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerPrevias)}
                element={<PaginaObtenerPrevias />}
              />

              {/* DictadoMateria */}
              <Route
                path={rutaRelativa(rutas.agregarDictadoMateria)}
                element={<PaginaAgregarDictadoMateria />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarDictadoMateria) + "/:id"}
                element={<PaginaActualizarDictadoMateria />}
              />
              {/* El obtener se movio a una seccion compartida */}
              <Route
                path={rutaRelativa(rutas.verDictadoMateria) + "/:id"}
                element={<PaginaVerDictadoMateria />}
              />

              {/* InscripcionDictadoMateria */}
              <Route
                path={
                  rutaRelativa(rutas.agregarInscripcionesDictadosMaterias) +
                  "/:id"
                }
                element={<PaginaAgregarInscripcionesDictadosMaterias />}
              />
              <Route
                path={rutaRelativa(rutas.agregarInscripcionesDictadosMaterias)}
                element={<PaginaAgregarInscripcionesDictadosMaterias />}
              />
              <Route
                path={
                  rutaRelativa(rutas.actualizarInscripcionDictadoMateria) +
                  "/:id"
                }
                element={<PaginaActualizarInscripcionDictadoMateria />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerInscripcionesDictadosMaterias)}
                element={<PaginaObtenerInscripcionesDictadosMaterias />}
              />

              {/* Examen */}
              <Route
                path={rutaRelativa(rutas.agregarExamen)}
                element={<PaginaAgregarExamen />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarExamen) + "/:id"}
                element={<PaginaActualizarExamen />}
              />
              {/* El obtener se movio a una seccion compartida */}
              <Route
                path={rutaRelativa(rutas.verExamen) + "/:id"}
                element={<PaginaVerExamen />}
              />

              {/* InscripcionExamen */}
              <Route
                path={rutaRelativa(rutas.agregarInscripcionesExamenes) + "/:id"}
                element={<PaginaAgregarInscripcionesExamenes />}
              />
              <Route
                path={rutaRelativa(rutas.agregarInscripcionesExamenes)}
                element={<PaginaAgregarInscripcionesExamenes />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarInscripcionExamen) + "/:id"}
                element={<PaginaActualizarInscripcionExamen />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerInscripcionesExamenes)}
                element={<PaginaObtenerInscripcionesExamenes />}
              />

              {/* Descuento */}
              <Route
                path={rutaRelativa(rutas.agregarDescuento)}
                element={<PaginaAgregarDescuento />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarDescuento) + "/:id"}
                element={<PaginaActualizarDescuento />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerDescuentos)}
                element={<PaginaObtenerDescuentos />}
              />

              {/* Ciudad */}
              <Route
                path={rutaRelativa(rutas.agregarCiudad)}
                element={<PaginaAgregarCiudad />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarCiudad) + "/:id"}
                element={<PaginaActualizarCiudad />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerCiudades)}
                element={<PaginaObtenerCiudades />}
              />

              {/* Revalida */}
              <Route
                path={rutaRelativa(rutas.agregarRevalida)}
                element={<PaginaAgregarRevalida />}
              />
              <Route
                path={rutaRelativa(rutas.actualizarRevalida) + "/:id"}
                element={<PaginaActualizarRevalida />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerRevalidas)}
                element={<PaginaObtenerRevalidas />}
              />
            </Route>

            {/* Rutas compartidas del docente y admin */}
            <Route
              element={
                <RutaPrivada rolesPermitidos={["DOCENTE", "ADMINISTRATIVO"]} />
              }
            >
              <Route
                path={rutaRelativa(rutas.obtenerDictadosMaterias)}
                element={<PaginaObtenerDictadosMaterias />}
              />
              <Route
                path={rutaRelativa(rutas.obtenerExamenes)}
                element={<PaginaObtenerExamenes />}
              />
              <Route
                path={
                  rutaRelativa(
                    rutas.asignarNotasInscripcionesDictadosMaterias
                  ) + "/:id"
                }
                element={<PaginaAsignarNotasInscripcionesDictadosMaterias />}
              />
              <Route
                path={
                  rutaRelativa(rutas.asignarNotasInscripcionesExamenes) + "/:id"
                }
                element={<PaginaAsignarNotasInscripcionesExamenes />}
              />
            </Route>

            {/* Rutas del alumno */}
            <Route element={<RutaPrivada rolesPermitidos={["ALUMNO"]} />}>
              <Route
                path={rutaRelativa(rutas.obtenerInscripcionesAlumno)}
                element={<PaginaObtenerInscripcionesAlumno />}
              />
              <Route
                path={rutaRelativa(rutas.inscribirseExamenes)}
                element={<PaginaInscribirseExamenes />}
              />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
