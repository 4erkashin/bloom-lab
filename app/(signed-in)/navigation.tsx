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
  const currentIndex = sections.findIndex(
    (section) => section.address === currentAddress,
  );

  const sectionWidth = 100 / sections.length;
  const hiddenOnTheLeft = currentIndex * sectionWidth;
  const hiddenOnTheRight = 100 - sectionWidth - hiddenOnTheLeft;

  return (
    <nav className={styles.navigation}>
      {sections.map((section, index) => (
        <Link
          key={section.name}
          href={section.address}
          aria-current={index === currentIndex ? "page" : false}
        >
          {section.name}
        </Link>
      ))}

      <div
        className={styles.invertedCopy}
        style={{
          clipPath: `inset(0 ${hiddenOnTheRight}% 0 ${hiddenOnTheLeft}% round 999px)`,
        }}
        aria-hidden
      >
        {sections.map((section) => (
          <span key={section.name}>{section.name}</span>
        ))}
      </div>
    </nav>
  );
}
