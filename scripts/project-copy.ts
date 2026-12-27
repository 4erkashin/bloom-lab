import { execSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cloneRepository } from "es-git";
import type { Commit } from "es-git";

export async function copyAndInstallProjectAt(commit: Commit) {
  const folder = mkdtempSync(join(tmpdir(), "bloom-lab-"));
  const copy = await cloneRepository(process.cwd(), folder);

  copy.setHeadDetached(commit);
  copy.checkoutHead({ force: true });
  execSync("pnpm install --frozen-lockfile", { cwd: folder, stdio: "inherit" });

  return folder;
}
