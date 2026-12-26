import { getSignInUrl } from "@workos-inc/authkit-nextjs";

/**
 * AuthKit's library can only link to the sign-in page made by WorkOS.
 * Without these two parts, the same link can skip that page.
 *
 * Checked on 2026-12-25 with authkit-nextjs 4.7.0.
 *
 * @see {@link https://workos.com/docs/reference/authkit/authentication/get-authorization-url | Every part of the link}
 */
export async function getDirectSignInUrl(
  options?: Parameters<typeof getSignInUrl>[0],
) {
  const signInUrl = new URL(await getSignInUrl(options));
  signInUrl.searchParams.delete("provider");
  signInUrl.searchParams.delete("screen_hint");

  return signInUrl;
}
