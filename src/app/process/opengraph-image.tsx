import { createOgImage, OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "Wojciech Bajer process page";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "Process",
    title: "From the first question to handover.",
    summary:
      "How we identify risks, agree on priorities and verify the changes together.",
    terminalPath: "cwb://profile/process",
  });
}
