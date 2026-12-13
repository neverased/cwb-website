import { Fira_Code, Space_Grotesk } from "next/font/google";

const fira_code = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  preload: false,
  display: "swap",
});

const space_grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const typefaces = `${fira_code.variable} ${space_grotesk.variable}`;
export const displayFont = space_grotesk.className;
