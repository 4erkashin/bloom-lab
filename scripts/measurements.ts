import { globSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

import { run } from "./run.ts";

export function countLinesOfCode(folder: string) {
  const code = globSync("**/*.{ts,tsx,css}", {
    cwd: folder,
    exclude: ["node_modules", ".next", "next-env.d.ts"],
  })
    .map((path) => readFileSync(join(folder, path), "utf8"))
    .join("");

  return code.split("\n").length - 1;
}

function measureOnceWithoutCaches(command: string, folder: string) {
  for (const cache of [
    ".next",
    "tsconfig.tsbuildinfo",
    "scripts/tsconfig.tsbuildinfo",
  ]) {
    rmSync(join(folder, cache), { recursive: true, force: true });
  }

  const start = performance.now();
  run(command, folder);
  return performance.now() - start;
}

/**
 * The same build took 4.1 to 6.8 s on eight of GitHub's machines,
 * so only times from the same machine compare:
 * https://github.com/4erkashin/bloom-lab/actions/runs/52656937764
 * Taking turns spreads a slow moment over both folders.
 */
export function compareTime(
  command: string,
  folder: string,
  baselineFolder: string,
) {
  const times: number[] = [];
  const baselineTimes: number[] = [];

  for (let round = 0; round < 3; round++) {
    times.push(measureOnceWithoutCaches(command, folder));
    baselineTimes.push(measureOnceWithoutCaches(command, baselineFolder));
  }

  const relativeToBaseline = Math.min(...times) / Math.min(...baselineTimes);
  return Number(relativeToBaseline.toFixed(3));
}

export function countJavaScriptDownloadBytesAfterBuild(folder: string) {
  const routes = JSON.parse(
    readFileSync(
      join(folder, ".next/diagnostics/route-bundle-stats.json"),
      "utf8",
    ),
  ) as { route: string; firstLoadChunkPaths: string[] }[];
  const homePage = routes.find(({ route }) => route === "/");
  if (!homePage) {
    throw new Error("The build reported no home page");
  }

  return homePage.firstLoadChunkPaths
    .map((path) => gzipSync(readFileSync(join(folder, path))).length)
    .reduce((total, bytes) => total + bytes, 0);
}
