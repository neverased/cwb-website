"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { reportSiteLink } from "@/lib/site_interactions";

const STORAGE_KEY = "cwb-motion-paused";
const MotionContext = createContext({
  enabled: false,
  ready: false,
  reduced: true,
  paused: false,
  toggle: () => {},
});

export const useSiteMotion = () => useContext(MotionContext);

// Public pages keep their server-rendered content. Motion is an enhancement
// that starts only after both browser and visitor preferences are known.
export const SiteMotion = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    try {
      setPaused(sessionStorage.getItem(STORAGE_KEY) === "true");
    } catch {
      // Motion still works when browser storage is unavailable.
    }
    setReady(true);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const toggle = useCallback(() => {
    setPaused((previous) => {
      const next = !previous;
      try {
        sessionStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // A pause does not depend on persisting the preference.
      }
      return next;
    });
  }, []);
  const enabled = ready && !reduced && !paused;
  const value = useMemo(
    () => ({ enabled, ready, reduced, paused, toggle }),
    [enabled, ready, reduced, paused, toggle],
  );

  return (
    <MotionContext value={value}>
      <div
        className={className}
        onClickCapture={(event) => reportSiteLink(event.target)}
        data-site-motion={enabled ? "enabled" : "paused"}
      >
        {children}
      </div>
    </MotionContext>
  );
};

export const MotionToggle = () => {
  const { enabled, ready, reduced, toggle } = useSiteMotion();
  const label = reduced
    ? "Motion limited by your device setting"
    : enabled
      ? "Pause motion"
      : "Resume motion";

  return (
    <button
      className="motion-toggle"
      type="button"
      hidden={!ready}
      disabled={reduced}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <svg
        viewBox="0 0 20 20"
        width="18"
        height="18"
        fill="none"
        aria-hidden="true"
      >
        {enabled ? (
          <path d="M7 5v10M13 5v10" stroke="currentColor" strokeWidth="1.5" />
        ) : (
          <path d="m7 4 8 6-8 6V4Z" stroke="currentColor" strokeWidth="1.5" />
        )}
      </svg>
      <span>Motion</span>
    </button>
  );
};
