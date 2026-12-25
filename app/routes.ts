import type { Route } from "next";

export const routes = {
  me: "/me",
  signIn: "/sign-in",
  signInWithAuthKit: "/sign-in/authkit",
} satisfies Record<string, Route>;
