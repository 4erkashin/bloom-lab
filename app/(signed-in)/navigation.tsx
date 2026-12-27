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

function getPillShape(position: number) {
  const width = 100 / pages.length;
  const left = position * width;
  const right = 100 - left - width;

  return `inset(0 ${right}% 0 ${left}% round 999px)`;
}

export function Navigation() {
  const pathname = usePathname();
  const [current, setCurrent] = useOptimistic(pathname);
  const position = pages.findIndex(({ href }) => href === current);

  return (
    <nav className={styles.navigation}>
      {pages.map(({ name, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === current ? "page" : false}
          onNavigate={() => startTransition(() => setCurrent(href))}
        >
          <span className={styles.label}>{name}</span>
        </Link>
      ))}

      <div
        aria-hidden
        className={styles.highlightedCopy}
        style={{ clipPath: getPillShape(position) }}
      >
        {pages.map(({ name }) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </nav>
  );
}
