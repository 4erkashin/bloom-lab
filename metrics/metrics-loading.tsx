import styles from "./metrics-page.module.css";

export function MetricsLoading() {
  return (
    <main className={styles.page}>
      <h1>Metrics</h1>
      <p>Getting the newest numbers…</p>
    </main>
  );
}
