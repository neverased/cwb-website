import Link from "next/link";

import { contactHref, type ServiceId } from "@/lib/services";

import { Arrow } from "./arrow";
import { BrandLogo } from "./brand_logo";
import { MobileNav } from "./mobile_nav";
import styles from "./site_header.module.css";
import { MotionToggle } from "./site_motion";

const NAV_ITEMS = [
  { href: "/services/", label: "Services" },
  { href: "/#work", label: "Selected work" },
  { href: "/profile/", label: "Profile" },
  { href: "/process/", label: "Process" },
  { href: "/notes/", label: "Notes" },
] as const;

export const SiteHeader = ({
  currentPath,
  serviceId,
}: {
  currentPath: string;
  serviceId?: ServiceId;
}) => {
  const contact = contactHref(serviceId);
  const links = NAV_ITEMS.map(({ href, label }) =>
    currentPath === "/" && href === "/#work" ? (
      <a key={href} href="#work" className={styles.navLink}>
        {label}
      </a>
    ) : (
      <Link
        key={href}
        href={href}
        className={styles.navLink}
        aria-current={
          currentPath.replace(/\/$/, "") === href.replace(/\/$/, "")
            ? "page"
            : undefined
        }
      >
        {label}
      </Link>
    ),
  );
  return (
    <header className={styles.topbar}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <Link
        href="/"
        className={styles.brandLockup}
        aria-label="Wojciech Bajer, home"
      >
        <BrandLogo compactOnMobile />
      </Link>
      <nav className={styles.desktopNav} aria-label="Primary">
        {links}
      </nav>
      <div className={styles.desktopMotion}>
        <MotionToggle />
      </div>
      <Link
        href={contact}
        className={styles.contactLink}
        aria-current={currentPath === "/contact" ? "page" : undefined}
      >
        Get in touch <Arrow direction="up-right" size={19} />
      </Link>
      <MobileNav key={currentPath}>
        <Link href={contact} className={styles.menuContact}>
          Get in touch
        </Link>
        {links}
        <MotionToggle />
      </MobileNav>
    </header>
  );
};
