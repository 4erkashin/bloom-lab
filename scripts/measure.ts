import { rmSync } from "node:fs";
import type { Commit } from "es-git";

import { getCommit, listCommitsAfter } from "./commits.ts";
import { appendToHistory, readHistory } from "./history.ts";
import type { Entry } from "./history.ts";
import {
  compareTime,
  countJavaScriptDownloadBytesAfterBuild,
  countLinesOfCode,
} from "./measurements.ts";
import { copyAndInstallProjectAt } from "./project-copy.ts";

const history = readHistory();
const baseline = history[0];
const newest = history.at(-1);
if (!baseline || !newest) {
  throw new Error("The history needs a baseline on its first line");
}

const baselineFolder = await copyAndInstallProjectAt(
  getCommit(baseline.commit),
);

async function measure(commit: Commit): Promise<Entry> {
  const folder = await copyAndInstallProjectAt(commit);
  const compare = (command: string) =>
    compareTime(command, folder, baselineFolder);

  try {
    const relativeToBaseline = {
      typeCheck: compare("pnpm typecheck"),
      lint: compare("pnpm oxlint"),
      formatCheck: compare("pnpm format --check"),
      build: compare("pnpm build"),
    };

    return {
      commit: commit.id(),
      title: commit.summary() ?? "",
      linesOfCode: countLinesOfCode(folder),
      javaScriptDownloadBytes: countJavaScriptDownloadBytesAfterBuild(folder),
      relativeToBaseline,
    };
  } finally {
    rmSync(folder, { recursive: true });
  }
}

for (const commit of listCommitsAfter(newest.commit)) {
  try {
    appendToHistory(await measure(commit));
  } catch (error) {
    console.log(`::error::Skipped ${commit.summary()}: ${String(error)}`);
    process.exitCode = 1;
  }
}

rmSync(baselineFolder, { recursive: true });
