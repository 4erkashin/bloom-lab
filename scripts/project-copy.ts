import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cloneRepository } from "es-git";
import type { Commit } from "es-git";

import { run } from "./run.ts";

export async function copyAndInstallProjectAt(commit: Commit) {
  const folder = mkdtempSync(join(tmpdir(), "bloom-lab-"));
  const copy = await cloneRepository(process.cwd(), folder);

  copy.setHeadDetached(commit);
  copy.checkoutHead({ force: true });
  run("pnpm install --frozen-lockfile", folder);

  return folder;
}
