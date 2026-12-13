import { findService, type ServiceId } from "@/lib/services";

type ServiceIntent = {
  id: "review" | "build" | "direction";
  label: string;
  summary: string;
  description: string;
  serviceIds: readonly ServiceId[];
};

export const serviceIntents: readonly ServiceIntent[] = [
  {
    id: "review",
    description:
      "Find out why releases keep slipping or how a proposed change will affect your system.",
    label: "Review a system",
    summary: "Technical audits and architecture",
    serviceIds: ["audits", "architecture"],
  },
  {
    id: "build",
    description:
      "Connect two systems, prepare a live experience or evaluate a new AI feature.",
    label: "Build a product",
    summary: "Software, multimedia and AI",
    serviceIds: ["software", "multimedia", "ai"],
  },
  {
    id: "direction",
    description:
      "Bring a technical lead into recurring decisions about the product and team.",
    label: "Get technical direction",
    summary: "Fractional CTO support",
    serviceIds: ["fractional"],
  },
];

export const serviceOrder = serviceIntents.flatMap(
  ({ serviceIds }) => serviceIds,
);

export function resolveServiceIntent(
  value: string | string[] | null | undefined,
) {
  const values = Array.isArray(value) ? value : [value];
  const service = values.length === 1 ? findService(values[0]) : undefined;
  if (!service) return;
  const intent = serviceIntents.find(({ serviceIds }) =>
    serviceIds.includes(service.id),
  );
  if (intent) return { service, intent };
}

export const serviceSelectionUrl = (currentHref: string, id: ServiceId) => {
  const url = new URL(currentHref);
  url.searchParams.set("service", id);
  url.hash = "service-explorer";
  return url;
};
