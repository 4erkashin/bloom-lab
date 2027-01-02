import { writeFileSync } from "node:fs";

import type { MeasuredCommit } from "./measured-commits.ts";

export function writeMeasuredCommit(measuredCommit: MeasuredCommit) {
  writeFileSync("measured-commit.json", JSON.stringify(measuredCommit));
}
