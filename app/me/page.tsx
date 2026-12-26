import { getTokenClaims, withAuth } from "@workos-inc/authkit-nextjs";
import narrowPage from "../narrow-page.module.css";
import styles from "./page.module.css";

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
    </main>
  );
}
