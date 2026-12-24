import { parseArgs } from "node:util";
import { getCurrentBranch, listWorkingTreeFiles } from "./git.ts";
import { deleteCloudSandbox, startCloudSandbox } from "./cloud-sandbox.ts";

const flags = parseArgs({
  options: {
    delete: { type: "boolean" },
  },
}).values;

const branch = getCurrentBranch();

if (flags.delete) {
  await deleteCloudSandbox(branch);
} else {
  const link = await startCloudSandbox(branch, listWorkingTreeFiles());
  console.log(link);
}
