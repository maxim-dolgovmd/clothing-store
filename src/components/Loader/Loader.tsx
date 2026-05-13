import styles from "./Loader.module.css";

export function Loader() {
  return (
    <div className={styles["wrap"]} role="status" aria-live="polite">
      <div className={styles["spinner"]} aria-label="Загрузка" />
    </div>
  );
}
