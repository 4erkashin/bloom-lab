import { MeasuredCommitsTable } from "./measured-commits-table";
import { parseMeasuredCommits } from "./measuring/measured-commits";
import { MetricCard } from "./metric-card";
import { metrics } from "./metrics";
import styles from "./metrics-page.module.css";

const measuredCommitsUrl =
  "https://raw.githubusercontent.com/4erkashin/bloom-lab/metrics-history/history.jsonl";

async function fetchMeasuredCommits() {
  const response = await fetch(measuredCommitsUrl, {
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) {
    throw new Error(`${measuredCommitsUrl} answered ${response.status}`);
  }

  return parseMeasuredCommits(await response.text());
}

export async function MetricsPage() {
  const measuredCommits = await fetchMeasuredCommits();
  const baseline = measuredCommits[0];
  const newest = measuredCommits.at(-1);
  if (!baseline || !newest) {
    throw new Error("There are no measured commits");
  }

  return (
    <main className={styles.page}>
      <h1>Metrics</h1>
      <p>
        How fast and how big the codebase is after each change. The dashed line
        is the baseline: “{baseline.title}”. Times are for an average GitHub
        machine. The same code can still come out 13% faster or slower.
      </p>

      <div className={styles.metrics}>
        {metrics.map((metric) => (
          <MetricCard
            key={metric.name}
            baseline={baseline}
            measuredCommits={measuredCommits}
            metric={metric}
            newest={newest}
          />
        ))}
      </div>

      <MeasuredCommitsTable
        measuredCommits={measuredCommits}
        metrics={metrics}
      />
    </main>
  );
}
