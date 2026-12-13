"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./profile_lanyard.module.css";
import { useSiteMotion } from "./site_motion";

type Lanyard = typeof import("./lanyard/lanyard").default;
export type CardView = "desktop" | "closed" | "open";

export const ProfileLanyard = ({
  view,
  onClose,
}: {
  view: CardView;
  onClose: () => void;
}) => {
  const { enabled, ready: preferencesReady, reduced } = useSiteMotion();
  const [Scene, setScene] = useState<Lanyard>();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [failure, setFailure] = useState<"error" | "timeout">();
  // Only request the back on the first flip. Keep it painted while turning back.
  const [side, setSide] = useState<"front" | "back">();
  const flipped = side === "back";
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  // Loading can only finish on a visible frame. Once ready, the scene handles
  // suspension itself so scrolling away doesn't restart the introduction.
  const active =
    view !== "closed" && enabled && !paused && !failure && (visible || ready);
  const interactive = active && ready;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (view !== "open") return;
    stage.current?.focus({ preventScroll: true });
    stage.current?.scrollIntoView({ block: "center" });
  }, [view]);

  useEffect(() => {
    if (!active) {
      setReady(false);
      return;
    }
    if (Scene) return;
    let cancelled = false;
    import("./lanyard/lanyard").then(
      (module) => {
        if (!cancelled) setScene(() => module.default);
      },
      () => {
        if (!cancelled) setFailure("error");
      },
    );
    return () => {
      cancelled = true;
    };
  }, [active, Scene]);

  useEffect(() => {
    if (!active || ready) return;
    // A stalled chunk or texture may never trigger an error. Allow a retry.
    const timer = window.setTimeout(() => {
      setFailure("timeout");
    }, 12_000);
    return () => window.clearTimeout(timer);
  }, [active, ready]);

  const status = reduced
    ? "Reduced motion is on."
    : !enabled
      ? "Site motion is paused."
      : failure
        ? "Card animation is unavailable."
        : "";

  return (
    <figure
      id="profile-card"
      className={styles.figure}
      data-view={view}
      data-card-motion={enabled && !paused && !failure}
    >
      <div
        ref={stage}
        tabIndex={view === "open" ? -1 : undefined}
        className={styles.stage}
        data-lanyard-state={interactive ? "interactive" : "static"}
      >
        <svg
          className={styles.signal}
          viewBox="0 0 600 610"
          fill="none"
          aria-hidden="true"
        >
          <path d="M25 400h75l128-128h115l96-96h125M2 388h89l128-128h116l95-95h140M52 376h31l128-128h114l96-96h99M68 481h72l124-124h126l58-58h144M0 469h131l124-124h126l58-58h120M35 457h88l124-124h126l58-58h105M97 125h65l70 70h58M385 433h63l59 59h84" />
          <path
            className={styles.trace}
            pathLength="1"
            d="M25 400h75l128-128h115l96-96h125M385 433h63l59 59h84"
          />
          <circle cx="25" cy="400" r="3" />
          <circle cx="564" cy="176" r="3" />
          <circle cx="591" cy="492" r="3" />
        </svg>
        <div className={styles.hanger} hidden={interactive}>
          <div
            className={styles.card}
            data-side={side}
            role="img"
            aria-label={
              flipped
                ? "Consulting Wojciech Bajer, wojciechbajer.com"
                : "Wojciech Bajer, independent technical consultant"
            }
          />
        </div>
        {active && Scene && (
          <div className={styles.scene} inert={!ready} data-ready={ready}>
            <Scene
              frontImage="/lanyard/wojciech-bajer.svg"
              backImage="/lanyard/reverse.svg"
              strapImage="/lanyard/strap.svg"
              cardColor="#111819"
              strapColor="#0b0f10"
              finish="matte"
              metal="silver"
              size={0.7}
              strapLength={0.24}
              strapWidth={0.64}
              damping={0.7}
              breeze={0}
              intro
              onReady={() => setReady(true)}
              onError={() => setFailure("error")}
            />
          </div>
        )}
      </div>
      <figcaption className={styles.caption}>
        {preferencesReady && (
          <>
            {interactive ? (
              <span>Drag to move · Click to flip</span>
            ) : (
              <button
                type="button"
                className={styles.flip}
                aria-pressed={flipped}
                onClick={() => setSide(flipped ? "front" : "back")}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M4 3v6h6M4 9a8 8 0 1 1 0 6" />
                </svg>
                Flip card
              </button>
            )}
            <span role="status">{status}</span>
            {enabled && failure !== "error" && (
              <button
                type="button"
                className={styles.animate}
                aria-live="polite"
                aria-disabled={active && !ready}
                onClick={() => {
                  if (active && !ready) return;
                  if (flipped) setSide("front");
                  setFailure(undefined);
                  setPaused(interactive);
                }}
              >
                {interactive
                  ? "Pause card"
                  : active
                    ? "Loading card…"
                    : failure === "timeout"
                      ? "Retry card animation"
                      : "Animate card"}
              </button>
            )}
            {view === "open" && (
              <button type="button" onClick={onClose}>
                Close card
              </button>
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
};
