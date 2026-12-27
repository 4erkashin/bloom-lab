import { parseArgs } from "node:util";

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

if (flags.delete) {
  await deleteCloudSandbox(flags.pr);
} else {
  const link = await startCloudSandbox(flags.pr);
  console.log(link);
}
