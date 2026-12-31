import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";

import { colors } from "@/shared/colors.stylex";

import "./globals.css";

export const metadata: Metadata = {
  title: "bloom-lab",
  description: "A product built one observable behavior at a time.",
};

const styles = stylex.create({
  html: {
    colorScheme: "light dark",
  },
  body: {
    margin: 0,
    backgroundColor: colors.page,
    color: colors.text,
    fontFamily: "system-ui, sans-serif",
    lineHeight: 1.4,
  },
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" {...stylex.props(styles.html)}>
      <body {...stylex.props(styles.body)}>{children}</body>
    </html>
  );
}
