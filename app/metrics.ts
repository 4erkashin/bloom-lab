import type { Entry } from "@/scripts/history";

import { formatCount, formatKilobytes, formatRatio } from "./format";

export type Metric = {
  name: string;
  description: string;
  getValue: (entry: Entry) => number;
  format: (value: number) => string;
};

export const metrics: Metric[] = [
  {
    name: "Type check",
    description: "Are the types right?",
    getValue: (entry) => entry.relativeToBaseline.typeCheck,
    format: formatRatio,
  },
  {
    name: "Lint",
    description: "Any likely mistakes?",
    getValue: (entry) => entry.relativeToBaseline.lint,
    format: formatRatio,
  },
  {
    name: "Format",
    description: "Is the code tidy?",
    getValue: (entry) => entry.relativeToBaseline.formatCheck,
    format: formatRatio,
  },
  {
    name: "Build",
    description: "Can it ship?",
    getValue: (entry) => entry.relativeToBaseline.build,
    format: formatRatio,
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
