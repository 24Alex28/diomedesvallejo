import type { Metadata } from "next";
import Link from "next/link";
import styles from "./switcher.module.css";

export const metadata: Metadata = {
  title: "Design options | Diomedes Vallejo",
  robots: { index: false, follow: false },
};

const options = [
  { href: "/options/a", label: "A · Lamplight" },
  { href: "/options/b", label: "B · Daylight" },
  { href: "/options/c", label: "C · Brand bands" },
];

export default function OptionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <nav className={styles.switcher} aria-label="Design options">
        {options.map(o => <Link key={o.href} href={o.href}>{o.label}</Link>)}
      </nav>
    </>
  );
}
