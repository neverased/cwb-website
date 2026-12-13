"use client";

import {
  type FormEvent,
  type SyntheticEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { Arrow } from "@/components/arrow";
import { contactEmailIssue } from "@/lib/contact_email";
import { CONTACT_EMAIL } from "@/lib/seo";
import { type ServiceId } from "@/lib/services";
import { reportBriefAccepted } from "@/lib/site_interactions";
import { services } from "@/static/siteContent";

import styles from "./contact_panel.module.css";

const CONTACT_FEEDBACK = {
  sent: {
    title: "Message sent.",
    text: "I received your inquiry and will reply directly by email.",
  },
  invalid: {
    title: "Check the form.",
    text: "Review your details and answer the new human check, then try again. Your message is still here.",
  },
  error: {
    title: "Message not sent.",
    text: "Your message is still here. Try again, or send it by direct email.",
  },
} as const;

interface ContactBootstrap {
  challenge_first: number;
  challenge_prompt: string;
  challenge_second: number;
  issued_at: number;
  nonce: string;
  token: string;
}

type BootstrapState =
  | { status: "loading" }
  | { status: "ready"; data: ContactBootstrap }
  | { status: "unavailable" };

type ContactStatus = keyof typeof CONTACT_FEEDBACK;

interface ContactResponse {
  status: ContactStatus;
}

const isContactBootstrap = (value: unknown): value is ContactBootstrap => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.nonce === "string" &&
    typeof candidate.issued_at === "number" &&
    typeof candidate.token === "string" &&
    typeof candidate.challenge_prompt === "string" &&
    typeof candidate.challenge_first === "number" &&
    typeof candidate.challenge_second === "number"
  );
};

const isContactStatus = (value: string | null): value is ContactStatus => {
  return value === "sent" || value === "invalid" || value === "error";
};

const isContactResponse = (value: unknown): value is ContactResponse => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.status === "string" && isContactStatus(candidate.status)
  );
};

const fetchContactBootstrap = async (
  signal?: AbortSignal,
): Promise<ContactBootstrap> => {
  const response = await fetch("/api/contact/bootstrap/", {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error("bootstrap request failed");
  }

  const payload: unknown = await response.json();

  if (!isContactBootstrap(payload)) {
    throw new Error("invalid bootstrap payload");
  }

  return payload;
};

export const DirectEmail = () => {
  const [copyStatus, setCopyStatus] = useState("");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the email address above to copy it.");
    }
  };

  return (
    <aside aria-label="Direct email">
      <a className={styles.email} href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL}
        <Arrow direction="up-right" size={22} />
      </a>
      <button className={styles.copyButton} type="button" onClick={copyEmail}>
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="9" y="9" width="11" height="12" rx="1" />
          <path d="M6 15H3V3h11v3" />
        </svg>
        Copy email
      </button>
      <span className={styles.copyStatus} role="status">
        {copyStatus}
      </span>
    </aside>
  );
};

const EMAIL_ERRORS = {
  format: "Enter an email address like name@example.com.",
  dots: "Remove leading, trailing or repeated dots from the part before @.",
  length: "Use a shorter address. The part before @ can be up to 64 bytes.",
};

const useFieldError = (message: string, hintId?: string) => {
  const id = useId();
  const [error, setError] = useState("");
  const validate = (
    event: SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.currentTarget;
    const value = field.value.trim();
    // The server trims required fields. Native required accepts whitespace.
    let detail = field.value && !value ? message : "";
    if (field.type === "email" && value) {
      const issue = contactEmailIssue(value);
      if (issue) detail = EMAIL_ERRORS[issue];
    }
    field.setCustomValidity(detail);
    if (event.type !== "input" || error)
      setError(field.validity.valid ? "" : detail || message);
  };

  return {
    props: {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error
        ? [id, hintId].filter(Boolean).join(" ")
        : hintId,
      onBlur: validate,
      onInvalid: validate,
      onInput: validate,
    },
    error: error && (
      <span className={styles.fieldError} id={id}>
        {error}
      </span>
    ),
  };
};

interface ContactPanelProps {
  className?: string;
  initialService?: ServiceId;
}

export const ContactPanel = ({
  className,
  initialService,
}: ContactPanelProps) => {
  const [contactStatus, setContactStatus] = useState<ContactStatus | null>(
    null,
  );
  const [bootstrapState, setBootstrapState] = useState<BootstrapState>({
    status: "loading",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [retry, setRetry] = useState(0);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const challengeRef = useRef<HTMLDivElement>(null);
  const restoreCheckFocus = useRef(false);
  const name = useFieldError("Enter your name.");
  const email = useFieldError(EMAIL_ERRORS.format);
  const message = useFieldError(
    "Write at least 20 characters about your project.",
    "message-guide message-hint",
  );
  const check = useFieldError(
    "Enter the answer to the human check.",
    "challenge-prompt",
  );

  useEffect(() => {
    const status = new URLSearchParams(window.location.search).get("contact");
    if (isContactStatus(status)) setContactStatus(status);
  }, []);

  useEffect(() => {
    if (contactStatus) feedbackRef.current?.focus();
  }, [contactStatus]);

  useEffect(() => {
    if (!restoreCheckFocus.current || bootstrapState.status === "loading")
      return;
    restoreCheckFocus.current = false;
    // The retry button unmounts while loading. Respect a user who moved on.
    const challenge = challengeRef.current;
    if (challenge && document.activeElement?.contains(challenge)) {
      challenge.querySelector<HTMLElement>("input, button")?.focus();
    }
  }, [bootstrapState.status]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    let active = true;
    setBootstrapState({ status: "loading" });
    void fetchContactBootstrap(controller.signal)
      .then((data) => {
        if (active) setBootstrapState({ status: "ready", data });
      })
      .catch(() => {
        if (active) setBootstrapState({ status: "unavailable" });
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [retry]);

  const ready = bootstrapState.status === "ready";
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ready || isSubmitting) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    setContactStatus(null);
    setIsSubmitting(true);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      const payload: unknown = await response.json();
      if (
        !isContactResponse(payload) ||
        (payload.status === "sent" && !response.ok)
      ) {
        throw new Error("invalid contact response");
      }
      setContactStatus(payload.status);
      if (payload.status === "sent") {
        form.reset();
        reportBriefAccepted(body.get("scope"));
      }
    } catch {
      setContactStatus("error");
    } finally {
      // A nonce is single-use. Keep the message, but request a fresh challenge.
      const answer = form.elements.namedItem("challenge_answer");
      if (answer instanceof HTMLInputElement) answer.value = "";
      setBootstrapState({ status: "loading" });
      setIsSubmitting(false);
      setRetry((value) => value + 1);
    }
  };

  return (
    <div className={[styles.formPanel, className].filter(Boolean).join(" ")}>
      <h2 id="brief-title">Send a brief</h2>
      <p className={styles.requiredHint}>
        All fields are required unless marked optional.
      </p>
      <div aria-live="polite" aria-atomic="true">
        {contactStatus && (
          <div
            ref={feedbackRef}
            tabIndex={-1}
            role="group"
            aria-labelledby="brief-status"
            aria-describedby="brief-recovery"
            className={[
              styles.statusBanner,
              contactStatus === "sent" ? styles.success : styles.error,
            ].join(" ")}
          >
            <strong id="brief-status">
              {CONTACT_FEEDBACK[contactStatus].title}
            </strong>
            <p id="brief-recovery">{CONTACT_FEEDBACK[contactStatus].text}</p>
          </div>
        )}
      </div>
      <noscript>
        <p className={styles.statusBanner}>
          The form needs JavaScript. Please email me directly.
        </p>
      </noscript>
      <form
        action="/api/contact/"
        method="post"
        onSubmit={handleSubmit}
        aria-labelledby="brief-title"
        aria-busy={isSubmitting}
      >
        {ready && (
          <>
            <input
              type="hidden"
              name="contact_nonce"
              value={bootstrapState.data.nonce}
            />
            <input
              type="hidden"
              name="contact_issued_at"
              value={bootstrapState.data.issued_at}
            />
            <input
              type="hidden"
              name="contact_token"
              value={bootstrapState.data.token}
            />
            <input
              type="hidden"
              name="challenge_first"
              value={bootstrapState.data.challenge_first}
            />
            <input
              type="hidden"
              name="challenge_second"
              value={bootstrapState.data.challenge_second}
            />
          </>
        )}
        <div className={styles.formGrid}>
          <label className={[styles.field, styles.full].join(" ")}>
            Service (optional)
            <select
              name="scope"
              defaultValue={initialService ?? ""}
              disabled={isSubmitting}
            >
              <option value="">Not sure yet</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.label}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.field}>
            <label htmlFor="contact-name">Name</label>
            <input
              {...name.props}
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              disabled={isSubmitting}
            />
            {name.error}
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-email">Email</label>
            <input
              {...email.props}
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              pattern=".+@.+[.].+"
              required
              maxLength={160}
              disabled={isSubmitting}
            />
            {email.error}
          </div>
          <div className={[styles.field, styles.full].join(" ")}>
            <label htmlFor="contact-message">
              What would you like help with?
            </label>
            <span className={styles.hint} id="message-guide">
              Describe your goal, what’s in the way and any deadline.
            </span>
            <textarea
              {...message.props}
              id="contact-message"
              name="message"
              required
              minLength={20}
              maxLength={5000}
              rows={4}
              disabled={isSubmitting}
            />
            {message.error}
            <span className={styles.hint} id="message-hint">
              20–5,000 characters. Leave out passwords and sensitive data.
            </span>
          </div>
          <div
            ref={challengeRef}
            className={[styles.challenge, styles.full].join(" ")}
          >
            {ready ? (
              <label className={styles.field}>
                Human check.{" "}
                <span id="challenge-prompt">
                  {bootstrapState.data.challenge_prompt}
                </span>
                <input
                  {...check.props}
                  type="text"
                  name="challenge_answer"
                  autoComplete="off"
                  inputMode="numeric"
                  maxLength={12}
                  required
                  disabled={isSubmitting}
                  aria-label="Human check"
                />
                {check.error}
              </label>
            ) : (
              <div role="status" className={styles.hint}>
                {bootstrapState.status === "loading" ? (
                  "Preparing the secure form…"
                ) : (
                  <>
                    <p>
                      The form couldn’t connect. Your details are still here.
                    </p>
                    <button
                      className={styles.retryButton}
                      type="button"
                      onClick={() => {
                        restoreCheckFocus.current = true;
                        setRetry((value) => value + 1);
                      }}
                    >
                      Try connecting again
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
          <div className={styles.formTrap} aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
            <label>
              Company
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="organization"
              />
            </label>
            <label>
              Full name confirm
              <input
                type="text"
                name="full_name_confirm"
                tabIndex={-1}
                autoComplete="name"
              />
            </label>
          </div>
        </div>
        <div className={styles.formFooter}>
          <button
            className="button"
            type="submit"
            disabled={!ready || isSubmitting}
          >
            {isSubmitting ? "Sending…" : "Send brief"} <Arrow size={18} />
          </button>
          <p className={styles.hint}>
            I use your details to reply to your inquiry.
          </p>
        </div>
      </form>
    </div>
  );
};
