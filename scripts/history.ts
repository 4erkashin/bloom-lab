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

const file = "history.jsonl";

export function parseHistory(text: string) {
  const lines = text.split("\n").filter(Boolean);
  return lines.map((line) => JSON.parse(line) as MeasuredCommit);
}

export function readHistory() {
  return parseHistory(readFileSync(file, "utf8"));
}

export function appendToHistory(measuredCommit: MeasuredCommit) {
  appendFileSync(file, JSON.stringify(measuredCommit) + "\n");
}
