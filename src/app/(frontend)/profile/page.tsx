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
  PERSON_ID,
  personGraphNode,
  PROFILE_DESCRIPTION,
  PROFILE_PATH,
  PROFILE_TITLE,
  websiteGraphNode,
} from "@/lib/seo";
import { serviceOrder } from "@/lib/service_intents";
import { findService, servicePath } from "@/lib/services";

import styles from "../subpage.module.css";

export const metadata = buildMetadata({
  title: PROFILE_TITLE,
  description: PROFILE_DESCRIPTION,
  path: PROFILE_PATH,
  keywords: [
    "Wojciech Bajer profile",
    "about Wojciech Bajer",
    "technical consultant",
    "software and multimedia consultant",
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
            <small>Independent technical consultant</small>
          </h1>
          <p className={styles.description}>
            You work directly with me. I review software for founders, product
            teams and agencies. I can also help your team implement the changes
            we agree on.
          </p>
          <a className={styles.address} href={`mailto:${CONTACT_EMAIL}`}>
            <span>{CONTACT_EMAIL}</span> <Arrow direction="up-right" />
          </a>
          <a className="text-link" href="#services">
            See how I can help <Arrow direction="down" size={17} />
          </a>
        </div>
      </section>
      <SelectedWork />
      <section id="services" className={styles.expertise}>
        <h2 className="section-title">How I can help.</h2>
        <div className={styles.expertiseLinks}>
          {serviceOrder.map((id) => (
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
