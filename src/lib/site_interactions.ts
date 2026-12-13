import { services } from "@/static/siteContent";

import { findService, servicePath } from "./services";

type Action =
  | "brief_accepted"
  | "start_contact"
  | "home_service_select"
  | "article_to_service"
  | "email_link";

function sourcePage() {
  const { pathname } = window.location;
  if (pathname === "/") return "home";
  if (pathname === "/contact/") return "contact";
  if (/^\/services\/[^/]+\/$/.test(pathname)) return "service";
  if (/^\/notes\/[^/]+\/$/.test(pathname)) return "article";
  return "other";
}

// Only fixed categories leave this module. No network, storage or identifier.
function announce(action: Action, scope: unknown) {
  const service =
    typeof scope === "string" ? findService(scope)?.id : undefined;
  const detail = { action, source: sourcePage(), service: service ?? null };
  window.dispatchEvent(new CustomEvent("cwb:interaction", { detail }));
}

export function reportBriefAccepted(scope: FormDataEntryValue | null) {
  announce("brief_accepted", scope);
}

export function reportSiteLink(target: EventTarget) {
  if (!(target instanceof Element)) return;
  const link = target.closest("a");
  if (!link) return;
  if (link.protocol === "mailto:") {
    announce("email_link", null);
    return;
  }
  if (link.origin !== window.location.origin) return;
  if (link.pathname === "/contact/" && sourcePage() !== "contact") {
    announce("start_contact", new URLSearchParams(link.search).get("service"));
    return;
  }
  const service = services.find(({ id }) => servicePath(id) === link.pathname);
  if (!service) return;
  if (sourcePage() === "home" && link.closest("#service-explorer"))
    announce("home_service_select", service.id);
  if (sourcePage() === "article") announce("article_to_service", service.id);
}
