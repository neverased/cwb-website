import Link from "next/link";
import type { ReactNode } from "react";

import { CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/seo";
import { contactHref, findService, type ServiceId } from "@/lib/services";
import { credibilitySignal } from "@/static/siteContent";

import { Arrow } from "./arrow";
import { BrandLogo } from "./brand_logo";
import { SiteHeader } from "./site_header";
import { SiteMotion } from "./site_motion";
import styles from "./site_shell.module.css";

export const SiteShell = ({
  currentPath,
  serviceId,
  children,
}: {
  currentPath: string;
  serviceId?: ServiceId;
  children: ReactNode;
}) => (
  <SiteMotion className={styles.shell}>
    <SiteHeader currentPath={currentPath} serviceId={serviceId} />
    <main id="main-content" tabIndex={-1}>
      {children}
    </main>
    <footer className={styles.footer}>
      <Link
        href="/"
        className={styles.signature}
        aria-label="Wojciech Bajer, home"
      >
        <BrandLogo compactOnMobile />
      </Link>
      <nav aria-label="Footer">
        <Link href="/profile/">Profile</Link>
        <Link href="/services/">Services</Link>
        <Link href="/notes/">Notes</Link>
        <Link href={contactHref(serviceId)}>Contact</Link>
        <a href={LINKEDIN_URL}>
          LinkedIn <Arrow direction="up-right" size={16} />
        </a>
        <a href={credibilitySignal.href} target="_blank" rel="noreferrer">
          Rzetelna Firma <Arrow direction="up-right" size={16} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </nav>
    </footer>
  </SiteMotion>
);

export const ContactCallout = ({ serviceId }: { serviceId?: ServiceId }) => (
  <section className={styles.callout} aria-labelledby="callout-title">
    <h2 className="section-title" id="callout-title">
      {serviceId
        ? findService(serviceId)!.contactLabel + "."
        : "What do you need help with?"}
    </h2>
    <div className={styles.calloutActions}>
      <a href={`mailto:${CONTACT_EMAIL}`} className={styles.calloutEmail}>
        <span>{CONTACT_EMAIL}</span> <Arrow direction="up-right" size={24} />
      </a>
      <Link href={contactHref(serviceId)} className="text-link">
        Send a brief <Arrow direction="up-right" size={18} />
      </Link>
    </div>
  </section>
);
