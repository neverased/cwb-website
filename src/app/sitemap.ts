import type { MetadataRoute } from "next";

import { getPostSitemapEntries } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";
import { servicePages, servicePath } from "@/lib/service_pages";

export const dynamic = "force-dynamic";

const ROUTES = [
  "/",
  "/profile/",
  "/services/",
  "/process/",
  "/notes/",
  "/contact/",
  ...servicePages.map(({ id }) => servicePath(id)),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPostSitemapEntries();
  return [
    ...ROUTES.map((path) => ({ url: absoluteUrl(path) })),
    // Only the CMS tracks when a published page actually changed.
    ...posts.map((post) => ({
      url: absoluteUrl(`/notes/${post.slug}/`),
      lastModified: new Date(post.updatedAt),
    })),
  ];
}
