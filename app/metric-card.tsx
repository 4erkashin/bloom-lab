import type { MeasuredCommit } from "@/scripts/history";

import styles from "./metric-card.module.css";
import type { Metric } from "./metrics";

export function MetricCard({
  baseline,
  history,
  latest,
  metric,
}: {
  baseline: MeasuredCommit;
  history: MeasuredCommit[];
  latest: MeasuredCommit;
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
        {shown.map((measuredCommit) => (
          <div
            key={measuredCommit.commit}
            className={
              measuredCommit.commit === latest.commit
                ? styles.latestBar
                : styles.bar
            }
            style={{ height: getHeight(metric.getValue(measuredCommit)) }}
            title={`${measuredCommit.title}: ${metric.format(metric.getValue(measuredCommit))}`}
          />
        ))}
      </div>
    </section>
  );
}
