import { WorkOS } from "@workos-inc/node";

import { routes } from "@/app/routes";
import { isProduction, vercelDomain } from "@/vercel-domain";
import emulator from "@/workos-emulate.config.json" with { type: "json" };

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
const signOutAddresses = "/user_management/logout_uris";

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

function requireDomain() {
  if (!vercelDomain) {
    throw new Error("It's missing");
  }

  return vercelDomain;
}

async function signInDemoUsers() {
  const workos = new WorkOS();

  for (const { email, password } of emulator.users) {
    await workos.userManagement.authenticateWithPassword({ email, password });
  }
}

/**
 * `preview-85` and `preview-1200` become `preview-*`, `main` and `preview-test` don't.
 * One address with a `*` covers every preview:
 * https://workos.com/docs/authkit/sessions
 */
function coverEveryPreview(domain: string) {
  const everyPreview = domain.replace(/preview-\d+/, "preview-*");

  if (everyPreview === domain) {
    throw new Error(`"${domain}" isn't the address of a numbered preview`);
  }

  return everyPreview;
}

function getSignOutAddress(domain: string) {
  const allowedDomain = isProduction ? domain : coverEveryPreview(domain);

  return `https://${allowedDomain}${routes.welcome}`;
}

/**
 * WorkOS gives no error for an address it doesn't know, it opens its default one.
 * This never removes an address: another preview may still need it.
 */
async function allowSignOut() {
  const address = getSignOutAddress(requireDomain());
  const workos = new WorkOS();
  const answer = await workos.get<{ data: { uri: string }[] }>(
    signOutAddresses,
    { query: { limit: 100 } },
  );
  const allowed = answer.data.data.map(({ uri }) => uri);

  if (!allowed.includes(address)) {
    await workos.post(signOutAddresses, { uri: address });
  }
}

for (const { name, purpose, source, pattern } of variables) {
  await check(
    `${name} ${purpose}`,
    `save it in the Vercel project for Production and Preview. It comes from ${source}`,
    () => requirePattern(name, pattern),
  );
}

await check(
  "Vercel says at which address the app opens",
  "turn on the system environment variables in the Vercel project, and build a preview only while its pull request is open",
  requireDomain,
);
await check(
  "WorkOS lets the demo users in",
  "compare both WorkOS values with the dashboard, and the users in Staging with workos-emulate.config.json",
  signInDemoUsers,
);
await check(
  "WorkOS lists the address of this app for signing out",
  "look at Redirects in the WorkOS dashboard",
  allowSignOut,
);
