import type { AuthenticationMethod } from "@workos-inc/node";
import { NextResponse } from "next/server";
import { getDirectSignInUrl } from "@/app/sign-in/direct-sign-in-url";

export async function GET() {
  const provider: AuthenticationMethod = "GoogleOAuth";
  const signInUrl = await getDirectSignInUrl();
  signInUrl.searchParams.set("provider", provider);

  return NextResponse.redirect(signInUrl);
}
