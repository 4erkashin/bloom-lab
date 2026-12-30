"use client";

import type { OptimisticLocalStore } from "convex/browser";
import { useConvexAuth, useMutation, useQuery } from "convex/react";

import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

import styles from "./page.module.css";

function showAtOnce(store: OptimisticLocalStore, { text }: { text: string }) {
  const messages = store.getQuery(api.messages.list);
  if (!messages) {
    return;
  }

  const newMessage = {
    _id: crypto.randomUUID() as Id<"messages">,
    text,
  };

  store.setQuery(api.messages.list, {}, [...messages, newMessage]);
}

export function Conversation() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const messages = useQuery(api.messages.list, isAuthenticated ? {} : "skip");
  const send = useMutation(api.messages.send).withOptimisticUpdate(showAtOnce);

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

  if (!isLoading && !isAuthenticated) {
    return (
      <p>
        Convex can’t tell who you are, so your last message may not be saved.
        Reload the page to try again.
      </p>
    );
  }

  if (!messages) {
    return <p>Waiting for Convex, the place where messages stay…</p>;
  }

  return (
    <>
      <p>
        Nobody answers yet. Nobody else sees your messages. Only the newest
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
