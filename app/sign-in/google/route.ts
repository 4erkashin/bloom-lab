import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import type { AuthenticationMethod } from "@workos-inc/node";
import { NextResponse } from "next/server";

/**
 * WorkOS reads the end of this link, after the `?`, to choose what to open:
 *
 * - `provider`: who asks for the sign-in, WorkOS's own page or Google.
 * - `screen_hint`: whether WorkOS's own page starts with sign-in or sign-up.
 *   Google has no such choice, so WorkOS refuses a Google link that has it.
 *
 * AuthKit's library always fills in both for WorkOS's own page.
 * Checked on 2026-12-26 with authkit-nextjs 4.7.0.
 *
 * @see {@link https://workos.com/docs/reference/authkit/authentication/get-authorization-url | Every part of the link}
 */
export async function GET() {
  const provider: AuthenticationMethod = "GoogleOAuth";
  const signInUrl = new URL(await getSignInUrl());
  signInUrl.searchParams.set("provider", provider);
  signInUrl.searchParams.delete("screen_hint");

  return NextResponse.redirect(signInUrl);
}
