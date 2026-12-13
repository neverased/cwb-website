import Link from "next/link";
import { connection } from "next/server";

import { Arrow } from "@/components/arrow";
import { FeaturedNote } from "@/components/featured_note";
import { HomePage } from "@/components/home_page";
import { ProcessTimeline } from "@/components/process_timeline";
import { SelectedWork } from "@/components/selected_work";
import { StructuredData } from "@/components/structured_data";
import { WorkExamples } from "@/components/work_examples";
import {
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  PERSON_ID,
  personGraphNode,
  websiteGraphNode,
} from "@/lib/seo";

import styles from "./page.module.css";

export const metadata = buildMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  keywords: [
    "media-heavy products",
    "application audits",
    "technology consulting",
    "multimedia systems",
    "fractional technical leadership",
    "AI engineering",
  ],
});

const homePageJsonLd = buildJsonLdGraph([
  websiteGraphNode,
  personGraphNode,
  buildWebPageNode({
    name: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
    about: [
      {
        "@id": PERSON_ID,
      },
      {
        "@type": "Thing",
        name: "Multimedia systems",
      },
      {
        "@type": "Thing",
        name: "Software engineering",
      },
      {
        "@type": "Thing",
        name: "Application architecture",
      },
      {
        "@type": "Thing",
        name: "Technical audits",
      },
      {
        "@type": "Thing",
        name: "Fractional technical leadership",
      },
      {
        "@type": "Thing",
        name: "AI and LLM engineering",
      },
    ],
    mainEntity: {
      "@id": PERSON_ID,
    },
  }),
]);

export default async function HomePageRoute() {
  // Render the URL's selected specialty and contact links in the initial document.
  await connection();
  return (
    <>
      <StructuredData data={homePageJsonLd} />
      <HomePage>
        <SelectedWork />
        <WorkExamples />
        <section className={styles.process} aria-labelledby="process-title">
          <div>
            <h2 id="process-title" className="section-title">
              How we’ll work <span>together.</span>
            </h2>
            <p className="section-copy">
              We start with the decision your team needs to make.
            </p>
            <Link href="/process/" className="text-link">
              See the process <Arrow />
            </Link>
          </div>
          <ProcessTimeline />
        </section>
        <FeaturedNote />
      </HomePage>
    </>
  );
}
