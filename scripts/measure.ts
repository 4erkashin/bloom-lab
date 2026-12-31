import { rmSync } from "node:fs";
import type { Commit } from "es-git";

import { getCommit, listCommitsAfter } from "./commits.ts";
import { appendToHistory, readHistory } from "./history.ts";
import type { MeasuredCommit } from "./history.ts";
import {
  countJavaScriptDownloadBytesAfterBuild,
  countLinesOfCode,
  measureSeconds,
} from "./measurements.ts";
import { copyProjectAt, installPackages } from "./project-copy.ts";

const history = readHistory();
const baseline = history[0];
const newest = history.at(-1);
if (!baseline || !newest) {
  throw new Error("The history needs a baseline on its first line");
}

const { seconds: baselineSeconds } = baseline;
const baselineFolder = await copyProjectAt(getCommit(baseline.commit));
installPackages(baselineFolder);

async function measure(commit: Commit): Promise<MeasuredCommit> {
  const folder = await copyProjectAt(commit);
  const time = (command: string, secondsOfBaseline: number) =>
    measureSeconds(command, folder, baselineFolder, secondsOfBaseline);

  try {
    installPackages(folder);

    const seconds = {
      typeCheck: time("pnpm typecheck", baselineSeconds.typeCheck),
      lint: time("pnpm oxlint", baselineSeconds.lint),
      formatCheck: time("pnpm format --check", baselineSeconds.formatCheck),
      build: time("pnpm build", baselineSeconds.build),
    };

    return {
      commit: commit.id(),
      title: commit.summary() ?? "",
      linesOfCode: countLinesOfCode(folder),
      javaScriptDownloadBytes: countJavaScriptDownloadBytesAfterBuild(folder),
      seconds,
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
