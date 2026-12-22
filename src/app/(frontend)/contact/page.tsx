import Link from "next/link";

import { Arrow } from "@/components/arrow";
import { ContactPanel, DirectEmail } from "@/components/contact_panel";
import styles from "@/components/contact_panel.module.css";
import { CredibilityPanel } from "@/components/credibility_panel";
import { SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  CONTACT_DESCRIPTION,
  CONTACT_TITLE,
  PERSON_ID,
  personGraphNode,
  websiteGraphNode,
} from "@/lib/seo";
import { resolveServiceIntent } from "@/lib/service_intents";
import { servicePath } from "@/lib/service_pages";

import subpage from "../subpage.module.css";

export const metadata = buildMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact/",
  keywords: [
    "contact Wojciech Bajer",
    "consulting inquiry",
    "architecture review contact",
    "technical audit contact",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact/" },
]);

const contactPageJsonLd = buildJsonLdGraph([
  websiteGraphNode,
  personGraphNode,
  breadcrumbJsonLd,
  buildWebPageNode({
    type: "ContactPage",
    name: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    path: "/contact/",
    breadcrumbId: absoluteUrl("/contact/#breadcrumb"),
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

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const query = await searchParams;
  const service = resolveServiceIntent(query.service)?.service;
  return (
    <SiteShell currentPath="/contact" serviceId={service?.id}>
      <StructuredData data={contactPageJsonLd} />
      <section id="contact" className={styles.contactGrid}>
        <div className={styles.direct}>
          <Link
            className="text-link"
            href={service ? servicePath(service.id) : "/"}
          >
            <Arrow direction="left" size={18} />
            {service?.label ?? "Home"}
          </Link>
          <h1>
            What’s going <span>wrong?</span>
          </h1>
          <p>
            Tell me what you’re trying to achieve, what’s getting in the way
            and when you need a decision. A few sentences are enough. I’ll reply by email.
          </p>
          <DirectEmail />
        </div>
        <ContactPanel
          key={service?.id ?? "general"}
          initialService={service?.id}
        />
      </section>
      <div className={subpage.contactCredibility}>
        <CredibilityPanel />
      </div>
    </SiteShell>
  );
}
