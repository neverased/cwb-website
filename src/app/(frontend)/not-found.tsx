import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "@/components/site_shell";

import styles from "./subpage.module.css";

export const metadata: Metadata = {
  title: "Page not found | Wojciech Bajer",
};

export default function NotFound() {
  return (
    <SiteShell currentPath="/404">
      <section className={styles.lead}>
        <p className="eyebrow">404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.description}>
          The link may be out of date. You can browse my published notes or
          return to the homepage.
        </p>
        <nav className={styles.jumpLinks} aria-label="Other pages">
          <Link href="/notes/">Browse notes</Link>
          <Link href="/">Back to home</Link>
        </nav>
      </section>
    </SiteShell>
  );
}
