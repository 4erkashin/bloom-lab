import { formatCount, formatKilobytes, formatSeconds } from "./format";
import type { MeasuredCommit } from "./measuring/measured-commits";

export type Metric = {
  name: string;
  description: string;
  format: (value: number) => string;
  getValue: (measuredCommit: MeasuredCommit) => number;
};

export const metrics: Metric[] = [
  {
    name: "Type check",
    description: "Are the types right?",
    getValue: (measuredCommit) => measuredCommit.seconds.typeCheck,
    format: formatSeconds,
  },
  {
    name: "Lint",
    description: "Any likely mistakes?",
    getValue: (measuredCommit) => measuredCommit.seconds.lint,
    format: formatSeconds,
  },
  {
    name: "Format",
    description: "Is the code tidy?",
    getValue: (measuredCommit) => measuredCommit.seconds.formatCheck,
    format: formatSeconds,
  },
  {
    name: "Build",
    description: "Can it ship?",
    getValue: (measuredCommit) => measuredCommit.seconds.build,
    format: formatSeconds,
  },
  {
    name: "Browser JS",
    description: "Download for the home page",
    getValue: (measuredCommit) => measuredCommit.javaScriptDownloadBytes,
    format: formatKilobytes,
  },
  {
    name: "Code",
    description: "Lines of TypeScript and CSS",
    getValue: (measuredCommit) => measuredCommit.linesOfCode,
    format: formatCount,
  },
];
