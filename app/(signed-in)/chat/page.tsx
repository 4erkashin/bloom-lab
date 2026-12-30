"use client";

import { useState } from "react";

import styles from "./page.module.css";

export default function Chat() {
  const [messages, setMessages] = useState<string[]>([]);

  function sendMessage(form: FormData) {
    const message = form.get("message");
    if (typeof message !== "string") {
      throw new TypeError("The form must send the message as text");
    }

    setMessages((earlierMessages) => [...earlierMessages, message]);
  }

  return (
    <main className={styles.page}>
      <h1>Chat</h1>
      <p>Nobody answers yet. Leaving the page clears the messages.</p>

      <div className={styles.keptAtNewest}>
        <ol>
          {messages.map((message, position) => (
            <li key={position}>{message}</li>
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
    </main>
  );
}
