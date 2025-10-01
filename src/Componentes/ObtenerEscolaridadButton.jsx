import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { endpoints } from "../Config/endpoints";
import { obtener } from "../Servicios/ServicioCRUD";
import ctcLogo from "../assets/ctcLogo.png";
import pdfLogo from "../assets/pdfLogo.png"

const ObtenerEscolaridadButton = (id) => {

  const [loading, setLoading] = useState(false);

  const generateEscolaridadPdf = async () => {
    setLoading(true);
    try {
      // Llamada a la API utilizando la función 'obtener'
      console.log(id)
      const json = await obtener(endpoints.obtenerEscolaridad, id.id);

      // Validar que la respuesta tenga la estructura esperada
      if (!json.data) {
        throw new Error("No se encontraron datos en la respuesta de la API");
      }

      const { inscripcionesDictadoMateria, resumenDictadoMateria } = json.data;
      
      if(json.inscripcionesDictadoMateria==null && resumenDictadoMateria==null){
        alert("No existen datos ")
      }

      if (!inscripcionesDictadoMateria || inscripcionesDictadoMateria.length === 0) {
        throw new Error("No hay inscripciones de dictado de materia disponibles");
      }

      // Crear instancia de jsPDF
      const doc = new jsPDF();

      // Asignar la imagen importada directamente (sin llaves)
      const logoBase64 = ctcLogo;
      // Agregar el logo. Asegúrate de que ctcLogo sea una URL o cadena base64 válida.
      doc.addImage(logoBase64, 'PNG', 10, 10, 30, 20);

      // Agregar título y fecha
      doc.setFontSize(18);
      doc.text('Reporte Escolaridad', 60, 20);
      const currentDate = new Date().toLocaleDateString();
      doc.setFontSize(10);
      doc.text(`Fecha: ${currentDate}`, 60, 30);

      // ---------------------------------
      // Tabla 1: Datos del Alumno
      // ---------------------------------
      const alumnoInfo = inscripcionesDictadoMateria[0]
        ? {
            nombre: inscripcionesDictadoMateria[0].nombreAlumno,
            cedula: inscripcionesDictadoMateria[0].cedula,
          }
        : { nombre: 'N/D', cedula: 'N/D' };

      doc.setFontSize(12);
      doc.text('Datos del Alumno', 10, 55);
      doc.autoTable({
        startY: 60,
        head: [['Nombre', 'Cédula']],
        body: [[alumnoInfo.nombre, alumnoInfo.cedula]],
        theme: 'grid',
      });

      // ---------------------------------
      // Tabla 2: Inscripciones de Materias
      // (Se eliminó "Inasistencias" y se agregó "Aprobado en Examen")
      // ---------------------------------
      const startYTabla1 = doc.lastAutoTable.finalY + 10;
      doc.text('Inscripciones de Materias', 10, startYTabla1);
      const tabla2Columns = [
        'Nombre',
        'Nota Final',
        'Créditos Ganados',
        'Fecha Inscripción',
        'Resultado',
        'Aprobado en Examen',
        'Es Revalida'

      ];

      const tabla2Data = inscripcionesDictadoMateria.map(item => [
        item.nombre,
        item.notaFinal,
        item.creditosGanados,
        item.fechaInscripcion,
        item.resultado,
        item.inscripcionExamen ? "SI" : "",
        item.esRivalida ? "SI":"" // Si tiene inscripcion a examen, "SI", si no, vacío
      ]);

      doc.autoTable({
        startY: startYTabla1 + 5,
        head: [tabla2Columns],
        body: tabla2Data,
        theme: 'grid',
      });

      // ---------------------------------
      // Tabla 3: Inscripción a Examen (solo registros con datos)
      // ---------------------------------
      const inscripcionesExamen = inscripcionesDictadoMateria.filter(item => item.inscripcionExamen !== null);
      if (inscripcionesExamen.length > 0) {
        const startYTabla2 = doc.lastAutoTable.finalY + 10;
        doc.text('Inscripción a Examen', 10, startYTabla2);
        const tabla3Columns = [ 'Fecha Inscripción', 'Resultado', 'Nota', 'Estado', 'Materia Examen'];
        const tabla3Data = inscripcionesExamen.map(item => {
          const examen = item.inscripcionExamen;
          return [
            
            examen.fechaInscripcion,
            examen.resultado,
            examen.nota,
            examen.estadoInscripcionExamen,
            examen.materiaExamenNombre
          ];
        });
        doc.autoTable({
          startY: startYTabla2 + 5,
          head: [tabla3Columns],
          body: tabla3Data,
          theme: 'grid',
        });
      }

      // ---------------------------------
      // Tabla 4: Resumen Dictado Materia
      // ---------------------------------
      const startYTabla3 = doc.lastAutoTable.finalY + 10;
      doc.text('Resumen Dictado Materia', 10, startYTabla3);
      const tabla4Columns = ['Promedio', 'Total Créditos', 'Créditos Revalidados'];
      const tabla4Data = [[
        resumenDictadoMateria.promedio,
        resumenDictadoMateria.totalCreditos,
        resumenDictadoMateria.creditosRevalidados !== null ? resumenDictadoMateria.creditosRevalidados : '-'
      ]];
      doc.autoTable({
        startY: startYTabla3 + 5,
        head: [tabla4Columns],
        body: tabla4Data,
        theme: 'grid',
      });

      // Descargar PDF
      doc.save('reporte_escolaridad.pdf');

    } catch (error) {
      console.error('Error generando PDF:', error);
    }
    setLoading(false);
  };

  return (
    <button 
      onClick={generateEscolaridadPdf} 
      disabled={loading}
      style={{
        backgroundColor: "#d32f2f",
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        transition: "0.3s ease",
      }}
      onMouseEnter={(e) => e.target.style.opacity = "0.8"}
      onMouseLeave={(e) => e.target.style.opacity = "1"}
    >
       <img src={pdfLogo} height={20} width={20} alt="" />
      {loading ? 'Generando PDF...' : 'Obtener Escolaridad'}
    </button>
  );
};

export default ObtenerEscolaridadButton;
