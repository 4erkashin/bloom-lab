import { getSignInUrl } from "@workos-inc/authkit-nextjs";

/**
 * WorkOS reads the end of this link, after the `?`, to choose what to open.
 * AuthKit's library always fills in two parts for WorkOS's own page,
 * so a link that skips that page has to lose them:
 *
 * - `provider`: who asks for the sign-in, here WorkOS's own page.
 * - `screen_hint`: whether that page starts with sign-in or sign-up.
 *
 * Checked on 2026-12-26 with authkit-nextjs 4.7.0.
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
