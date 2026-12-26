import { Navigation } from "./navigation";

export default function SignedInLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <Navigation />
    </>
  );
}
