import { saveSession } from "@workos-inc/authkit-nextjs";
import type { AuthenticationResponse } from "@workos-inc/node";
import { redirect } from "next/navigation";
import { getFullAddress, routes } from "@/app/routes";
import { getRefusalOrRethrow } from "./refusal";

export async function finishSignIn(answer: Promise<AuthenticationResponse>) {
  try {
    await saveSession(await answer, getFullAddress(routes.signIn));
    redirect(routes.me);
  } catch (error) {
    return getRefusalOrRethrow(error);
  }
}
