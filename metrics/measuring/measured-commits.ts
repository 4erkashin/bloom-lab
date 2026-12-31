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

export function parseMeasuredCommits(text: string) {
  const lines = text.split("\n").filter(Boolean);
  return lines.map((line) => JSON.parse(line) as MeasuredCommit);
}
