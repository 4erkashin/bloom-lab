import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { NotFoundException } from "@workos-inc/node";
import { redirect } from "next/navigation";
import { routes } from "@/app/routes";
import { finishSignIn } from "../../finish-sign-in";
import { SignInForm } from "../../form";
import styles from "./page.module.css";

const codeField = "code";

export default async function EnterCode({
  params,
}: PageProps<"/sign-in/email-code/[id]">) {
  const { id } = await params;
  const { email, code } = await getWorkOS()
    .userManagement.getMagicAuth(id)
    .catch((error) => {
      if (error instanceof NotFoundException) {
        redirect(routes.signInWithEmailCode);
      }
      throw error;
    });

  async function checkCode(form: FormData) {
    "use server";

    return finishSignIn(
      getWorkOS().userManagement.authenticateWithMagicAuth({
        email,
        code: String(form.get(codeField)).trim(),
      }),
    );
  }

  return (
    <>
      <h1>Enter the code</h1>
      <p>It was sent to {email}.</p>

      <SignInForm submit={checkCode}>
        <label>
          Code
          <input
            name={codeField}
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
