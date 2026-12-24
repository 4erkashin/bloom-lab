import { Sandbox } from "@vercel/sandbox";
import { fetchThroughProxy } from "./proxy.ts";

const devServerPort = 3000;
const clonedFolder = "bloom-lab";

export async function startCloudSandbox(pullRequest: string) {
  const sandbox = await Sandbox.getOrCreate({
    name: `pr-${pullRequest}`,
    fetch: fetchThroughProxy,
    source: {
      type: "git",
      url: "https://github.com/4erkashin/bloom-lab.git",
    },
    ports: [devServerPort],
    timeout: convertMinutesToMilliseconds(45),
    /** Every stop saves a copy of about 1 GB, kept for 30 days by default. */
    keepLastSnapshots: { count: 1 },
  });

  await checkOutPullRequest(sandbox, pullRequest);
  await run(sandbox, "pnpm", ["install", "--frozen-lockfile"]);
  await startDevServer(sandbox);
  await waitForDevServer(sandbox);

  return sandbox.domain(devServerPort);
}

export async function deleteCloudSandbox(pullRequest: string) {
  const sandbox = await Sandbox.get({
    name: `pr-${pullRequest}`,
    fetch: fetchThroughProxy,
  });

  await sandbox.delete({ deleteOrphanSnapshots: true });
}

async function checkOutPullRequest(sandbox: Sandbox, pullRequest: string) {
  await run(sandbox, "git", ["fetch", "origin", `pull/${pullRequest}/head`]);
  await run(sandbox, "git", ["checkout", "FETCH_HEAD"]);

  const commit = await run(sandbox, "git", ["log", "--oneline", "-1"]);
  console.log(`Running ${commit}`);
}

async function startDevServer(sandbox: Sandbox) {
  await sandbox.runCommand({
    cmd: "pnpm",
    args: ["dev"],
    cwd: clonedFolder,
    detached: true,
  });
}

async function waitForDevServer(sandbox: Sandbox) {
  await run(sandbox, "curl", [
    "--retry-connrefused",
    "--retry=30",
    "--retry-delay=1",
    `localhost:${devServerPort}`,
  ]);
}

async function run(sandbox: Sandbox, cmd: string, args: string[]) {
  const result = await sandbox.runCommand({ cmd, args, cwd: clonedFolder });

  if (result.exitCode !== 0) {
    throw new Error(await result.output("both"));
  }

  return result.stdout();
}

function convertMinutesToMilliseconds(minutes: number) {
  return minutes * 60 * 1000;
}
