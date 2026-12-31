import type { Entry } from "@/scripts/history";

import styles from "./history-table.module.css";
import type { Metric } from "./metrics";

export function HistoryTable({
  history,
  metrics,
}: {
  history: Entry[];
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
        {[...history].reverse().map((entry) => (
          <tbody key={entry.commit}>
            <tr>
              <th colSpan={metrics.length} scope="rowgroup">
                {entry.title}
              </th>
            </tr>
            <tr>
              {metrics.map((metric) => (
                <td key={metric.name}>
                  {metric.format(metric.getValue(entry))}
                </td>
              ))}
            </tr>
          </tbody>
        ))}
      </table>
    </section>
  );
}
