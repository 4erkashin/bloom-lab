import { authkit, handleAuthkitProxy } from "@workos-inc/authkit-nextjs";
import type { NextRequest } from "next/server";
import { routes } from "@/app/routes";

export async function proxy(request: NextRequest) {
  const { session, headers } = await authkit(request);
  if (!session.user) {
    return handleAuthkitProxy(request, headers, { redirect: routes.signIn });
  }

  return handleAuthkitProxy(request, headers);
}

export const config = {
  /**
   * Closes every address to strangers, except the ones needed to sign in:
   * our sign-in pages, `/callback`, and the styles and scripts in `/_next/`.
   *
   * How to read it, piece by piece:
   * - `/` starts every address
   * - `(?!_next/|callback|sign-in)` means "not if one of these comes next"
   * - `.*` means "then anything, or nothing"
   *
   * @example
   * "/"                      // closed
   * "/me"                    // closed
   * "/sign-in"               // open
   * "/sign-in/password"      // open
   * "/_next/static/page.css" // open
   *
   * @see {@link https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher | All the rules}
   */
  matcher: "/((?!_next/|callback|sign-in).*)",
};
