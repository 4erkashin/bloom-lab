import Link from "next/link";

import { routes } from "@/app/routes";

import styles from "./navigation.module.css";

export default function SignedInLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <nav className={styles.navigation}>
        <Link href={routes.home}>Home</Link>
        <Link href={routes.metrics}>Metrics</Link>
      </nav>
    </>
  );
}
