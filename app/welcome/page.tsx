import { getWorkOS, saveSession } from "@workos-inc/authkit-nextjs";
import {
  GenericServerException,
  UnprocessableEntityException,
} from "@workos-inc/node";
import { redirect } from "next/navigation";
import { z } from "zod";

import narrowPage from "@/app/narrow-page.module.css";
import { getFullAddress, routes } from "@/app/routes";

import { SignInForm } from "./form";
import styles from "./page.module.css";

const Credentials = z.object({
  email: z.string(),
  password: z.string(),
});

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

async function checkPassword(_previousRefusal: string, form: FormData) {
  "use server";

  const credentials = Credentials.parse(Object.fromEntries(form));

  try {
    const answer =
      await getWorkOS().userManagement.authenticateWithPassword(credentials);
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

        <SignInForm submit={checkPassword}>
          <input type="hidden" name="returnTo" value={returnTo} />
        </SignInForm>
      </main>
    </div>
  );
}
