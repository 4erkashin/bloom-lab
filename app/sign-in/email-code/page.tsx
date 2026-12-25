import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { routes } from "@/app/routes";
import { SignInForm } from "@/app/sign-in/form";
import { getRefusalOrRethrow } from "@/app/sign-in/refusal";

async function sendCode(form: FormData) {
  "use server";

  try {
    const { id } = await getWorkOS().userManagement.createMagicAuth({
      email: String(form.get("email")),
    });
    redirect(`${routes.signInWithEmailCode}/${id}`);
  } catch (error) {
    return getRefusalOrRethrow(error);
  }
}

export default function EmailCode() {
  return (
    <>
      <h1>Code by email</h1>
      <p>Whoever can read the email owns the address.</p>

      <SignInForm submit={sendCode}>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </SignInForm>
    </>
  );
}
