import { handleAuth } from "@workos-inc/authkit-nextjs";
import { NextResponse } from "next/server";

import { getFullAddress, routes } from "@/app/routes";

export const GET = handleAuth({
  baseURL: process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI,
  returnPathname: routes.me,
  onError: () => NextResponse.redirect(getFullAddress(routes.signIn)),
});
