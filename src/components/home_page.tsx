"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

import styles from "@/app/(frontend)/page.module.css";
import { ProfileLanyard } from "@/components/profile_lanyard";
import { ServiceExplorer } from "@/components/service_explorer";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { resolveServiceIntent } from "@/lib/service_intents";

export function HomePage({ children }: { children: ReactNode }) {
  // Native history updates restore the query on Back without a new server render.
  const selection = resolveServiceIntent(useSearchParams().getAll("service"));
  const selected = selection?.service.id;
  return (
    <SiteShell currentPath="/" serviceId={selected}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <h1 id="hero-title">
            Know what to fix. <span>Build what’s next.</span>
          </h1>
          <Link className={styles.bio} href="/profile/">
            <Image
              src="/brand/wojciech-bajer.jpg"
              width={64}
              height={64}
              alt=""
              loading="eager"
            />
            <span>
              Wojciech Bajer
              <small>Independent technical consultant</small>
            </span>
          </Link>
          <p className={styles.description}>
            <span>
              I’m <Link href="/profile/">Wojciech Bajer</Link>, an independent
              technical consultant.{" "}
            </span>
            I help teams assess software risks, build products and make
            technical decisions.
          </p>
          <ServiceExplorer selection={selection} />
        </div>
        <ProfileLanyard />
      </section>
      {children}
      <ContactCallout serviceId={selected} />
    </SiteShell>
  );
}
