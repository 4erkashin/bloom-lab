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
  // Older commits keep the type check's cache in other folders
  const typeCheckCaches = globSync("**/*.tsbuildinfo", {
    cwd: folder,
    exclude: ["node_modules", ".next"],
  });
  for (const cache of [".next", ...typeCheckCaches]) {
    rmSync(join(folder, cache), { recursive: true, force: true });
  }

  const start = performance.now();
  run(command, folder);
  return performance.now() - start;
}

/**
 * The same build took 3.2 to 4.8 s on 16 of GitHub's machines:
 * https://github.com/4erkashin/bloom-lab/actions/runs/52885170340
 * The baseline has their average. It runs here too, which shows how fast this machine is.
 * Taking turns spreads a slow moment over both folders.
 */
export function measureSeconds(
  command: string,
  folder: string,
  baselineFolder: string,
  baselineSeconds: number,
) {
  const times: number[] = [];
  const baselineTimes: number[] = [];

  for (let round = 0; round < 3; round++) {
    times.push(measureOnceWithoutCaches(command, folder));
    baselineTimes.push(measureOnceWithoutCaches(command, baselineFolder));
  }

  const relativeToBaseline = Math.min(...times) / Math.min(...baselineTimes);
  return Number((relativeToBaseline * baselineSeconds).toFixed(3));
}

export function countJavaScriptDownloadBytesAfterBuild(folder: string) {
  const routes = JSON.parse(
    readFileSync(
      join(folder, ".next/diagnostics/route-bundle-stats.json"),
      "utf8",
    ),
  ) as { firstLoadChunkPaths: string[]; route: string }[];
  const homePage = routes.find(({ route }) => route === "/");
  if (!homePage) {
    throw new Error("The build reported no home page");
  }

  return homePage.firstLoadChunkPaths
    .map((path) => gzipSync(readFileSync(join(folder, path))).length)
    .reduce((total, bytes) => total + bytes, 0);
}
