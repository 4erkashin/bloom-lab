import styles from "../narrow-page.module.css";

export default function SignInLayout({ children }: LayoutProps<"/sign-in">) {
  return <main className={styles.page}>{children}</main>;
}
