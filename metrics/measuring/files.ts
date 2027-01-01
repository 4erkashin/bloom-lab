import { readFileSync, writeFileSync } from "node:fs";

import { isMeasured, parseHistory } from "./measured-commits.ts";
import type { MeasuredCommit } from "./measured-commits.ts";

export function readBaseline() {
  const [baseline] = parseHistory(readFileSync("history.jsonl", "utf8"));
  if (!baseline || !isMeasured(baseline)) {
    throw new Error("The history needs a baseline on the first line");
  }
  return baseline;
}

export function writeMeasuredCommit(measuredCommit: MeasuredCommit) {
  writeFileSync("measured-commit.json", JSON.stringify(measuredCommit));
}
