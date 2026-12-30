"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";

const address = process.env.NEXT_PUBLIC_CONVEX_URL;
const client = address ? new ConvexReactClient(address) : undefined;

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!client) {
    return (
      <p>
        This copy of the app has no Convex, the place where messages stay. So
        nobody can write here yet.
      </p>
    );
  }

  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
