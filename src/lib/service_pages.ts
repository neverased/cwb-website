import { type ServiceId, serviceSlugs } from "@/lib/services";
import { serviceDetails } from "@/static/siteContent";

export { servicePath } from "@/lib/services";

export const servicePages = serviceDetails.map((detail) => ({
  ...detail,
  slug: serviceSlugs[detail.id],
}));

export const findServicePage = (slug: string) =>
  servicePages.find((page) => page.slug === slug);

export const servicePageById = (id: ServiceId) =>
  servicePages.find((page) => page.id === id)!;
