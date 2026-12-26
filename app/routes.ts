import type { Route } from "next";

export const routes = {
  me: "/me",
  signIn: "/sign-in",
} satisfies Record<string, Route>;
