"use client";

import { useEffect, useRef, useState } from "react";

export function NotesContents({
  sections,
}: {
  sections: { id: string; label: string }[];
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 831px)");
    const setOpen = () => {
      if (details.current) details.current.open = wide.matches;
    };
    const readHash = () => setHash(window.location.hash);
    setOpen();
    readHash();
    wide.addEventListener("change", setOpen);
    window.addEventListener("hashchange", readHash);
    return () => {
      wide.removeEventListener("change", setOpen);
      window.removeEventListener("hashchange", readHash);
    };
  }, []);

  return (
    <nav aria-label="On this page">
      <details ref={details}>
        <summary>On this page</summary>
        <ol>
          {sections.map(({ id, label }, index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={hash === `#${id}` ? "location" : undefined}
              >
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
