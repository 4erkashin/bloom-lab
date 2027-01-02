import { readFileSync } from "node:fs";

import { isMeasured, parseHistory } from "./measured-commits.ts";

export function readBaseline() {
  const [baseline] = parseHistory(readFileSync("history.jsonl", "utf8"));
  if (!baseline || !isMeasured(baseline)) {
    throw new Error("The history needs a baseline on the first line");
  }
  return baseline;
}
