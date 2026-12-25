import { saveSession } from "@workos-inc/authkit-nextjs";
import type { AuthenticationResponse } from "@workos-inc/node";
import { redirect } from "next/navigation";
import { getFullAddress, routes } from "@/app/routes";
import { logSignIn } from "@/app/sign-in-log";
import { getRefusalOrRethrow } from "./refusal";

export async function finishSignIn(answer: Promise<AuthenticationResponse>) {
  try {
    const session = await answer;
    await saveSession(session, getFullAddress(routes.signIn));
    logSignIn(session);
    redirect(routes.me);
  } catch (error) {
    return getRefusalOrRethrow(error);
  }
}
