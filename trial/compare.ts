import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

import { getCommit } from "../metrics/measuring/commits.ts";
import { measureSeconds } from "../metrics/measuring/measurements.ts";
import { copyProjectAt, installPackages } from "../metrics/measuring/project-copy.ts";

const [baselineId, newestId, machine] = process.argv.slice(2) as [string, string, string];
const baseline = await copyProjectAt(getCommit(baselineId));
const newest = await copyProjectAt(getCommit(newestId));
installPackages(baseline);
installPackages(newest);

const commands = { typeCheck: "typecheck", lint: "oxlint", formatCheck: "format --check", build: "build" };

function ours() {
  return Object.fromEntries(
    Object.entries(commands).map(([name, command]) => [
      name,
      measureSeconds(`pnpm ${command}`, newest, baseline, 1),
    ]),
  );
}

function hyperfine() {
  return Object.fromEntries(
    Object.entries(commands).map(([name, command]) => {
      const file = `${name}.json`;
      execSync(
        `hyperfine --runs 3 --parameter-list folder ${baseline},${newest} --prepare 'cd {folder} && rm -rf .next && find . -name "*.tsbuildinfo" -not -path "./node_modules/*" -delete' --export-json ${file} 'pnpm --dir {folder} ${command}'`,
        { stdio: "inherit" },
      );
      const { results } = JSON.parse(readFileSync(file, "utf8"));
      const times = results.map((result: any) =>
        result.measurements.map((one: any) => one.time_wall_clock.value),
      );
      const mean = (list: number[]) => list.reduce((a, b) => a + b) / list.length;
      return [name, { min: Math.min(...times[1]) / Math.min(...times[0]), mean: mean(times[1]) / mean(times[0]), times }];
    }),
  );
}

// Half of the machines start with the other method
const results = Number(machine) % 2 ? { ours: ours(), hyperfine: hyperfine() } : { hyperfine: hyperfine(), ours: ours() };
writeFileSync(`compare-${machine}.json`, JSON.stringify(results));
