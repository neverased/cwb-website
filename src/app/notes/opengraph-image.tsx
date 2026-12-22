import { createOgImage, OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "Wojciech Bajer notes";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "Notes",
    title: "Engineering notes from the field.",
    summary:
      "How I test releases, check AI citations and review systems before a handover.",
    terminalPath: "cwb://profile/notes",
  });
}
