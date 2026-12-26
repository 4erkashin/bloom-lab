import { handleAuth } from "@workos-inc/authkit-nextjs";
import { NextResponse } from "next/server";
import { routes } from "@/app/routes";

export const GET = handleAuth({
  returnPathname: routes.me,
  onError: ({ request }) =>
    NextResponse.redirect(new URL(routes.signIn, request.url)),
});
