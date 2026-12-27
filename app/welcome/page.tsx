import { getWorkOS, saveSession } from "@workos-inc/authkit-nextjs";
import {
  GenericServerException,
  UnprocessableEntityException,
} from "@workos-inc/node";
import { redirect } from "next/navigation";

import narrowPage from "@/app/narrow-page.module.css";
import { getFullAddress, routes } from "@/app/routes";

import { SignInForm } from "./form";
import styles from "./page.module.css";

function getRefusalOrRethrow(error: unknown) {
  if (
    (error instanceof GenericServerException && error.status < 500) ||
    error instanceof UnprocessableEntityException
  ) {
    return error.message;
  }

  throw error;
}

function getPageToOpen(form: FormData) {
  const returnTo = form.get("returnTo");

  return (
    Object.values(routes).find((route) => route === returnTo) ?? routes.home
  );
}

async function checkPassword(form: FormData) {
  "use server";

  try {
    const answer = await getWorkOS().userManagement.authenticateWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    await saveSession(answer, getFullAddress(routes.welcome));
  } catch (error) {
    return getRefusalOrRethrow(error);
  }

  redirect(getPageToOpen(form));
}

export default async function Welcome({ searchParams }: PageProps<"/welcome">) {
  const { returnTo } = await searchParams;

  return (
    <div className={styles.columns}>
      <aside className={styles.introduction}>
        <strong>Built one small step at a time</strong>
        <p>Agents write the pull requests, and a person reviews each one.</p>
      </aside>

      <main className={`${narrowPage.page} ${styles.card}`}>
        <h1>Welcome to bloom-lab</h1>
        <p>Ana signs in with ana@demo.example and the password “test”.</p>

        <SignInForm submit={checkPassword}>
          <input type="hidden" name="returnTo" value={returnTo} />
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
        </SignInForm>
      </main>
    </div>
  );
}
