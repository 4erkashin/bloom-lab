import type { AuthenticationResponse } from "@workos-inc/node";

export function logSignIn({
  user,
  authenticationMethod,
}: AuthenticationResponse) {
  console.log(
    `Signed in with ${authenticationMethod ?? "an unknown method"}: ${user.id}`,
  );
}

export function logRefusal(reason: string) {
  console.log(`Sign-in refused: ${reason}`);
}

export function logSignOut(userId: string) {
  console.log(`Signing out: ${userId}`);
}
