import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { finishSignIn } from "@/app/sign-in/finish-sign-in";
import { SignInForm } from "@/app/sign-in/form";

async function checkPassword(form: FormData) {
  "use server";

  return finishSignIn(
    getWorkOS().userManagement.authenticateWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    }),
  );
}

export default function Password() {
  return (
    <>
      <h1>Password</h1>
      <p>Ana signs in with ana@demo.example and the password “test”.</p>

      <SignInForm submit={checkPassword}>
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
    </>
  );
}
