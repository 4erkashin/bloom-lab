import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { finishSignIn } from "@/app/sign-in/finish-sign-in";
import { SignInForm } from "@/app/sign-in/form";
import styles from "./page.module.css";

async function checkCode(form: FormData) {
  "use server";

  return finishSignIn(
    getWorkOS().userManagement.authenticateWithMagicAuth({
      email: String(form.get("email")),
      code: String(form.get("code")).trim(),
    }),
  );
}

export default async function EnterCode({
  params,
}: PageProps<"/sign-in/email-code/[id]">) {
  const { id } = await params;
  const { email, code } = await getWorkOS().userManagement.getMagicAuth(id);

  return (
    <>
      <h1>Enter the code</h1>
      <p>It was sent to {email}.</p>

      <SignInForm submit={checkCode}>
        <input type="hidden" name="email" value={email} />
        <label>
          Code
          <input
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
          />
        </label>
      </SignInForm>

      {process.env.NODE_ENV === "development" && (
        <aside className={styles.pretendEmail}>
          The emulator sends no real emails. This one would say:
          <strong>{code}</strong>
        </aside>
      )}
    </>
  );
}
