"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavigationLink({
  href,
  children,
}: {
  href: Route;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Link href={href} aria-current={pathname === href ? "page" : false}>
      {children}
    </Link>
  );
}
