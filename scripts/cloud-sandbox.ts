import { Sandbox } from "@vercel/sandbox";

import { fetchThroughProxy } from "./proxy.ts";
import {
  checkOutPullRequest,
  devServerPort,
  installDependencies,
  startDevServer,
  waitForDevServer,
  workosPort,
} from "./sandbox-commands.ts";

const stopAfterMinutes = 45;

export async function startCloudSandbox(pullRequest: string) {
  const sandbox = await Sandbox.getOrCreate({
    name: `pr-${pullRequest}`,
    fetch: fetchThroughProxy,
    source: {
      type: "git",
      url: "https://github.com/4erkashin/bloom-lab.git",
    },
    ports: [devServerPort, workosPort],
    timeout: stopAfterMinutes * 60 * 1000,
    keepLastSnapshots: { count: 1 },
  });

  await checkOutPullRequest(sandbox, pullRequest);
  await installDependencies(sandbox);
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
