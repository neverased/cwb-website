import { createOgImage, OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "Wojciech Bajer contact page";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "Contact",
    title: "What’s blocking your team?",
    summary:
      "Tell me what’s going wrong and when you need a decision. A few sentences are enough.",
    terminalPath: "cwb://profile/contact",
  });
}
