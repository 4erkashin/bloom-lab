import * as stylex from "@stylexjs/stylex";

import { colors } from "@/shared/colors.stylex";

import type { MeasuredCommit } from "./measuring/measured-commits";
import type { Metric } from "./metrics";

const styles = stylex.create({
  card: {
    display: "grid",
    gridTemplateColumns: "3fr 2fr",
    gap: "1rem",
    padding: "1rem",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: "0.75rem",
    backgroundColor: colors.surface,
  },
  name: {
    margin: 0,
    fontSize: "1rem",
  },
  note: {
    margin: 0,
    color: colors.quietText,
    fontSize: "0.875rem",
  },
  value: {
    display: "block",
    marginTop: "0.5rem",
    fontSize: "1.75rem",
    lineHeight: 1.2,
  },
  chart: {
    position: "relative",
    display: "flex",
    alignItems: "flex-end",
    gap: 2,
  },
  baseline: (bottom: string) => ({
    position: "absolute",
    bottom,
    width: "100%",
    borderTopWidth: 1.5,
    borderTopStyle: "dashed",
    borderTopColor: colors.quietText,
  }),
  bar: (height: string) => ({
    flex: 1,
    height,
    maxWidth: "1.5rem",
    borderRadius: "4px 4px 0 0",
    backgroundColor: colors.quietMark,
  }),
  newestBar: {
    backgroundColor: colors.accent,
  },
});

export function MetricCard({
  baseline,
  measuredCommits,
  metric,
  newest,
}: {
  baseline: MeasuredCommit;
  measuredCommits: MeasuredCommit[];
  metric: Metric;
  newest: MeasuredCommit;
}) {
  const barsThatFit = 20;
  const shown = measuredCommits.slice(-barsThatFit);
  const highest = Math.max(...[baseline, ...shown].map(metric.getValue));
  const getHeight = (value: number) => `${(value / highest) * 100}%`;

  return (
    <section {...stylex.props(styles.card)}>
      <div>
        <h2 {...stylex.props(styles.name)}>{metric.name}</h2>
        <p {...stylex.props(styles.note)}>{metric.description}</p>
        <strong {...stylex.props(styles.value)}>
          {metric.format(metric.getValue(newest))}
        </strong>
        <p {...stylex.props(styles.note)}>
          Baseline {metric.format(metric.getValue(baseline))}
        </p>
      </div>

      <div aria-hidden {...stylex.props(styles.chart)}>
        <div
          {...stylex.props(
            styles.baseline(getHeight(metric.getValue(baseline))),
          )}
        />
        {shown.map((measuredCommit) => (
          <div
            key={measuredCommit.commit}
            title={`${measuredCommit.title}: ${metric.format(metric.getValue(measuredCommit))}`}
            {...stylex.props(
              styles.bar(getHeight(metric.getValue(measuredCommit))),
              measuredCommit.commit === newest.commit && styles.newestBar,
            )}
          />
        ))}
      </div>
    </section>
  );
}
