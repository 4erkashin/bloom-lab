import { parseArgs } from "node:util";
import { listWorkingTreeFiles } from "./git.ts";
import { deleteCloudSandbox, startCloudSandbox } from "./cloud-sandbox.ts";

const flags = parseArgs({
  options: {
    pr: { type: "string" },
    delete: { type: "boolean" },
  },
}).values;

if (!flags.pr) {
  throw new Error("Add the pull request number, for example --pr 1");
}

const sandboxName = `pr-${flags.pr}`;

if (flags.delete) {
  await deleteCloudSandbox(sandboxName);
} else {
  const link = await startCloudSandbox(sandboxName, listWorkingTreeFiles());
  console.log(link);
}
