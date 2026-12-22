import { createOgImage, OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "Wojciech Bajer profile page";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "Profile",
    title: "Technical Lead & QA Automation Architect",
    summary:
      "My work in QA leadership, CI/CD and building a legal AI product from concept to production.",
    terminalPath: "cwb://profile/about",
  });
}
