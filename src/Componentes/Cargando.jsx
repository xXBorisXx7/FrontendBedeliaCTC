import styles from "../Estilos/Cargando.module.css"

function Cargando() {
  return (
    <div className={styles.dot_spinner}>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
      <div className={styles.dot_spinner__dot}></div>
    </div>
  );
}

export default Cargando;
