import type { Sandbox } from "@vercel/sandbox";

export const devServerPort = 3000;
const clonedFolder = "bloom-lab";

async function runAndWait(sandbox: Sandbox, cmd: string, args: string[]) {
  const result = await sandbox.runCommand({ cmd, args, cwd: clonedFolder });
  const output = await result.output();

  if (result.exitCode !== 0) {
    throw new Error(output);
  }

  return output;
}

async function runInBackground(sandbox: Sandbox, cmd: string, args: string[]) {
  await sandbox.runCommand({ cmd, args, cwd: clonedFolder, detached: true });
}

export async function checkOutPullRequest(
  sandbox: Sandbox,
  pullRequest: string,
) {
  await runAndWait(sandbox, "git", [
    "fetch",
    "origin",
    `pull/${pullRequest}/head`,
  ]);

  const gitMessage = await runAndWait(sandbox, "git", [
    "switch",
    "--detach",
    "FETCH_HEAD",
  ]);
  console.log(gitMessage);
}

export async function installDependencies(sandbox: Sandbox) {
  await runAndWait(sandbox, "pnpm", ["install", "--frozen-lockfile"]);
}

export async function startDevServer(sandbox: Sandbox) {
  await runInBackground(sandbox, "pnpm", ["dev"]);
}

export async function waitForDevServer(sandbox: Sandbox) {
  await runAndWait(sandbox, "curl", [
    "--retry-connrefused",
    "--retry=30",
    "--retry-delay=1",
    `localhost:${devServerPort}`,
  ]);
}
