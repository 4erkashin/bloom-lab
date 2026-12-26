import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { NextResponse } from "next/server";

/**
 * AuthKit's library can only link to the sign-in page made by WorkOS.
 * With these two changes, the same link opens Google instead.
 *
 * Checked on 2026-12-25 with authkit-nextjs 4.7.0.
 *
 * @see {@link https://workos.com/docs/reference/authkit/authentication/get-authorization-url | Every part of the link}
 */
export async function GET() {
  const signInUrl = new URL(await getSignInUrl());
  signInUrl.searchParams.set("provider", "GoogleOAuth");
  signInUrl.searchParams.delete("screen_hint");

  return NextResponse.redirect(signInUrl);
}
