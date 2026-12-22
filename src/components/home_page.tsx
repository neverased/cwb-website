"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

import styles from "@/app/(frontend)/page.module.css";
import { Arrow } from "@/components/arrow";
import { type CardView, ProfileLanyard } from "@/components/profile_lanyard";
import { ServiceExplorer } from "@/components/service_explorer";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { resolveServiceIntent } from "@/lib/service_intents";

export function HomePage({ children }: { children: ReactNode }) {
  // Native history updates restore the query on Back without a new server render.
  const selection = resolveServiceIntent(useSearchParams().getAll("service"));
  const selected = selection?.service.id;
  const [cardView, setCardView] = useState<CardView>("desktop");
  const cardToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const screen = window.matchMedia("(min-width: 831px)");
    const update = () => setCardView(screen.matches ? "desktop" : "closed");
    update();
    screen.addEventListener("change", update);
    return () => screen.removeEventListener("change", update);
  }, []);

  return (
    <SiteShell currentPath="/" serviceId={selected}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={`eyebrow ${styles.role}`}>
            Technical Lead & QA Automation Architect
          </p>
          <h1 id="hero-title">
            Find the risks in your software <span>and fix them.</span>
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
              <small>Technical Lead & QA Architect</small>
            </span>
          </Link>
          <button
            type="button"
            ref={cardToggle}
            className={styles.cardToggle}
            disabled={cardView === "desktop"}
            aria-controls="profile-card"
            aria-expanded={cardView === "open"}
            onClick={() => setCardView(cardView === "open" ? "closed" : "open")}
          >
            {cardView === "open" ? "Hide" : "Show"} <span>3D </span>card
            <Arrow direction="down" size={16} />
          </button>
          <p className={styles.description}>
            <span>
              I’m <Link href="/profile/">Wojciech Bajer</Link>.{" "}
            </span>
            I audit systems and help teams fix unreliable tests, deployment
            pipelines and AI workflows.
          </p>
          <ServiceExplorer selection={selection} />
        </div>
        <ProfileLanyard
          view={cardView}
          onClose={() => {
            setCardView("closed");
            cardToggle.current?.focus();
          }}
        />
      </section>
      {children}
      <ContactCallout serviceId={selected} />
    </SiteShell>
  );
}
