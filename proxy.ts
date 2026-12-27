import { authkit, handleAuthkitProxy } from "@workos-inc/authkit-nextjs";
import type { NextRequest } from "next/server";

import { routes } from "@/app/routes";

const openRoutes = new Set<string>([routes.membership, routes.welcome]);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { session, headers } = await authkit(request);

  if (session.user || openRoutes.has(pathname)) {
    return handleAuthkitProxy(request, headers);
  }

  const returnTo = new URLSearchParams({ returnTo: pathname });
  return handleAuthkitProxy(request, headers, {
    redirect: `${routes.welcome}?${returnTo}`,
  });
}

export const config = {
  /**
   * Runs `proxy` for every address, except the files Next.js serves itself.
   * The open pages need those too, for their styles and scripts.
   *
   * How to read it, piece by piece:
   * - `/` starts every address
   * - `(?!_next/)` means "not if `_next/` comes next"
   * - `.*` means "then anything, or nothing"
   *
   * @example
   * "/"                      // runs
   * "/_next/static/page.css" // skipped
   *
   * @see {@link https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher | All the rules}
   */
  matcher: "/((?!_next/).*)",
};
