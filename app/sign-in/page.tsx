import { routes } from "@/app/routes";
import styles from "./page.module.css";

const ways = [
  {
    name: "AuthKit page",
    description: "WorkOS asks for everything on its own page.",
    address: routes.signInWithAuthKit,
    needsApiKey: false,
  },
  {
    name: "Google",
    description: "Google says who it is.",
    address: routes.signInWithGoogle,
    needsApiKey: false,
  },
  {
    name: "Password",
    description: "Our own form asks for an email and a password.",
    address: routes.signInWithPassword,
    needsApiKey: true,
  },
  {
    name: "Code by email",
    description:
      "Our own form asks for an email, then for the code sent to it.",
    address: routes.signInWithEmailCode,
    needsApiKey: true,
  },
  {
    name: "Company account",
    description: "The company behind a work email says who it is (SSO).",
    address: routes.signInWithCompany,
    needsApiKey: true,
  },
];

export default function SignIn() {
  const hasApiKey = Boolean(process.env.WORKOS_API_KEY);
  const workingWays = ways.filter((way) => hasApiKey || !way.needsApiKey);

  return (
    <>
      <h1>Ways to sign in</h1>
      <p>Each one ends with the same proof of who signed in.</p>

      <ul className={styles.ways}>
        {workingWays.map((way) => (
          <li key={way.name}>
            <a href={way.address}>
              <strong>{way.name}</strong>
              {way.description}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
