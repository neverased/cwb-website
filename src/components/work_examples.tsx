import Image from "next/image";
import Link from "next/link";

import { type ServiceId, servicePath } from "@/lib/services";
import { workExamples } from "@/lib/work_examples";
import { portfolioServiceIds as examples } from "@/static/siteContent";

import { Arrow } from "./arrow";
import styles from "./work_examples.module.css";

function ArchitectureMap() {
  return (
    <div
      role="img"
      aria-label="Orders and invoices depend on one shared table"
      className={styles.diagram}
    >
      <span>Orders</span>
      <Arrow size={24} />
      <span>Shared table</span>
      <Arrow direction="left" size={24} />
      <span>Invoices</span>
    </div>
  );
}

export function WorkExample({
  serviceId,
  onServicePage = false,
}: {
  serviceId: ServiceId;
  onServicePage?: boolean;
}) {
  const { slug, title, context, risk, priority, nextStep, link } =
    workExamples[serviceId];
  const Title = onServicePage ? "h2" : "h3";
  return (
    <article
      id={slug}
      className={styles.paper}
      aria-labelledby={`${slug}-title`}
      tabIndex={-1}
    >
      <div className={styles.folio}>
        <Image src="/brand/mark.png" alt="" width={84} height={25} />
        Illustrative example
      </div>
      <Title id={`${slug}-title`}>{title}</Title>
      {serviceId === "architecture" && <ArchitectureMap />}
      <dl>
        <div>
          <dt>Context</dt>
          <dd>{context}</dd>
        </div>
        <div>
          <dt>Risk</dt>
          <dd>{risk}</dd>
        </div>
        {priority && (
          <div>
            <dt>Priority</dt>
            <dd>{priority}</dd>
          </div>
        )}
        <div>
          <dt>Next step</dt>
          <dd>{nextStep}</dd>
        </div>
      </dl>
      {onServicePage ? (
        <a href="#scope">
          See the scope <Arrow direction="down" />
        </a>
      ) : (
        <Link prefetch={false} href={servicePath(serviceId)}>
          {link} <Arrow />
        </Link>
      )}
    </article>
  );
}

export function WorkExamples() {
  return (
    <section
      id="sample"
      className={styles.samples}
      aria-labelledby="sample-title"
    >
      <header className={styles.intro}>
        <h2 className="section-title" id="sample-title">
          What you can <span>take away.</span>
        </h2>
        <p className="section-copy">
          Choose an example to see how I document a risk and what to do about
          it.
        </p>
        <nav aria-label="Work examples">
          {examples
            .filter((id) => id !== "multimedia")
            .map((id) => (
              <a
                key={id}
                className={styles.choice}
                href={`#${workExamples[id].slug}`}
                aria-controls={workExamples[id].slug}
              >
                {workExamples[id].title} <Arrow size={19} />
              </a>
            ))}
          <details className={styles.extra}>
            <summary>Specialist example</summary>
            <a
              className={styles.choice}
              href={`#${workExamples.multimedia.slug}`}
              aria-controls={workExamples.multimedia.slug}
            >
              {workExamples.multimedia.title} <Arrow size={19} />
            </a>
          </details>
        </nav>
      </header>
      {examples.map((id) => (
        <WorkExample key={id} serviceId={id} />
      ))}
    </section>
  );
}
