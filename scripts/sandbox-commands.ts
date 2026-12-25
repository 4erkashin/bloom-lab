import type { Sandbox } from "@vercel/sandbox";
import { routes } from "../app/routes.ts";

export const devServerPort = 3000;
export const workosPort = 4100;
const clonedFolder = "bloom-lab";

async function runAndWait(sandbox: Sandbox, cmd: string, args: string[]) {
  const result = await sandbox.runCommand({ cmd, args, cwd: clonedFolder });
  const output = await result.output();

  if (result.exitCode !== 0) {
    throw new Error(output);
  }

  return output;
}

async function runInBackground(
  sandbox: Sandbox,
  cmd: string,
  args: string[],
  env: Record<string, string>,
) {
  await sandbox.runCommand({
    cmd,
    args,
    env,
    cwd: clonedFolder,
    detached: true,
  });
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

async function startDevServer(
  sandbox: Sandbox,
  script: "dev" | "dev:app",
  workosSettings: Record<string, string>,
) {
  const app = new URL(sandbox.domain(devServerPort));

  await runInBackground(sandbox, "pnpm", [script], {
    NEXT_PUBLIC_WORKOS_REDIRECT_URI: new URL(routes.callback, app).href,
    WORKOS_API_PORT: "443",
    WORKOS_API_HTTPS: "true",
    ...workosSettings,
  });
}

export async function startDevServerWithEmulator(sandbox: Sandbox) {
  await startDevServer(sandbox, "dev", {
    WORKOS_API_HOSTNAME: new URL(sandbox.domain(workosPort)).hostname,
    WORKOS_EMULATE_REDIRECT_HOSTS: new URL(sandbox.domain(devServerPort))
      .hostname,
  });
}

export async function startDevServerWithWorkosStaging(sandbox: Sandbox) {
  const emptyToHideEmulatorKey = "";
  const publicClientId = "client_01MAN45S0SK1H9FYSFEFF891MX";

  await startDevServer(sandbox, "dev:app", {
    WORKOS_API_HOSTNAME: "api.workos.com",
    WORKOS_API_KEY: emptyToHideEmulatorKey,
    WORKOS_CLIENT_ID: publicClientId,
  });
}

export async function waitForDevServer(sandbox: Sandbox) {
  await runAndWait(sandbox, "curl", [
    "--retry-connrefused",
    "--retry=30",
    "--retry-delay=1",
    `localhost:${devServerPort}`,
  ]);
}
