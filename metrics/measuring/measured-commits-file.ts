import { appendFileSync, readFileSync } from "node:fs";

import { parseMeasuredCommits } from "./measured-commits.ts";
import type { MeasuredCommit } from "./measured-commits.ts";

const measuredCommitsFile = "history.jsonl";

export function readMeasuredCommits() {
  return parseMeasuredCommits(readFileSync(measuredCommitsFile, "utf8"));
}

export function appendMeasuredCommit(measuredCommit: MeasuredCommit) {
  appendFileSync(measuredCommitsFile, JSON.stringify(measuredCommit) + "\n");
}
