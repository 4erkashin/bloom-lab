import type { Route } from "next";

export const routes = {
  me: "/me",
  signInWithPassword: "/sign-in/password",
} satisfies Record<string, Route>;

export function getFullAddress(path: Route) {
  return new URL(path, process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).href;
}
