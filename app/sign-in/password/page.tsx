import { getWorkOS, saveSession } from "@workos-inc/authkit-nextjs";
import {
  GenericServerException,
  UnprocessableEntityException,
} from "@workos-inc/node";
import { redirect } from "next/navigation";
import { getFullAddress, routes } from "@/app/routes";
import { users } from "@/workos-emulate.config.json";
import { SignInForm } from "../form";

const emailField = "email";
const passwordField = "password";

function getRefusalOrRethrow(error: unknown) {
  if (
    (error instanceof GenericServerException && error.status < 500) ||
    error instanceof UnprocessableEntityException
  ) {
    return error.message;
  }

  throw error;
}

async function checkPassword(form: FormData) {
  "use server";

  try {
    const answer = await getWorkOS().userManagement.authenticateWithPassword({
      email: String(form.get(emailField)),
      password: String(form.get(passwordField)),
    });
    await saveSession(answer, getFullAddress(routes.me));
  } catch (error) {
    return getRefusalOrRethrow(error);
  }

  redirect(routes.me);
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
        <label>
          Email
          <input
            name={emailField}
            type="email"
            autoComplete="email"
            defaultValue={users[0]?.email}
            required
          />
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
      </SignInForm>
    </>
  );
}
