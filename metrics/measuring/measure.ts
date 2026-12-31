import { rmSync } from "node:fs";
import type { Commit } from "es-git";

import { getCommit, listCommitsAfter } from "./commits.ts";
import {
  appendMeasuredCommit,
  readMeasuredCommits,
} from "./measured-commits-file.ts";
import type { MeasuredCommit } from "./measured-commits.ts";
import {
  countJavaScriptDownloadBytesAfterBuild,
  countLinesOfCode,
  measureSeconds,
} from "./measurements.ts";
import { copyProjectAt, installPackages } from "./project-copy.ts";

const measuredCommits = readMeasuredCommits();
const baseline = measuredCommits[0];
const newest = measuredCommits.at(-1);
if (!baseline || !newest) {
  throw new Error("The measured commits need a baseline on the first line");
}

const { seconds: baselineSeconds } = baseline;
const baselineFolder = await copyProjectAt(getCommit(baseline.commit));
installPackages(baselineFolder);

async function measure(commit: Commit): Promise<MeasuredCommit> {
  const folder = await copyProjectAt(commit);
  const measureCommand = (command: string, secondsOfBaseline: number) =>
    measureSeconds(command, folder, baselineFolder, secondsOfBaseline);

  try {
    installPackages(folder);

    const seconds = {
      typeCheck: measureCommand("pnpm typecheck", baselineSeconds.typeCheck),
      lint: measureCommand("pnpm oxlint", baselineSeconds.lint),
      formatCheck: measureCommand(
        "pnpm format --check",
        baselineSeconds.formatCheck,
      ),
      build: measureCommand("pnpm build", baselineSeconds.build),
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
    appendMeasuredCommit(await measure(commit));
  } catch (error) {
    console.log(`::error::Skipped ${commit.summary()}: ${String(error)}`);
    process.exitCode = 1;
  }
}

rmSync(baselineFolder, { recursive: true });
