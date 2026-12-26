"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/app/routes";
import styles from "./navigation.module.css";

const sections = [
  { name: "Metrics", address: routes.home },
  { name: "Me", address: routes.me },
];

export function Navigation() {
  const currentAddress = usePathname();

  return (
    <nav className={styles.navigation}>
      {sections.map((section) => (
        <Link
          key={section.name}
          href={section.address}
          aria-current={section.address === currentAddress ? "page" : false}
        >
          {section.name}
        </Link>
      ))}
    </nav>
  );
}
