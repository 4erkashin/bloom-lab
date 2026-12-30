import { execSync } from "node:child_process";

/** Node's own timeout leaves what the command started running: https://nodejs.org/api/child_process.html#subprocesskillsignal */
export function run(command: string, folder: string) {
  execSync(`timeout --kill-after 10s 2m ${command}`, {
    cwd: folder,
    stdio: "inherit",
  });
}
