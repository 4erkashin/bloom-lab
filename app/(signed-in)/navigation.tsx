"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { startTransition, useOptimistic } from "react";

import { routes } from "@/app/routes";

import styles from "./navigation.module.css";

const pages = [
  { name: "Home", href: routes.home },
  { name: "Chat", href: routes.chat },
  { name: "Metrics", href: routes.metrics },
];

export function Navigation() {
  const pathname = usePathname();
  const [current, setCurrent] = useOptimistic(pathname);

  return (
    <nav className={styles.navigation}>
      {pages.map(({ name, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === current ? "page" : false}
          onNavigate={() => startTransition(() => setCurrent(href))}
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
