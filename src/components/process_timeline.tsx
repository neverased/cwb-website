import { processFlow } from "@/static/siteContent";

import styles from "./process_timeline.module.css";

export function ProcessTimeline({ detailed = false }: { detailed?: boolean }) {
  const Heading = detailed ? "h2" : "h3";
  return (
    <ol id="steps" className={styles.timeline} role="list">
      {processFlow.map(({ step, title, summary, detail, output }) => (
        <li key={step}>
          <span aria-hidden="true">{step}</span>
          <div>
            <Heading>{title}</Heading>
            <p>{detailed ? detail : summary}</p>
            {detailed && <strong>{output}</strong>}
          </div>
        </li>
      ))}
    </ol>
  );
}
