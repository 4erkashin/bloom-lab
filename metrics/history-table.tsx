import * as stylex from "@stylexjs/stylex";

import { colors } from "@/shared/colors.stylex";

import { isMeasured } from "./measuring/measured-commits";
import type {
  MeasuredCommit,
  UnmeasuredCommit,
} from "./measuring/measured-commits";
import type { Metric } from "./metrics";

const styles = stylex.create({
  table: {
    width: "100%",
    tableLayout: "fixed",
    borderCollapse: "collapse",
    textAlign: "left",
    fontSize: "0.8125rem",
    fontVariantNumeric: "tabular-nums",
  },
  metricName: {
    padding: 0,
    color: colors.quietText,
    fontWeight: "normal",
  },
  change: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  title: {
    padding: "0.75rem 0 0",
  },
  value: {
    padding: "0.25rem 0 0.75rem",
  },
  unmeasured: {
    color: colors.quietText,
  },
});

export function HistoryTable({
  history,
  metrics,
}: {
  history: (MeasuredCommit | UnmeasuredCommit)[];
  metrics: Metric[];
}) {
  return (
    <section>
      <h2>Changes, newest first</h2>
      <table {...stylex.props(styles.table)}>
        <thead>
          <tr>
            {metrics.map((metric) => (
              <th
                key={metric.name}
                scope="col"
                {...stylex.props(styles.metricName)}
              >
                {metric.name}
              </th>
            ))}
          </tr>
        </thead>
        {[...history].reverse().map((commit) => (
          <tbody key={commit.commit} {...stylex.props(styles.change)}>
            <tr>
              <th
                colSpan={metrics.length}
                scope="rowgroup"
                {...stylex.props(styles.title)}
              >
                {commit.title}
              </th>
            </tr>
            <tr>
              {isMeasured(commit) ? (
                metrics.map((metric) => (
                  <td key={metric.name} {...stylex.props(styles.value)}>
                    {metric.format(metric.getValue(commit))}
                  </td>
                ))
              ) : (
                <td
                  colSpan={metrics.length}
                  {...stylex.props(styles.value, styles.unmeasured)}
                >
                  Couldn’t be measured
                </td>
              )}
            </tr>
          </tbody>
        ))}
      </table>
    </section>
  );
}
