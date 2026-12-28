"use client";

import * as stylex from "@stylexjs/stylex";
import { useActionState, useState } from "react";
import type { ReactNode } from "react";

import { colors } from "@/app/colors.stylex";

import styles from "./form.module.css";

const buttonStyles = stylex.create({
  fillIn: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors["--quiet-text"],
    backgroundColor: "transparent",
    color: "inherit",
  },
});

export function SignInForm({
  submit,
  children,
}: {
  submit: (form: FormData) => Promise<string>;
  children: ReactNode;
}) {
  const [refusal, action, isPending] = useActionState(
    (_previousRefusal: string, form: FormData) => submit(form),
    "",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function fillInAsAna() {
    setEmail("ana@demo.example");
    setPassword("test");
  }

  return (
    <form action={action} className={styles.form}>
      {children}

      <button
        type="button"
        onClick={fillInAsAna}
        {...stylex.props(buttonStyles.fillIn)}
      >
        Fill in as Ana
      </button>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <button disabled={isPending}>Sign in</button>
      <p role="alert">{refusal}</p>
    </form>
  );
}
