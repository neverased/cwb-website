import { createOgImage } from "@/lib/og";

export const dynamic = "force-static";
export function GET() {
  return createOgImage({
    eyebrow: "Technical Lead",
    title: "Find the risks in your",
    accent: "software and fix them.",
    summary:
      "I audit systems, automate testing and help teams ship software and AI they can trust.",
    terminalPath: "cwb://home",
  });
}
