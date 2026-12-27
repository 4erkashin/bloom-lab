import Link from "next/link";

import measured from "@/snapshots.json";

import { MetricCard } from "./metric-card";
import { metrics } from "./metrics";
import styles from "./page.module.css";
import { routes } from "./routes";
import { SnapshotTable } from "./snapshot-table";

const { baseline, latest, snapshots } = measured;

export default function Home() {
  return (
    <main className={styles.page}>
      <h1>bloom-lab</h1>
      <p>
        How fast and how big the codebase is after each change. The dashed line
        is the baseline: “{baseline.title}”. Timings can move by 15% on their
        own.
      </p>
      <p>
        <Link href={routes.signIn}>Ways to sign in</Link>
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
