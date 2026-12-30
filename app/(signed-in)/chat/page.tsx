import { Conversation } from "./conversation";
import { ConvexClientProvider } from "./convex-client-provider";
import styles from "./page.module.css";

export default function Chat() {
  return (
    <main className={styles.page}>
      <h1>Chat</h1>

      <ConvexClientProvider>
        <Conversation />
      </ConvexClientProvider>
    </main>
  );
}
