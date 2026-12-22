import Link from "next/link";
import { notFound } from "next/navigation";

import { Arrow } from "@/components/arrow";
import { FeaturedNote } from "@/components/featured_note";
import { ServiceLink } from "@/components/service_link";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import { WorkExample } from "@/components/work_examples";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  PERSON_ID,
  personGraphNode,
  websiteGraphNode,
} from "@/lib/seo";
import {
  findServicePage,
  servicePages,
  servicePath,
} from "@/lib/service_pages";
import { contactHref, findService } from "@/lib/services";
import { workExamples } from "@/lib/work_examples";

import styles from "../../subpage.module.css";

export const dynamicParams = false;

type Args = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  servicePages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Args) {
  const { slug } = await params;
  const page = findServicePage(slug);
  if (!page) notFound();
  return buildMetadata({
    title: page.title,
    description: page.description,
    path: servicePath(page.id),
  });
}

export default async function ServicePage({ params }: Args) {
  const { slug } = await params;
  const page = findServicePage(slug);
  if (!page) notFound();
  const service = findService(page.id)!;
  const path = servicePath(page.id);
  const serviceId = absoluteUrl(`${path}#service`);
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: page.heading, path },
  ]);

  return (
    <SiteShell currentPath="/services" serviceId={page.id}>
      <StructuredData
        data={buildJsonLdGraph([
          websiteGraphNode,
          personGraphNode,
          breadcrumb,
          {
            "@type": "Service",
            "@id": serviceId,
            url: absoluteUrl(path),
            name: page.heading,
            description: page.description,
            serviceType: page.heading,
            provider: { "@id": PERSON_ID },
          },
          buildWebPageNode({
            name: page.title,
            description: page.description,
            path,
            breadcrumbId: breadcrumb["@id"],
            about: [{ "@id": PERSON_ID }],
            mainEntity: { "@id": serviceId },
          }),
        ])}
      />
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link className="text-link" href="/services/">
          <Arrow direction="left" size={18} /> All services
        </Link>
      </nav>
      <section className={styles.serviceLead}>
        <div>
          <h1 className={styles.title}>{page.heading}</h1>
          <p className={styles.description}>{page.introduction}</p>
          <Link className="button" href={contactHref(page.id)}>
            {service.contactLabel} <Arrow direction="up-right" />
          </Link>
        </div>
        <WorkExample serviceId={page.id} onServicePage />
      </section>
      <section
        id="scope"
        className={styles.service}
        aria-labelledby="scope-title"
      >
        <div>
          <h2 id="scope-title">{page.scopeTitle}</h2>
          <Link
            className="text-link"
            href={`/process/#${workExamples[page.id].slug}`}
          >
            See the process and examples <Arrow />
          </Link>
        </div>
        <div>
          <p>{page.fit}</p>
          <p>
            <strong>To get started</strong> · {page.preparation}
          </p>
          <ul
            className={styles.deliverables}
            aria-label="Possible deliverables"
          >
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {page.scope.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {page.id === "multimedia" && <FeaturedNote compact />}
          {page.id === "software" && (
            <Link className="text-link" href={servicePath("ai")}>
              How I evaluate an AI prototype <Arrow />
            </Link>
          )}
        </div>
      </section>
      <section className={styles.service} aria-labelledby="preparation-title">
        <div>
          <h2 id="preparation-title">Common questions.</h2>
          <Link className="text-link" href="/profile/">
            About Wojciech Bajer <Arrow />
          </Link>
        </div>
        <div>
          {page.questions.map(({ question, answer }) => (
            <details key={question} className={styles.disclosure}>
              <summary>
                {question}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M4 12h16M12 4v16" />
                </svg>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <ContactCallout serviceId={page.id} />
      <section className={styles.service} aria-labelledby="related-title">
        <h2 id="related-title">Related services.</h2>
        <nav aria-label="Related services">
          {page.relatedServiceIds.map((id) => (
            <ServiceLink key={id} id={id} />
          ))}
        </nav>
      </section>
    </SiteShell>
  );
}
