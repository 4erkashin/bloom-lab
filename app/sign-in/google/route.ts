import { NextResponse } from "next/server";
import { getDirectSignInUrl } from "../direct-sign-in-url";

export async function GET() {
  const signInUrl = await getDirectSignInUrl();
  signInUrl.searchParams.set("provider", "GoogleOAuth");

  return NextResponse.redirect(signInUrl);
}
