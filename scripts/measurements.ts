import { execSync } from "node:child_process";
import { globSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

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
  execSync(command, { cwd: folder, stdio: "inherit" });
  return performance.now() - start;
}

export function measureFastestMilliseconds(command: string, folder: string) {
  const fastest = Math.min(
    measureOnceWithoutCaches(command, folder),
    measureOnceWithoutCaches(command, folder),
    measureOnceWithoutCaches(command, folder),
  );

  return Math.round(fastest);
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
