import { parseHistory } from "@/scripts/history";

import { HistoryTable } from "./history-table";
import { MetricCard } from "./metric-card";
import { metrics } from "./metrics";
import styles from "./page.module.css";

const address =
  "https://raw.githubusercontent.com/4erkashin/bloom-lab/metrics-history/history.jsonl";

async function fetchHistory() {
  const response = await fetch(address, {
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) {
    throw new Error(`${address} answered ${response.status}`);
  }

  return parseHistory(await response.text());
}

export default async function Metrics() {
  const history = await fetchHistory();
  const baseline = history[0];
  const latest = history.at(-1);
  if (!baseline || !latest) {
    throw new Error("The history is empty");
  }

  return (
    <main className={styles.page}>
      <h1>Metrics</h1>
      <p>
        How fast and how big the codebase is after each change. The dashed line
        is the baseline: “{baseline.title}”. Times are relative to it, so 1.25×
        takes a quarter longer. On their own, builds can move by 10% and the
        quick checks by 30%.
      </p>

      <div className={styles.metrics}>
        {metrics.map((metric) => (
          <MetricCard
            key={metric.name}
            metric={metric}
            history={history}
            baseline={baseline}
            latest={latest}
          />
        ))}
      </div>

      <HistoryTable metrics={metrics} history={history} />
    </main>
  );
}
