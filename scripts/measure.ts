import { rmSync, writeFileSync } from "node:fs";

import { listCommitsNewestFirst } from "./commits.ts";
import {
  countJavaScriptDownloadBytesAfterBuild,
  countLinesOfCode,
  measureFastestMilliseconds,
} from "./measurements.ts";
import { copyAndInstallProjectAt } from "./project-copy.ts";

const baselineTitle = "Show the codebase's speed and size on the home page";

const commits = listCommitsNewestFirst().filter(
  (commit, index) => index < 12 || commit.summary()?.startsWith(baselineTitle),
);
const snapshots = [];

for (const commit of commits) {
  const folder = await copyAndInstallProjectAt(commit);

  snapshots.push({
    title: commit.summary(),
    linesOfCode: countLinesOfCode(folder),
    typeCheckMilliseconds: measureFastestMilliseconds("pnpm typecheck", folder),
    buildMilliseconds: measureFastestMilliseconds("pnpm build", folder),
    javaScriptDownloadBytes: countJavaScriptDownloadBytesAfterBuild(folder),
  });

  rmSync(folder, { recursive: true });
}

const measured = {
  baseline: snapshots.find(({ title }) => title?.startsWith(baselineTitle)),
  latest: snapshots[0],
  snapshots,
};
writeFileSync("snapshots.json", JSON.stringify(measured, null, 2) + "\n");
console.table(snapshots);
