import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cloneRepository } from "es-git";
import type { Commit } from "es-git";

import { run } from "./run.ts";

export async function copyProjectAt(commit: Commit) {
  const folder = mkdtempSync(join(tmpdir(), "bloom-lab-"));
  const copy = await cloneRepository(process.cwd(), folder);

  copy.setHeadDetached(commit);
  copy.checkoutHead({ force: true });

  return folder;
}

export function installPackages(folder: string) {
  run("pnpm install --frozen-lockfile", folder);
}
