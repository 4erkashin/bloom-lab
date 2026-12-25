import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { users } from "@/workos-emulate.config.json";
import { EmailField, getEmail } from "../email-field";
import { finishSignIn } from "../finish-sign-in";
import { SignInForm } from "../form";

const passwordField = "password";

async function checkPassword(form: FormData) {
  "use server";

  return finishSignIn(
    getWorkOS().userManagement.authenticateWithPassword({
      email: getEmail(form),
      password: String(form.get(passwordField)),
    }),
  );
}

export default function Password() {
  return (
    <>
      <h1>Password</h1>
      <p>
        {users
          .map((user) => `${user.email} signs in with “${user.password}”.`)
          .join(" ")}
      </p>

      <SignInForm submit={checkPassword}>
        <EmailField />
        <label>
          Password
          <input
            name={passwordField}
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
      </SignInForm>
    </>
  );
}
