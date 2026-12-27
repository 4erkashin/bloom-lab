import { authkit, handleAuthkitProxy } from "@workos-inc/authkit-nextjs";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { routes } from "@/app/routes";

const openRoutes: string[] = [
  routes.callback,
  routes.signIn,
  routes.signInWithAuthKit,
  routes.signInWithGoogle,
  routes.signInWithPassword,
];

export async function proxy(request: NextRequest) {
  if (openRoutes.includes(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const { session, headers } = await authkit(request);
  if (!session.user) {
    return handleAuthkitProxy(request, headers, { redirect: routes.signIn });
  }

  return handleAuthkitProxy(request, headers);
}

export const config = {
  /**
   * Runs `proxy` for every address, except the files Next.js serves itself.
   * The sign-in page needs those too, for its styles and scripts.
   *
   * How to read it, piece by piece:
   * - `/` starts every address
   * - `(?!_next/)` means "not if `_next/` comes next"
   * - `.*` means "then anything, or nothing"
   *
   * @example
   * "/"                      // runs
   * "/me"                    // runs
   * "/sign-in/password"      // runs
   * "/_next/static/page.css" // skipped
   *
   * @see {@link https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher | All the rules}
   */
  matcher: "/((?!_next/).*)",
};
