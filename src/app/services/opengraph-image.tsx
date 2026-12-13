import { createOgImage, OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE } from "@/lib/og";
import { SERVICES_DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "Technical consulting services by Wojciech Bajer";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "Services",
    title: "Technical consulting services",
    summary: SERVICES_DESCRIPTION,
    terminalPath: "cwb://services",
  });
}
