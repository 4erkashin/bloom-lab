import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "bloom-lab",
  description: "A product built one observable behavior at a time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
