import type { Snapshot, Metric } from "./metrics";
import styles from "./snapshot-table.module.css";

export function SnapshotTable({
  metrics,
  snapshots,
}: {
  metrics: Metric[];
  snapshots: Snapshot[];
}) {
  return (
    <section>
      <h2>Changes, newest first</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            {metrics.map((metric) => (
              <th key={metric.name} scope="col">
                {metric.name}
              </th>
            ))}
          </tr>
        </thead>
        {snapshots.map((snapshot) => (
          <tbody key={snapshot.title}>
            <tr>
              <th colSpan={metrics.length} scope="rowgroup">
                {snapshot.title}
              </th>
            </tr>
            <tr>
              {metrics.map((metric) => (
                <td key={metric.name}>
                  {metric.format(metric.getValue(snapshot))}
                </td>
              ))}
            </tr>
          </tbody>
        ))}
      </table>
    </section>
  );
}
