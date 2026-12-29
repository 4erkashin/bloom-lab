import { WorkOS } from "@workos-inc/node";

import { routes } from "@/app/routes";

const { VERCEL_BRANCH_URL = "" } = process.env;
const signOutAddresses = "/user_management/logout_uris";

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

  return `https://${everyPreview}${routes.welcome}`;
}

/**
 * WorkOS gives no error for an address it doesn't know, it opens its default one.
 * This never removes an address: another preview may still need it.
 */
async function allowInWorkOS(address: string) {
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

const address = coverEveryPreview(VERCEL_BRANCH_URL);
await allowInWorkOS(address);
console.log(`After signing out, WorkOS can open ${address}`);
