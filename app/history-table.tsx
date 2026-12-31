import type { MeasuredCommit } from "@/scripts/history";

import styles from "./history-table.module.css";
import type { Metric } from "./metrics";

export function HistoryTable({
  history,
  metrics,
}: {
  history: MeasuredCommit[];
  metrics: Metric[];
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
        {[...history].reverse().map((measuredCommit) => (
          <tbody key={measuredCommit.commit}>
            <tr>
              <th colSpan={metrics.length} scope="rowgroup">
                {measuredCommit.title}
              </th>
            </tr>
            <tr>
              {metrics.map((metric) => (
                <td key={metric.name}>
                  {metric.format(metric.getValue(measuredCommit))}
                </td>
              ))}
            </tr>
          </tbody>
        ))}
      </table>
    </section>
  );
}
