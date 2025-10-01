import styles from "../Estilos/Alerta.module.css";

function Alerta({ mostrar, alertas = [] }) { // {texto: "", tipo: ""}
  return (
    <div className={styles.card}>
      {alertas.map((alerta, index) => {
        // Establecer color según el tipo de mensaje
        let color;
        switch (alerta.tipo) {
          case "EXITO":
            color = "green";
            break;
          case "ERROR":
            color = "red";
            break;
          default:
            color = "#333";
            break;
        }

        // Devolver el JSX para cada mensaje dentro del map
        return (
          <div key={index}>
            <p className={styles.description} style={{ color: color }}>
              {alerta.texto}
            </p>
          </div>
        );
      })}

      <div className={styles.buttonContainer}>
        <button className={styles.acceptButton} onClick={() => mostrar(false)}>
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default Alerta;
