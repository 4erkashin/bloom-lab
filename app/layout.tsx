import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "bloom-lab",
  description: "A product built one observable behavior at a time.",
};

/**
 * Tells the browser about dark mode before the CSS arrives.
 * Without it, a dark page starts with a white blink.
 *
 * @see {@link https://web.dev/articles/color-scheme | Why the CSS alone is too late}
 */
export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
