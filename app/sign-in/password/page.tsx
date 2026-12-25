import { getWorkOS, saveSession } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { getFullAddress, routes } from "@/app/routes";
import styles from "./page.module.css";

const emailField = "email";
const passwordField = "password";

async function checkPassword(form: FormData) {
  "use server";

  const answer = await getWorkOS().userManagement.authenticateWithPassword({
    email: String(form.get(emailField)),
    password: String(form.get(passwordField)),
  });

  await saveSession(answer, getFullAddress(routes.signInWithPassword));
  redirect(routes.me);
}

export default function Password() {
  return (
    <>
      <h1>Password</h1>
      <p>Ana signs in with ana@demo.example and the password “test”.</p>

      <form action={checkPassword} className={styles.form}>
        <label>
          Email
          <input name={emailField} type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input
            name={passwordField}
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <button>Continue</button>
      </form>
    </>
  );
}
