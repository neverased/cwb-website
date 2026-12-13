import "./globals.css";

import type { Metadata, Viewport } from "next";

import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

import { typefaces } from "./fonts";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0f10",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [
    {
      name: PERSON_NAME,
      url: SITE_URL,
    },
  ],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={typefaces}>{children}</body>
    </html>
  );
}
