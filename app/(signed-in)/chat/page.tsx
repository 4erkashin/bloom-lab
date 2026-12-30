import { withAuth } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

import { routes } from "@/app/routes";

import { Conversation } from "./conversation";
import { ConvexClientProvider } from "./convex-client-provider";
import styles from "./page.module.css";

export default async function Chat() {
  const { user } = await withAuth();
  if (!user) {
    redirect(routes.welcome);
  }

  const userId = user.id;

  /**
   * Replaces `useAccessToken` from Convex's guide, which would also give
   * this page the token of somebody who signs in later:
   * https://docs.convex.dev/auth/authkit/add-to-app
   *
   * Ignores Convex's `forceRefreshToken`, because `proxy` renews a session
   * that is about to end before it gets here:
   * https://github.com/workos/authkit-nextjs#proactive-session-refresh
   */
  async function getAccessToken() {
    "use server";

    const session = await withAuth();

    return session.user?.id === userId ? session.accessToken : undefined;
  }

  return (
    <main className={styles.page}>
      <h1>Chat</h1>

      <ConvexClientProvider
        key={userId}
        userId={userId}
        getAccessToken={getAccessToken}
      >
        <Conversation />
      </ConvexClientProvider>
    </main>
  );
}
