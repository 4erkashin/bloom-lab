"use client";

import { startTransition, useActionState } from "react";
import type { ReactNode, SubmitEvent } from "react";

import styles from "./form.module.css";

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

  function submitAndKeepTypedText(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => action(form));
  }

  return (
    <form
      action={action}
      onSubmit={submitAndKeepTypedText}
      className={styles.form}
    >
      {children}
      <button disabled={isPending}>Continue</button>
      <p role="alert">{refusal}</p>
    </form>
  );
}
