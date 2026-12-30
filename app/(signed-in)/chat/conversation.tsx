"use client";

import { useMutation, useQuery } from "convex/react";

import { api } from "@/convex/_generated/api";

import styles from "./page.module.css";

export function Conversation() {
  const messages = useQuery(api.messages.list);
  const send = useMutation(api.messages.send);

  /**
   * React empties the form when this ends. Waiting for Convex here
   * would also erase what was typed in the meantime:
   * https://react.dev/reference/react-dom/components/form#my-form-fields-are-cleared-after-submission
   */
  function sendMessage(form: FormData) {
    const text = form.get("message");
    if (typeof text !== "string") {
      throw new TypeError("The form must send the message as text");
    }

    void send({ text });
  }

  if (!messages) {
    return <p>Waiting for Convex, the place where messages stay…</p>;
  }

  return (
    <>
      <p>
        Nobody answers yet. Everyone sees the same messages. Only the newest
        messages show.
      </p>

      <div className={styles.keptAtNewest}>
        <ol>
          {messages.map(({ _id, text }) => (
            <li key={_id}>{text}</li>
          ))}
        </ol>
      </div>

      <form action={sendMessage} className={styles.form}>
        <input
          name="message"
          aria-label="Message"
          placeholder="Write a message"
          autoComplete="off"
          required
        />
        <button>Send</button>
      </form>
    </>
  );
}
