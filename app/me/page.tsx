import { withAuth } from "@workos-inc/authkit-nextjs";
import narrowPage from "../narrow-page.module.css";

export default async function Me() {
  const { user } = await withAuth({ ensureSignedIn: true });

  return (
    <main className={narrowPage.page}>
      <h1>Hello, {user.firstName ?? user.email}</h1>
    </main>
  );
}
