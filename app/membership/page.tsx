import { withAuth } from "@workos-inc/authkit-nextjs";
import Link from "next/link";

import narrowPage from "@/app/narrow-page.module.css";
import { routes } from "@/app/routes";

export default async function Membership() {
  const { user } = await withAuth();

  return (
    <main className={narrowPage.page}>
      <h1>Membership</h1>
      <p>Members can write in the chat and follow the metrics.</p>

      {user ? (
        <p>
          You are signed in, so <Link href={routes.chat}>the chat</Link> is open
          to you.
        </p>
      ) : (
        <p>
          <Link href={routes.chat}>Sign in to open the chat</Link>
        </p>
      )}
    </main>
  );
}
