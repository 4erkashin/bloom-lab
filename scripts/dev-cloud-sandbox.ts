import { parseArgs } from "node:util";
import { deleteCloudSandbox, startCloudSandbox } from "./cloud-sandbox.ts";

const flags = parseArgs({
  options: {
    pr: { type: "string" },
    staging: { type: "boolean" },
    delete: { type: "boolean" },
  },
}).values;

if (!flags.pr) {
  throw new Error("Add the pull request number, for example --pr 1");
}

const cloudSandbox = { pullRequest: flags.pr, workosStaging: flags.staging };

if (flags.delete) {
  await deleteCloudSandbox(cloudSandbox);
} else {
  const link = await startCloudSandbox(cloudSandbox);
  console.log(link);
}
