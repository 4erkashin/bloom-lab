import type { Entry } from "@/scripts/history";

import { formatCount, formatKilobytes, formatSeconds } from "./format";

export type Metric = {
  name: string;
  description: string;
  format: (value: number) => string;
  getValue: (entry: Entry) => number;
};

export const metrics: Metric[] = [
  {
    name: "Type check",
    description: "Are the types right?",
    getValue: (entry) => entry.seconds.typeCheck,
    format: formatSeconds,
  },
  {
    name: "Lint",
    description: "Any likely mistakes?",
    getValue: (entry) => entry.seconds.lint,
    format: formatSeconds,
  },
  {
    name: "Format",
    description: "Is the code tidy?",
    getValue: (entry) => entry.seconds.formatCheck,
    format: formatSeconds,
  },
  {
    name: "Build",
    description: "Can it ship?",
    getValue: (entry) => entry.seconds.build,
    format: formatSeconds,
  },
  {
    name: "Browser JS",
    description: "Download for the home page",
    getValue: (entry) => entry.javaScriptDownloadBytes,
    format: formatKilobytes,
  },
  {
    name: "Code",
    description: "Lines of TypeScript and CSS",
    getValue: (entry) => entry.linesOfCode,
    format: formatCount,
  },
];
