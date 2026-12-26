import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { routes } from "@/app/routes";
import { EmailField, getEmail } from "../email-field";
import { SignInForm } from "../form";
import { getRefusalOrRethrow } from "../refusal";

async function sendCode(form: FormData) {
  "use server";

  let sentCode;
  try {
    sentCode = await getWorkOS().userManagement.createMagicAuth({
      email: getEmail(form),
    });
  } catch (error) {
    return getRefusalOrRethrow(error);
  }

  redirect(`${routes.signInWithEmailCode}/${sentCode.id}`);
}

export default function EmailCode() {
  return (
    <>
      <h1>Code by email</h1>
      <p>Whoever can read the email owns the address.</p>

      <SignInForm submit={sendCode}>
        <EmailField />
      </SignInForm>
    </>
  );
}
