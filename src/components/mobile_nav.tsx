"use client";

import { type ReactNode, useEffect, useRef } from "react";

import styles from "./site_header.module.css";

export const MobileNav = ({ children }: { children: ReactNode }) => {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    // WebKit can blur the summary without a relatedTarget before a link click.
    // Close only on a confirmed outside target, or after the link receives its click.
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target) &&
        menu.current
      ) {
        menu.current.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <details
      className={styles.mobileMenu}
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          trigger.current?.focus();
        }
      }}
      onClick={(event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("a") &&
          menu.current
        )
          menu.current.open = false;
      }}
    >
      <summary ref={trigger} aria-label="Menu">
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M3 8h18" />
          <path d="M3 16h18" />
        </svg>
      </summary>
      <nav aria-label="Mobile">{children}</nav>
    </details>
  );
};
