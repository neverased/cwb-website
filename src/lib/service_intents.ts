import { findService, type ServiceId } from "@/lib/services";
import {
  type ExplorerChoice,
  primaryChoices,
  serviceIntents,
} from "@/static/siteContent";

export { serviceIntents };

export function explorerChoices(
  selected?: ServiceId,
): readonly ExplorerChoice[] {
  const service = findService(selected);
  if (
    !service ||
    primaryChoices.some(({ serviceIds }) => serviceIds.includes(service.id))
  ) {
    return primaryChoices;
  }
  return [
    ...primaryChoices,
    {
      id: service.id,
      label: service.label,
      summary: "Selected service",
      serviceIds: [service.id],
    },
  ];
}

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
