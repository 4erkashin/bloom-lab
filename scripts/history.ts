import { appendFileSync, readFileSync } from "node:fs";

export type Entry = {
  commit: string;
  title: string;
  linesOfCode: number;
  javaScriptDownloadBytes: number;
  relativeToBaseline: {
    typeCheck: number;
    lint: number;
    formatCheck: number;
    build: number;
  };
};

const file = "history.jsonl";

export function parseHistory(text: string) {
  const lines = text.split("\n").filter(Boolean);
  return lines.map((line) => JSON.parse(line) as Entry);
}

export function readHistory() {
  return parseHistory(readFileSync(file, "utf8"));
}

export function appendToHistory(entry: Entry) {
  appendFileSync(file, JSON.stringify(entry) + "\n");
}
