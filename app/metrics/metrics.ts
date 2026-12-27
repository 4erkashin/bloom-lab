import type measured from "@/snapshots.json";

import { formatKilobytes, formatLines, formatSeconds } from "./format";

export type Snapshot = (typeof measured.snapshots)[number];

export type Metric = {
  name: string;
  description: string;
  getValue: (snapshot: Snapshot) => number;
  format: (value: number) => string;
};

export const metrics: Metric[] = [
  {
    name: "Type check",
    description: "Are the types right?",
    getValue: (snapshot) => snapshot.typeCheckMilliseconds,
    format: formatSeconds,
  },
  {
    name: "Build",
    description: "Can it ship?",
    getValue: (snapshot) => snapshot.buildMilliseconds,
    format: formatSeconds,
  },
  {
    name: "Browser JS",
    description: "Download for the home page",
    getValue: (snapshot) => snapshot.javaScriptDownloadBytes,
    format: formatKilobytes,
  },
  {
    name: "Code",
    description: "TypeScript and CSS",
    getValue: (snapshot) => snapshot.linesOfCode,
    format: formatLines,
  },
];
