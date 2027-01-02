import { appendFileSync, readFileSync } from "node:fs";

import { isMeasured, parseHistory } from "./measured-commits.ts";
import type { MeasuredCommit } from "./measured-commits.ts";

const measuredCommitsFile = "history.jsonl";

export function readMeasuredCommits() {
  return parseHistory(readFileSync(measuredCommitsFile, "utf8")).filter(
    isMeasured,
  );
}

export function appendMeasuredCommit(measuredCommit: MeasuredCommit) {
  appendFileSync(measuredCommitsFile, JSON.stringify(measuredCommit) + "\n");
}
