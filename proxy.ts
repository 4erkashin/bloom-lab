import { authkit, handleAuthkitProxy } from "@workos-inc/authkit-nextjs";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { routes } from "@/app/routes";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === routes.welcome) {
    return NextResponse.next();
  }

  const { session, headers } = await authkit(request);
  if (!session.user) {
    const returnTo = new URLSearchParams({
      returnTo: request.nextUrl.pathname,
    });
    return handleAuthkitProxy(request, headers, {
      redirect: `${routes.welcome}?${returnTo}`,
    });
  }

  return handleAuthkitProxy(request, headers);
}

export const config = {
  /**
   * Runs `proxy` for every address, except the files Next.js serves itself.
   * The open page needs those too, for its styles and scripts.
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
