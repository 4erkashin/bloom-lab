import { getTokenClaims, signOut, withAuth } from "@workos-inc/authkit-nextjs";
import Link from "next/link";
import { redirect } from "next/navigation";

import narrowPage from "./narrow-page.module.css";
import styles from "./page.module.css";
import { getFullAddress, routes } from "./routes";

async function endSession() {
  "use server";

  await signOut({
    returnTo: getFullAddress(routes.welcome),
  });
}

export default async function Home() {
  const { user } = await withAuth();
  if (!user) {
    redirect(routes.welcome);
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

      <p>
        <Link href={routes.metrics}>Metrics</Link>
      </p>

      <form action={endSession}>
        <button>Sign out</button>
      </form>
    </main>
  );
}
