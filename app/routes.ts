import type { Route } from "next";

export const routes = {
  home: "/",
  callback: "/callback",
  me: "/me",
  signIn: "/sign-in",
  signInWithAuthKit: "/sign-in/authkit",
  signInWithGoogle: "/sign-in/google",
  signInWithPassword: "/sign-in/password",
  signInWithEmailCode: "/sign-in/email-code",
  signInWithCompany: "/sign-in/company",
} satisfies Record<string, Route>;

export function getFullAddress(path: Route) {
  return new URL(path, process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).href;
}
