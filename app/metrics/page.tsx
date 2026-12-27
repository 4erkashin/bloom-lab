import measured from "@/snapshots.json";

import { MetricCard } from "./metric-card";
import { metrics } from "./metrics";
import styles from "./page.module.css";
import { SnapshotTable } from "./snapshot-table";

const { baseline, latest, snapshots } = measured;

export default function Metrics() {
  return (
    <main className={styles.page}>
      <h1>Metrics</h1>
      <p>
        How fast and how big the codebase is after each change. The dashed line
        is the baseline: “{baseline.title}”. Timings can move by 15% on their
        own.
      </p>

      <div className={styles.metrics}>
        {metrics.map((metric) => (
          <MetricCard
            key={metric.name}
            metric={metric}
            snapshots={snapshots}
            baseline={baseline}
            latest={latest}
          />
        ))}
      </div>

      <SnapshotTable metrics={metrics} snapshots={snapshots} />
    </main>
  );
}
