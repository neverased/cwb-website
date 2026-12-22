"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { CONTACT_EMAIL } from "@/lib/seo";
import {
  explorerChoices,
  type resolveServiceIntent,
  serviceSelectionUrl,
} from "@/lib/service_intents";
import {
  contactHref,
  findService,
  type ServiceId,
  servicePath,
} from "@/lib/services";

import { Arrow } from "./arrow";
import styles from "./service_explorer.module.css";

// Keep the choice on the page we return to, without inserting a second Back step.
function rememberChoice(id: ServiceId) {
  window.history.replaceState(
    null,
    "",
    serviceSelectionUrl(window.location.href, id),
  );
}

export function ServiceExplorer({
  selection,
}: {
  selection: ReturnType<typeof resolveServiceIntent>;
}) {
  const selected = selection?.service.id;
  // Streaming can briefly render two menus. Native details groups must not close each other across trees.
  const group = useId();
  const [expanded, setExpanded] = useState<string>();

  function toggleGroup(id: string, open: boolean) {
    setExpanded(open ? undefined : id);
    if (!selected) return;

    // A broad need alone doesn't identify the specialty for the next brief.
    const url = new URL(window.location.href);
    url.searchParams.delete("service");
    window.history.pushState(null, "", url);
  }
  return (
    <>
      <nav
        className={styles.choices}
        aria-label="Choose a service"
        id="service-explorer"
      >
        {explorerChoices(selected).map(({ id, label, summary, serviceIds }) => {
          const title = (
            <span className={styles.title}>
              <span>{label}</span>
              <small>{summary}</small>
            </span>
          );
          if (serviceIds.length === 1) {
            const [onlyService] = serviceIds;
            return (
              <Link
                key={id}
                className={styles.choice}
                href={servicePath(onlyService)}
                aria-current={selected === onlyService ? "true" : undefined}
                onNavigate={() => rememberChoice(onlyService)}
              >
                {title}
                <Arrow size={23} />
              </Link>
            );
          }
          const open = (selection?.intent.id ?? expanded) === id;
          return (
            <details key={id} name={group} open={open}>
              <summary
                className={styles.choice}
                onClick={(event) => {
                  event.preventDefault();
                  toggleGroup(id, open);
                }}
              >
                {title}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M4 12h16M12 4v16" />
                </svg>
              </summary>
              <div className={styles.entries}>
                {serviceIds.map((serviceId) => {
                  const service = findService(serviceId)!;
                  return (
                    <Link
                      key={service.id}
                      className={styles.entry}
                      href={servicePath(service.id)}
                      aria-current={
                        selected === service.id ? "true" : undefined
                      }
                      onNavigate={() => rememberChoice(service.id)}
                    >
                      <span>
                        <span>{service.label}</span>
                        <small>{service.intro}</small>
                      </span>
                      <Arrow size={23} />
                    </Link>
                  );
                })}
              </div>
            </details>
          );
        })}
      </nav>
      <div className={styles.actions}>
        <Link href={contactHref(selected)} className="button">
          Talk about your project <Arrow direction="up-right" />
        </Link>
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
          {CONTACT_EMAIL}
        </a>
        <a href="#work" className="text-link">
          See selected work <Arrow direction="down" size={17} />
        </a>
      </div>
    </>
  );
}
