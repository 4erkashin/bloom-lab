import { Sandbox } from "@vercel/sandbox";
import { fetchThroughProxy } from "./proxy.ts";
import {
  checkOutPullRequest,
  devServerPort,
  installDependencies,
  startDevServerWithEmulator,
  startDevServerWithWorkosStaging,
  waitForDevServer,
  workosPort,
} from "./sandbox-commands.ts";

const stopAfterMinutes = 45;

type CloudSandbox = { pullRequest: string; workosStaging?: boolean };

function getSandboxName({ pullRequest, workosStaging }: CloudSandbox) {
  return workosStaging ? `pr-${pullRequest}-staging` : `pr-${pullRequest}`;
}

export async function startCloudSandbox(cloudSandbox: CloudSandbox) {
  const sandbox = await Sandbox.getOrCreate({
    name: getSandboxName(cloudSandbox),
    fetch: fetchThroughProxy,
    source: {
      type: "git",
      url: "https://github.com/4erkashin/bloom-lab.git",
    },
    ports: [devServerPort, workosPort],
    timeout: stopAfterMinutes * 60 * 1000,
    keepLastSnapshots: { count: 1 },
  });

  await checkOutPullRequest(sandbox, cloudSandbox.pullRequest);
  await installDependencies(sandbox);
  if (cloudSandbox.workosStaging) {
    await startDevServerWithWorkosStaging(sandbox);
  } else {
    await startDevServerWithEmulator(sandbox);
  }
  await waitForDevServer(sandbox);

  return sandbox.domain(devServerPort);
}

export async function deleteCloudSandbox(cloudSandbox: CloudSandbox) {
  const sandbox = await Sandbox.get({
    name: getSandboxName(cloudSandbox),
    fetch: fetchThroughProxy,
  });

  await sandbox.delete({ deleteOrphanSnapshots: true });
}
