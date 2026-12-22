import Link from "next/link";

import { ServiceLink } from "@/components/service_link";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  PERSON_ID,
  personGraphNode,
  SERVICES_DESCRIPTION,
  SERVICES_TITLE,
  websiteGraphNode,
} from "@/lib/seo";
import { serviceIntents, serviceOrder } from "@/lib/service_intents";
import { servicePageById, servicePath } from "@/lib/service_pages";

import styles from "../subpage.module.css";

export const metadata = buildMetadata({
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  path: "/services/",
  keywords: [
    "QA automation consulting",
    "software engineering consulting",
    "application architecture consulting",
    "technical audit services",
    "fractional technical leadership",
    "fractional CTO services",
    "AI engineering services",
    "LLM integration consulting",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services/" },
]);

const servicesListJsonLd = {
  "@type": "ItemList",
  "@id": absoluteUrl("/services/#list"),
  itemListElement: serviceOrder
    .map(servicePageById)
    .map(({ id, heading, description }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": absoluteUrl(`${servicePath(id)}#service`),
        url: absoluteUrl(servicePath(id)),
        name: heading,
        description,
        provider: {
          "@id": PERSON_ID,
        },
      },
    })),
};

const servicesPageJsonLd = buildJsonLdGraph([
  websiteGraphNode,
  personGraphNode,
  breadcrumbJsonLd,
  servicesListJsonLd,
  buildWebPageNode({
    type: "CollectionPage",
    name: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    path: "/services/",
    breadcrumbId: absoluteUrl("/services/#breadcrumb"),
    about: [
      {
        "@id": PERSON_ID,
      },
    ],
    mainEntity: {
      "@id": absoluteUrl("/services/#list"),
    },
  }),
]);

export default function ServicesPage() {
  return (
    <SiteShell currentPath="/services">
      <StructuredData data={servicesPageJsonLd} />
      <section className={styles.catalogLead}>
        <h1 className={styles.title}>
          What do you <span>need?</span>
        </h1>
        <p className={styles.description}>
          Choose the closest match. If two options fit,{" "}
          <Link href="/contact/">tell me about the decision</Link> and we’ll
          narrow it down.
        </p>
      </section>
      {serviceIntents.map(({ id, label, description, serviceIds }) => (
        <section key={id} className={styles.catalogGroup} aria-labelledby={id}>
          <div>
            <h2 id={id}>{label}</h2>
            <p>{description}</p>
          </div>
          <div>
            {serviceIds.map((serviceId) => (
              <ServiceLink key={serviceId} id={serviceId} anchor />
            ))}
          </div>
        </section>
      ))}
      <ContactCallout />
    </SiteShell>
  );
}
