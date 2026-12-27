import { routes } from "@/app/routes";

import { NavigationLink } from "./navigation-link";
import styles from "./navigation.module.css";

export default function SignedInLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <nav className={styles.navigation}>
        <NavigationLink href={routes.home}>Home</NavigationLink>
        <NavigationLink href={routes.chat}>Chat</NavigationLink>
        <NavigationLink href={routes.metrics}>Metrics</NavigationLink>
      </nav>
    </>
  );
}
