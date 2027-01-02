import { rmSync } from "node:fs";

import { getCheckedOutCommit, getCommit } from "./commits.ts";
import { readBaseline } from "./history-file.ts";
import { writeMeasuredCommit } from "./measured-commit-file.ts";
import {
  countJavaScriptDownloadBytesAfterBuild,
  countLinesOfCode,
  measureSeconds,
} from "./measurements.ts";
import { copyProjectAt, installPackages } from "./project-copy.ts";

const baseline = readBaseline();
// A merged stack is one change, so only its last commit is measured
const commit = getCheckedOutCommit();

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

  writeMeasuredCommit({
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
