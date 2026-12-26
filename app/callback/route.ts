import { handleAuth } from "@workos-inc/authkit-nextjs";
import { NextResponse } from "next/server";
import { getFullAddress, routes } from "@/app/routes";
import { logRefusal, logSignIn } from "@/app/sign-in-log";

export const GET = handleAuth({
  baseURL: process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI,
  returnPathname: routes.me,
  onSuccess: logSignIn,
  onError: ({ request, error }) => {
    const reason = request.nextUrl.searchParams.get("error") ?? String(error);
    logRefusal(reason);

    return NextResponse.redirect(getFullAddress(routes.signIn));
  },
});
