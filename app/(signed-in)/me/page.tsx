import { getTokenClaims, signOut, withAuth } from "@workos-inc/authkit-nextjs";
import { getFullAddress, routes } from "@/app/routes";
import { logSignOut } from "@/app/sign-in-log";
import narrowPage from "@/app/narrow-page.module.css";
import styles from "./page.module.css";

async function endSession() {
  "use server";

  const { user } = await withAuth({ ensureSignedIn: true });
  logSignOut(user.id);

  await signOut({
    returnTo: getFullAddress(routes.signIn),
  });
}

export default async function Me() {
  const { user } = await withAuth({ ensureSignedIn: true });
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
