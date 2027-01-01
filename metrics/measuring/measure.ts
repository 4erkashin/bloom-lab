import { rmSync } from "node:fs";

import {
  getCheckedOutCommit,
  getCommit,
  isCheckedOutCommitAfter,
} from "./commits.ts";
import {
  appendMeasuredCommit,
  readMeasuredCommits,
} from "./measured-commits-file.ts";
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

// A merged stack is one change, so only its last commit is measured
const commit = getCheckedOutCommit();
if (!isCheckedOutCommitAfter(newest.commit)) {
  throw new Error(
    `${commit.summary()} isn't newer than the newest measured commit: ${newest.title}`,
  );
}

const { seconds: baselineSeconds } = baseline;
const baselineFolder = await copyProjectAt(getCommit(baseline.commit));
const folder = await copyProjectAt(commit);
const measureCommand = (command: string, secondsOfBaseline: number) =>
  measureSeconds(command, folder, baselineFolder, secondsOfBaseline);

try {
  installPackages(baselineFolder);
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

  appendMeasuredCommit({
    commit: commit.id(),
    title: commit.summary() ?? "",
    linesOfCode: countLinesOfCode(folder),
    javaScriptDownloadBytes: countJavaScriptDownloadBytesAfterBuild(folder),
    seconds,
  });
} finally {
  rmSync(folder, { recursive: true });
  rmSync(baselineFolder, { recursive: true });
}
