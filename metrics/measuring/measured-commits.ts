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

/** Measuring it failed, so the history has only its name */
export type UnmeasuredCommit = Pick<MeasuredCommit, "commit" | "title">;

export function isMeasured(
  commit: MeasuredCommit | UnmeasuredCommit,
): commit is MeasuredCommit {
  return "seconds" in commit;
}

export function parseHistory(text: string) {
  const lines = text.split("\n").filter(Boolean);
  return lines.map(
    (line) => JSON.parse(line) as MeasuredCommit | UnmeasuredCommit,
  );
}
