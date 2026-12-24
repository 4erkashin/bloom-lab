import type { Sandbox } from "@vercel/sandbox";

export const devServerPort = 3000;
const clonedFolder = "bloom-lab";

async function run(sandbox: Sandbox, cmd: string, args: string[]) {
  const result = await sandbox.runCommand({ cmd, args, cwd: clonedFolder });

  if (result.exitCode !== 0) {
    throw new Error(await result.output("both"));
  }

  return result.stdout();
}

export async function checkOutPullRequest(
  sandbox: Sandbox,
  pullRequest: string,
) {
  await run(sandbox, "git", ["fetch", "origin", `pull/${pullRequest}/head`]);
  await run(sandbox, "git", ["checkout", "FETCH_HEAD"]);

  const commit = await run(sandbox, "git", ["log", "--oneline", "-1"]);
  console.log(`Running ${commit}`);
}

export async function installDependencies(sandbox: Sandbox) {
  await run(sandbox, "pnpm", ["install", "--frozen-lockfile"]);
}

export async function startDevServer(sandbox: Sandbox) {
  await sandbox.runCommand({
    cmd: "pnpm",
    args: ["dev"],
    cwd: clonedFolder,
    detached: true,
  });
}

export async function waitForDevServer(sandbox: Sandbox) {
  await run(sandbox, "curl", [
    "--retry-connrefused",
    "--retry=30",
    "--retry-delay=1",
    `localhost:${devServerPort}`,
  ]);
}
