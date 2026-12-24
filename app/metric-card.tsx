import styles from "./metric-card.module.css";
import type { Snapshot, Metric } from "./metrics";

export function MetricCard({
  metric,
  snapshots,
  baseline,
  latest,
}: {
  metric: Metric;
  snapshots: Snapshot[];
  baseline: Snapshot;
  latest: Snapshot;
}) {
  const oldestFirst = [...snapshots].reverse();
  const highest = Math.max(...snapshots.map(metric.getValue));
  const getHeight = (value: number) => `${(value / highest) * 100}%`;

  return (
    <section className={styles.card}>
      <div>
        <h2>{metric.name}</h2>
        <p>{metric.description}</p>
        <strong>{metric.format(metric.getValue(latest))}</strong>
        <p>Baseline {metric.format(metric.getValue(baseline))}</p>
      </div>

      <div className={styles.chart} aria-hidden>
        <div
          className={styles.baseline}
          style={{ bottom: getHeight(metric.getValue(baseline)) }}
        />
        {oldestFirst.map((snapshot) => (
          <div
            key={snapshot.title}
            className={
              snapshot.title === latest.title ? styles.latestBar : styles.bar
            }
            style={{ height: getHeight(metric.getValue(snapshot)) }}
            title={`${snapshot.title}: ${metric.format(metric.getValue(snapshot))}`}
          />
        ))}
      </div>
    </section>
  );
}
