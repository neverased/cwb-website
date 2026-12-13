import Image from "next/image";

import { selectedCollaborations } from "@/static/siteContent";

import styles from "./selected_work.module.css";

const logoPresentation: Record<
  (typeof selectedCollaborations)[number]["name"],
  { className: string; width?: number; height?: number }
> = {
  Dolby: { className: styles.dolby },
  Polestar: { className: styles.polestar },
  Volvo: { className: styles.volvo },
  DHL: { className: styles.dhl },
  "Leroy Merlin": { className: styles.leroyMerlin, width: 176, height: 106 },
  Budimex: { className: styles.budimex, width: 5017, height: 1152 },
  TDJ: { className: styles.tdj },
  Lexense: { className: styles.lexense },
  PTTK: { className: styles.pttk },
  Efectivo: { className: styles.efectivo },
  "KO COACH": { className: styles.koCoach },
};

// Keep each supplied mark on its intended surface without recoloring it.
const featured = selectedCollaborations.filter(
  ({ surface }) => surface === "dark",
);
const more = selectedCollaborations.filter(({ surface }) => surface !== "dark");

function Collaborations({
  items,
}: {
  items: readonly (typeof selectedCollaborations)[number][];
}) {
  return (
    <ul className={styles.logos} role="list">
      {items.map((collaboration) => {
        const { name, src, width, height, role, surface } = collaboration;
        const presentation = logoPresentation[name];
        const content = (
          <>
            <span className={styles.artwork} data-surface={surface}>
              <Image
                src={src}
                alt=""
                width={presentation.width ?? width}
                height={presentation.height ?? height}
                sizes="(max-width: 480px) 105px, 150px"
              />
            </span>
            <span>{name}</span>
            <small>{role}</small>
          </>
        );
        return (
          <li key={name} className={presentation.className}>
            {"href" in collaboration ? (
              <a href={collaboration.href}>{content}</a>
            ) : (
              <div>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export const SelectedWork = () => (
  <section id="work" className={styles.work} aria-labelledby="work-title">
    <div className={styles.heading}>
      <h2 id="work-title">Selected collaborations.</h2>
      <p>Based in Poland. Working worldwide.</p>
    </div>
    <Collaborations items={featured} />
    <details>
      <summary>
        More collaborations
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
      <Collaborations items={more} />
    </details>
  </section>
);
