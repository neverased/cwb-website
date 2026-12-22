import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/arrow";
import { CredibilityPanel } from "@/components/credibility_panel";
import { FeaturedNote } from "@/components/featured_note";
import { SelectedWork } from "@/components/selected_work";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  CONTACT_EMAIL,
  LINKEDIN_URL,
  PERSON_ID,
  personGraphNode,
  PROFILE_DESCRIPTION,
  PROFILE_PATH,
  PROFILE_TITLE,
  websiteGraphNode,
} from "@/lib/seo";
import { findService, servicePath } from "@/lib/services";
import { portfolioServiceIds } from "@/static/siteContent";

import styles from "../subpage.module.css";

export const metadata = buildMetadata({
  title: PROFILE_TITLE,
  description: PROFILE_DESCRIPTION,
  path: PROFILE_PATH,
  keywords: [
    "Wojciech Bajer profile",
    "about Wojciech Bajer",
    "technical consultant",
    "test automation architect",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Profile", path: PROFILE_PATH },
]);

const profilePageJsonLd = buildJsonLdGraph([
  websiteGraphNode,
  personGraphNode,
  breadcrumbJsonLd,
  buildWebPageNode({
    type: "ProfilePage",
    name: PROFILE_TITLE,
    description: PROFILE_DESCRIPTION,
    path: PROFILE_PATH,
    breadcrumbId: absoluteUrl(`${PROFILE_PATH}#breadcrumb`),
    about: [
      {
        "@id": PERSON_ID,
      },
    ],
    mainEntity: {
      "@id": PERSON_ID,
    },
  }),
]);

export default function ProfilePage() {
  return (
    <SiteShell currentPath="/profile">
      <StructuredData data={profilePageJsonLd} />
      <section className={styles.profileLead}>
        <Image
          className={styles.portrait}
          src="/brand/wojciech-bajer.jpg"
          alt="Wojciech Bajer"
          width={1362}
          height={1362}
          sizes="(max-width: 670px) 100vw, (max-width: 1536px) 42vw, 640px"
          loading="eager"
          fetchPriority="high"
        />
        <div>
          <h1 className={styles.profileTitle}>
            I’m Wojciech <span>Bajer.</span>
            <small>Technical Lead & QA Automation Architect</small>
          </h1>
          <p className={styles.description}>
            I’m an independent consultant based in Wrocław, Poland. I’ve led QA
            teams, built deployment pipelines and taken a legal AI product from
            idea to production. You work directly with me, from the first review
            through implementation.
          </p>
          <a className={styles.address} href={`mailto:${CONTACT_EMAIL}`}>
            <span>{CONTACT_EMAIL}</span> <Arrow direction="up-right" />
          </a>
          <a className="text-link" href={LINKEDIN_URL}>
            Experience on LinkedIn <Arrow direction="up-right" size={17} />
          </a>{" "}
          <a className="text-link" href="#services">
            See how I can help <Arrow direction="down" size={17} />
          </a>
        </div>
      </section>
      <SelectedWork />
      <section id="services" className={styles.expertise}>
        <h2 className="section-title">How I can help.</h2>
        <p className={styles.description}>
          I can review your system independently, implement the changes we agree
          on or join your team as a{" "}
          <Link href="/services/fractional-cto/">
            fractional technical lead
          </Link>
          . That can include setting release criteria, mentoring engineers and
          hiring for the skills you need.
        </p>
        <div className={styles.expertiseLinks}>
          {portfolioServiceIds.map((id) => (
            <Link href={servicePath(id)} key={id}>
              {findService(id)!.label} <Arrow />
            </Link>
          ))}
        </div>
        <Link className="text-link" href="/process/">
          How I run a technical review <Arrow />
        </Link>
      </section>
      <FeaturedNote />
      <CredibilityPanel />
      <ContactCallout />
    </SiteShell>
  );
}
