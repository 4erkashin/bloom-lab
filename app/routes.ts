import type { Route } from "next";

export const routes = {
  home: "/",
  chat: "/chat",
  membership: "/membership",
  metrics: "/metrics",
  welcome: "/welcome",
} satisfies Record<string, Route>;

export function getFullAddress(path: Route) {
  return new URL(path, process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).href;
}
