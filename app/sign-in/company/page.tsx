import { getWorkOS } from "@workos-inc/authkit-nextjs";
import type { Route } from "next";
import { redirect } from "next/navigation";
import { logRefusal } from "@/app/sign-in-log";
import { getDirectSignInUrl } from "@/app/sign-in/direct-sign-in-url";
import { SignInForm } from "@/app/sign-in/form";

async function openCompanySignIn(form: FormData) {
  "use server";

  const email = String(form.get("email"));
  const domain = email.slice(email.indexOf("@") + 1).toLowerCase();

  const companies = await getWorkOS().organizations.listOrganizations({
    domains: [domain],
  });
  const company = companies.data[0];
  if (!company) {
    const refusal = `No company here uses ${domain}.`;
    logRefusal(refusal);
    return refusal;
  }

  const signInUrl = await getDirectSignInUrl({
    organizationId: company.id,
    loginHint: email,
  });
  redirect(signInUrl.href as Route);
}

export default function Company() {
  return (
    <>
      <h1>Company account</h1>
      <p>
        The part after @ tells which company to ask, for example
        ana@demo.example.
      </p>

      <SignInForm submit={openCompanySignIn}>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </SignInForm>
    </>
  );
}
