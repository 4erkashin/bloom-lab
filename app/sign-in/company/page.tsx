import { getWorkOS } from "@workos-inc/authkit-nextjs";
import type { Route } from "next";
import { redirect } from "next/navigation";
import { getDirectSignInUrl } from "../direct-sign-in-url";
import { EmailField, getEmail } from "../email-field";
import { SignInForm } from "../form";

async function openCompanySignIn(form: FormData) {
  "use server";

  const email = getEmail(form);
  const domain = email.slice(email.indexOf("@") + 1).toLowerCase();

  const companies = await getWorkOS().organizations.listOrganizations({
    domains: [domain],
  });
  const company = companies.data[0];
  if (!company) {
    return `No company here uses ${domain}.`;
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
      <p>The part after @ tells which company to ask.</p>

      <SignInForm submit={openCompanySignIn}>
        <EmailField />
      </SignInForm>
    </>
  );
}
