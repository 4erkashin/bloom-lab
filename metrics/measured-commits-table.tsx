import * as stylex from "@stylexjs/stylex";

import { colors } from "@/shared/colors.stylex";

import type { MeasuredCommit } from "./measuring/measured-commits";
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
  measuredCommit: {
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
});

export function MeasuredCommitsTable({
  measuredCommits,
  metrics,
}: {
  measuredCommits: MeasuredCommit[];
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
        {[...measuredCommits].reverse().map((measuredCommit) => (
          <tbody
            key={measuredCommit.commit}
            {...stylex.props(styles.measuredCommit)}
          >
            <tr>
              <th
                colSpan={metrics.length}
                scope="rowgroup"
                {...stylex.props(styles.title)}
              >
                {measuredCommit.title}
              </th>
            </tr>
            <tr>
              {metrics.map((metric) => (
                <td key={metric.name} {...stylex.props(styles.value)}>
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
