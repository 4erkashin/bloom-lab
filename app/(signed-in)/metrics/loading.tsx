import styles from "./page.module.css";

export default function Loading() {
  return (
    <main className={styles.page}>
      <h1>Metrics</h1>
      <p>Getting the newest numbers…</p>
    </main>
  );
}
