import { services } from "@/static/siteContent";

export type Service = (typeof services)[number];
export type ServiceId = Service["id"];

export const findService = (id: string | null | undefined) =>
  services.find((service) => service.id === id);

export const contactHref = (id?: ServiceId) =>
  id ? `/contact/?service=${id}` : "/contact/";

export const serviceSlugs = {
  qa: "qa-automation",
  devops: "devops-ci-cd",
  multimedia: "multimedia-consulting",
  software: "software-engineering",
  architecture: "software-architecture",
  audits: "technical-audits",
  fractional: "fractional-cto",
  ai: "ai-llm-engineering",
} as const satisfies Record<ServiceId, string>;

export const servicePath = (id: ServiceId) => `/services/${serviceSlugs[id]}/`;
