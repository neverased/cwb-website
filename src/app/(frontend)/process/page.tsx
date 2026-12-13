import { Arrow } from "@/components/arrow";
import { ProcessTimeline } from "@/components/process_timeline";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import { WorkExamples } from "@/components/work_examples";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  PERSON_ID,
  personGraphNode,
  PROCESS_DESCRIPTION,
  PROCESS_TITLE,
  websiteGraphNode,
} from "@/lib/seo";
import { processFlow } from "@/static/siteContent";

import styles from "../subpage.module.css";

export const metadata = buildMetadata({
  title: PROCESS_TITLE,
  description: PROCESS_DESCRIPTION,
  path: "/process/",
  keywords: [
    "technical process",
    "operating model",
    "architecture review process",
    "audit workflow",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Process", path: "/process/" },
]);

const processListJsonLd = {
  "@type": "ItemList",
  "@id": absoluteUrl("/process/#steps"),
  itemListElement: processFlow.map(({ step, title, summary }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Thing",
      name: `${step} ${title}`,
      description: summary,
    },
  })),
};

const processPageJsonLd = buildJsonLdGraph([
  websiteGraphNode,
  personGraphNode,
  breadcrumbJsonLd,
  processListJsonLd,
  buildWebPageNode({
    name: PROCESS_TITLE,
    description: PROCESS_DESCRIPTION,
    path: "/process/",
    breadcrumbId: absoluteUrl("/process/#breadcrumb"),
    about: [
      {
        "@id": PERSON_ID,
      },
    ],
    mainEntity: {
      "@id": absoluteUrl("/process/#steps"),
    },
  }),
]);

export default function ProcessPage() {
  return (
    <SiteShell currentPath="/process">
      <StructuredData data={processPageJsonLd} />
      <section className={styles.processLead}>
        <div>
          <h1 className={styles.title}>
            How we’ll work <span>together.</span>
          </h1>
          <p className={styles.description}>
            Start with the decision you need to make. Here’s how I review a
            system and what you can expect at each step.
          </p>
          <a className="text-link" href="#sample">
            Explore examples <Arrow direction="down" />
          </a>
        </div>
        <ProcessTimeline detailed />
      </section>
      <WorkExamples />
      <ContactCallout />
    </SiteShell>
  );
}
