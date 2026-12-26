import type { Route } from "next";

export const routes = {
  callback: "/callback",
  me: "/me",
  signIn: "/sign-in",
  signInWithAuthKit: "/sign-in/authkit",
} satisfies Record<string, Route>;
