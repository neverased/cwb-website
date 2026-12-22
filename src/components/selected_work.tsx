import Image from "next/image";
import Link from "next/link";

import { servicePath } from "@/lib/services";
import { projects, selectedCollaborations } from "@/static/siteContent";

import { Arrow } from "./arrow";
import styles from "./selected_work.module.css";

export const SelectedWork = () => (
  <section id="work" className={styles.work} aria-labelledby="work-title">
    <div className={styles.heading}>
      <h2 id="work-title">Selected work.</h2>
      <p>Based in Poland. Working worldwide.</p>
    </div>
    <div className={styles.projects}>
      {projects.map(
        ({ name, logo, role, headline, summary, detail, service, link }) => (
          <article key={name}>
            <div className={styles.identity}>
              <span className={styles.projectMark} data-surface={logo.surface}>
                <Image
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt=""
                  sizes="108px"
                />
              </span>
              <p className={styles.role}>
                <strong>{name}</strong> {role}
              </p>
            </div>
            <h3>{headline}</h3>
            <p>{summary}</p>
            <details>
              <summary>My role at {name}</summary>
              <p>{detail}</p>
            </details>
            <Link className="text-link" href={servicePath(service)}>
              {link} <Arrow size={18} />
            </Link>
          </article>
        ),
      )}
    </div>
    <ul className={styles.logos} role="list" aria-label="More experience">
      {selectedCollaborations.map(
        ({ name, src, width, height, role, surface }) => (
          <li key={name}>
            <span className={styles.artwork} data-surface={surface}>
              <Image
                src={src}
                alt=""
                width={width}
                height={height}
                sizes="140px"
              />
            </span>
            {name}
            <small>{role}</small>
          </li>
        ),
      )}
    </ul>
  </section>
);
