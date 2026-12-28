import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "bloom-lab",
  description: "A product built one observable behavior at a time.",
};

/**
 * Keeps Chromium dark until the CSS arrives, instead of a white blink.
 * WebKit, which iPhone browsers use, paints nothing before the CSS anyway.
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
