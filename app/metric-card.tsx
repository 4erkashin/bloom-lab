import type { Entry } from "@/scripts/history";

import styles from "./metric-card.module.css";
import type { Metric } from "./metrics";

export function MetricCard({
  baseline,
  history,
  latest,
  metric,
}: {
  baseline: Entry;
  history: Entry[];
  latest: Entry;
  metric: Metric;
}) {
  const barsThatFit = 20;
  const shown = history.slice(-barsThatFit);
  const highest = Math.max(...[baseline, ...shown].map(metric.getValue));
  const getHeight = (value: number) => `${(value / highest) * 100}%`;

  return (
    <section className={styles.card}>
      <div>
        <h2>{metric.name}</h2>
        <p>{metric.description}</p>
        <strong>{metric.format(metric.getValue(latest))}</strong>
        <p>Baseline {metric.format(metric.getValue(baseline))}</p>
      </div>

      <div aria-hidden className={styles.chart}>
        <div
          className={styles.baseline}
          style={{ bottom: getHeight(metric.getValue(baseline)) }}
        />
        {shown.map((entry) => (
          <div
            key={entry.commit}
            className={
              entry.commit === latest.commit ? styles.latestBar : styles.bar
            }
            style={{ height: getHeight(metric.getValue(entry)) }}
            title={`${entry.title}: ${metric.format(metric.getValue(entry))}`}
          />
        ))}
      </div>
    </section>
  );
}
