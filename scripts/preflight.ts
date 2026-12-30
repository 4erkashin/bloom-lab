import { WorkOS } from "@workos-inc/node";

import { routes } from "@/app/routes";
import emulator from "@/workos-emulate.config.json" with { type: "json" };

import {
  addPreviewAddress,
  listOpenPreviews,
  removeAddressesWithoutBranch,
} from "./sign-out-addresses.ts";

const variables = [
  {
    name: "WORKOS_API_KEY",
    purpose: "lets the server talk to WorkOS",
    source: "dashboard.workos.com, Staging, API Keys",
    /** `sk_test_abc` matches. `sk_live_abc`, which is for real users, doesn't. */
    pattern: /^sk_test_\S+$/,
  },
  {
    name: "WORKOS_CLIENT_ID",
    purpose: "tells WorkOS which app is asking",
    source: "the same page as WORKOS_API_KEY",
    /** `client_abc` matches. `client_` and `client_a b` don't. */
    pattern: /^client_\S+$/,
  },
  {
    name: "WORKOS_COOKIE_PASSWORD",
    purpose: "locks the cookie that keeps people signed in",
    source: "`openssl rand -hex 32`, any new value works",
    /** 32 characters without a space match, 31 don't. */
    pattern: /^\S{32,}$/,
  },
];
const { VERCEL_BRANCH_URL, VERCEL_GIT_REPO_OWNER, VERCEL_GIT_REPO_SLUG } =
  process.env;
const ownAddress = `https://${VERCEL_BRANCH_URL}${routes.welcome}`;
const repository = `https://github.com/${VERCEL_GIT_REPO_OWNER}/${VERCEL_GIT_REPO_SLUG}`;

async function check(item: string, fix: string, test: () => unknown) {
  try {
    await test();
    console.log(`✓ ${item}`);
  } catch (error) {
    console.error(`✗ ${item}\n `, String(error), `\n  To fix it: ${fix}`);
    process.exit(1);
  }
}

/** Never prints the value, because it can be a secret. */
function requirePattern(name: string, pattern: RegExp) {
  const value = process.env[name];

  if (!value) {
    throw new Error("It's missing");
  }

  if (!pattern.test(value)) {
    throw new Error(`It doesn't look like ${pattern}`);
  }
}

async function signInDemoUsers() {
  const workos = new WorkOS();

  for (const { email, password } of emulator.users) {
    await workos.userManagement.authenticateWithPassword({ email, password });
  }
}

for (const { name, purpose, source, pattern } of variables) {
  await check(
    `${name} ${purpose}`,
    `save it in the Vercel project for Preview. It comes from ${source}`,
    () => requirePattern(name, pattern),
  );
}

await check(
  "WorkOS lets the demo users in",
  "compare both WorkOS values with the dashboard, and the users in Staging with workos-emulate.config.json",
  signInDemoUsers,
);
/** WorkOS gives no error for an address it doesn't know, it opens its default one. */
await check(
  "WorkOS lists the address of this preview for signing out",
  "build a branch like `preview/96` with System Environment Variables turned on in Vercel, and look at Redirects in the WorkOS dashboard",
  () => addPreviewAddress(new WorkOS(), ownAddress),
);
await check(
  "WorkOS drops the addresses of closed previews",
  `see if \`git ls-remote ${repository}\` works, and look at Redirects in the WorkOS dashboard`,
  () =>
    removeAddressesWithoutBranch(new WorkOS(), ownAddress, () =>
      listOpenPreviews(repository),
    ),
);
