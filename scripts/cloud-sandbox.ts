import { readFileSync } from "node:fs";
import { Sandbox } from "@vercel/sandbox";
import { fetchThroughProxy } from "./proxy.ts";

export async function startCloudSandbox(name: string, files: string[]) {
  const sandbox = await Sandbox.getOrCreate({
    name,
    fetch: fetchThroughProxy,
    ports: [3000],
    timeout: convertMinutesToMilliseconds(45),
    keepLastSnapshots: { count: 1 },
  });

  await replaceFiles(sandbox, files);
  await run(sandbox, "pnpm", ["install", "--frozen-lockfile"]);
  await startDevServer(sandbox);

  return sandbox.domain(3000);
}

export async function deleteCloudSandbox(name: string) {
  const sandbox = await Sandbox.get({ name, fetch: fetchThroughProxy });
  await sandbox.delete({ deleteOrphanSnapshots: true });
}

async function replaceFiles(sandbox: Sandbox, files: string[]) {
  const copies = files.map((path) => ({
    path: `incoming/${path}`,
    content: readFileSync(path),
  }));

  await sandbox.fs.rm("incoming", { recursive: true, force: true });
  await sandbox.writeFiles(copies);
  await sandbox.fs.mkdir("app", { recursive: true });
  await run(sandbox, "rsync", [
    "--recursive",
    "--checksum",
    "--delete",
    "--exclude=node_modules",
    "--exclude=.next",
    "../incoming/",
    ".",
  ]);
}

async function startDevServer(sandbox: Sandbox) {
  await sandbox.runCommand({
    cmd: "pnpm",
    args: ["dev"],
    cwd: "app",
    detached: true,
  });
  await run(sandbox, "curl", [
    "--silent",
    "--retry=30",
    "--retry-delay=1",
    "--retry-connrefused",
    "localhost:3000",
  ]);
}

async function run(sandbox: Sandbox, cmd: string, args: string[]) {
  const result = await sandbox.runCommand({ cmd, args, cwd: "app" });

  if (result.exitCode !== 0) {
    throw new Error(await result.output("both"));
  }
}

function convertMinutesToMilliseconds(minutes: number) {
  return minutes * 60 * 1000;
}
