import { getTokenClaims, signOut, withAuth } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

import narrowPage from "@/app/narrow-page.module.css";
import { getFullAddress, routes } from "@/app/routes";

import styles from "./page.module.css";

async function endSession() {
  "use server";

  await signOut({
    returnTo: getFullAddress(routes.signInWithPassword),
  });
}

export default async function Me() {
  const { user } = await withAuth();
  if (!user) {
    redirect(routes.signInWithPassword);
  }

  const claims = await getTokenClaims();

  return (
    <main className={narrowPage.page}>
      <h1>Hello, {user.firstName ?? user.email}</h1>
      <p>
        WorkOS signed this note about who is here, so a fake or changed one is
        turned away.
      </p>

      <pre className={styles.claims}>{JSON.stringify(claims, null, 2)}</pre>

      <form action={endSession}>
        <button>Sign out</button>
      </form>
    </main>
  );
}
