import { rmSync, writeFileSync } from "node:fs";

import { listCommitsBackTo } from "./commits.ts";
import {
  countJavaScriptDownloadBytesAfterBuild,
  countLinesOfCode,
  measureFastestMilliseconds,
} from "./measurements.ts";
import { copyAndInstallProjectAt } from "./project-copy.ts";

const baselineTitle = "Check the code with Oxlint (#41)";
const newestFirst = listCommitsBackTo(baselineTitle);
const commits = newestFirst.filter(
  (commit, index) => index < 12 || commit.summary() === baselineTitle,
);
const snapshots = [];

for (const commit of commits) {
  const folder = await copyAndInstallProjectAt(commit);

  snapshots.push({
    title: commit.summary(),
    linesOfCode: countLinesOfCode(folder),
    typeCheckMilliseconds: measureFastestMilliseconds("pnpm typecheck", folder),
    lintMilliseconds: measureFastestMilliseconds("pnpm oxlint", folder),
    formatCheckMilliseconds: measureFastestMilliseconds(
      "pnpm prettier --check .",
      folder,
    ),
    buildMilliseconds: measureFastestMilliseconds("pnpm build", folder),
    javaScriptDownloadBytes: countJavaScriptDownloadBytesAfterBuild(folder),
  });

  rmSync(folder, { recursive: true });
}

const measured = {
  baseline: snapshots.at(-1),
  latest: snapshots[0],
  snapshots,
};
writeFileSync("snapshots.json", JSON.stringify(measured, null, 2) + "\n");
console.table(snapshots);
