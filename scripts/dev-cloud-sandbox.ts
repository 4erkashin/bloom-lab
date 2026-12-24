import { parseArgs } from "node:util";
import { currentBranch, workingFiles } from "./git.ts";
import { deleteCloudSandbox, startCloudSandbox } from "./cloud-sandbox.ts";

const flags = parseArgs({
  options: {
    delete: { type: "boolean" },
  },
}).values;

const branch = currentBranch();

if (flags.delete) {
  await deleteCloudSandbox(branch);
} else {
  const link = await startCloudSandbox(branch, workingFiles());
  console.log(link);
}
