"use client";

import { ConvexProviderWithAuth, ConvexReactClient } from "convex/react";
import { useState } from "react";
import type { ReactNode } from "react";

const address = process.env.NEXT_PUBLIC_CONVEX_URL;
let latest: { userId: string; client: ConvexReactClient } | undefined;

/**
 * Convex sends an unsent message again later, as whoever is signed in then.
 * So each person gets their own client. Visits share it, because each client
 * opens a connection:
 * https://docs.convex.dev/client/react#retries
 */
function getClientOf(userId: string, convexAddress: string) {
  if (latest?.userId !== userId) {
    const client = new ConvexReactClient(convexAddress);
    latest = { userId, client };
  }

  return latest.client;
}

export function ConvexClientProvider({
  userId,
  getAccessToken,
  children,
}: {
  userId: string;
  getAccessToken: () => Promise<string | undefined>;
  children: ReactNode;
}) {
  const [client] = useState(() => address && getClientOf(userId, address));

  /**
   * Stays the same between renders,
   * because Convex signs in again for each new `fetchAccessToken`:
   * https://docs.convex.dev/auth/advanced/custom-auth#client-side-integration
   */
  const [convexAuth] = useState({
    isLoading: false,
    isAuthenticated: true,
    fetchAccessToken: async () => {
      try {
        return (await getAccessToken()) ?? null;
      } catch {
        return null;
      }
    },
  });

  if (!client) {
    return (
      <p>
        This copy of the app has no Convex, the place where messages stay. So
        nobody can write here yet.
      </p>
    );
  }

  return (
    <ConvexProviderWithAuth client={client} useAuth={() => convexAuth}>
      {children}
    </ConvexProviderWithAuth>
  );
}
