import { appendFileSync, readFileSync } from "node:fs";

export type MeasuredCommit = {
  commit: string;
  javaScriptDownloadBytes: number;
  linesOfCode: number;
  seconds: {
    build: number;
    formatCheck: number;
    lint: number;
    typeCheck: number;
  };
  title: string;
};

const measuredCommitsFile = "history.jsonl";

export function parseMeasuredCommits(text: string) {
  const lines = text.split("\n").filter(Boolean);
  return lines.map((line) => JSON.parse(line) as MeasuredCommit);
}

export function readMeasuredCommits() {
  return parseMeasuredCommits(readFileSync(measuredCommitsFile, "utf8"));
}

export function appendMeasuredCommit(measuredCommit: MeasuredCommit) {
  appendFileSync(measuredCommitsFile, JSON.stringify(measuredCommit) + "\n");
}
