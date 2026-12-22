---
name: "Wojciech Bajer Consulting"
description: "Signal: a personal technical consulting practice, with graphite surfaces, turquoise signals and purposeful motion."
colors:
  page-background: "#0b0f10"
  page-background-soft: "#101617"
  page-foreground: "#edf2ef"
  surface-panel: "#111819"
  surface-panel-strong: "#192223"
  surface-ink: "#080c0d"
  accent: "#00e5e5"
  accent-hover: "#7ff2f2"
  action-ink: "#080c0d"
  accent-soft: "#80e7e7"
  accent-warning: "#f4b394"
  text-muted: "#adb9bc"
  text-subtle: "#8f9fa3"
  border-brand: "#293a3d"
  rule-soft: "#283438"
  rule-strong: "#526c70"
  logo-light: "#e8ede8"
  sheet: "#e8ede8"
  sheet-link: "#145356"
  sheet-muted: "#345354"
  sheet-rule: "#a9b8b8"
  trace-line: "#385257"
  brand-navy: "#172572"
  brand-magenta: "#a02483"
  print-accent: "#006b70"
  print-tint: "#e6f6f7"
  print-muted: "#59666b"
  print-rule: "#d4e0e2"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2.375rem, 4.55vw, 4.4rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.25rem, 1.58vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: "-0.016em"
  display-mobile:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.625rem, 8vw, 4.35rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.05em"
  title-output:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2.25rem, 3.8vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title-output-mobile:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.05
  title-process:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.375rem, 1.85vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title-compact:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  quote-display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(3rem, 5.4vw, 4.95rem)"
    lineHeight: 1.06
  quote-heading:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.2rem, 2.6vw, 2.65rem)"
    lineHeight: 1.12
  quote-display-mobile:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2.65rem, 8.4vw, 3rem)"
    lineHeight: 1.06
  contact-email:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.875rem)"
    lineHeight: 1.4
  lead:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.125rem, 1.35vw, 1.3125rem)"
    lineHeight: 1.53
  lead-mobile:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.53
  supporting:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.9375rem"
    lineHeight: 1.75
  small:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.6
  compact:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.8125rem"
    lineHeight: 1.55
  step-label:
    fontFamily: "Fira Code, ui-monospace, monospace"
    fontSize: "0.9375rem"
    lineHeight: 1.8
    letterSpacing: "0"
  label:
    fontFamily: "Fira Code, ui-monospace, monospace"
    fontSize: "0.75rem"
    lineHeight: 1.6
    letterSpacing: "0.08em"
  metadata:
    fontFamily: "Fira Code, ui-monospace, monospace"
    fontSize: "0.6875rem"
    lineHeight: 1.6
rounded:
  control: "0.2rem"
  field: "0.25rem"
  portrait: "0.4rem"
  panel: "0.5rem"
  quote-panel: "0.35rem"
  lanyard-clip-edge: "0.15rem"
  lanyard-clip: "0.65rem"
  lanyard-card: "0.9375rem"
spacing:
  section-gap: "clamp(3rem, 6vw, 6.25rem)"
  page-x: "min(6.5vw, 6.25rem)"
  mobile-x: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.action-ink}"
    typography: "{typography.supporting}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.2rem"
    height: "3.25rem"
  button-secondary:
    textColor: "{colors.page-foreground}"
    typography: "{typography.small}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.2rem"
    height: "3rem"
  input:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.page-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0.75rem"
    height: "48px"
  navigation:
    textColor: "{colors.text-muted}"
    typography: "{typography.supporting}"
    height: "44px"
  service-panel:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.page-foreground}"
    padding: "0 1.25rem"
  service-choice:
    textColor: "{colors.page-foreground}"
    typography: "{typography.title}"
    padding: "0.75rem 0"
    height: "4.75rem"
  example-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.page-background}"
    typography: "{typography.title-output}"
    padding: "clamp(1.625rem, 3vw, 3rem)"
  process-stage:
    textColor: "{colors.page-foreground}"
    typography: "{typography.title-process}"
---

# Design System: Wojciech Bajer Consulting

## Overview

**Creative North Star: "Signal"**

The public pages follow the [13 December 2026 audit](docs/design/2026-12-13-audit.md). The homepage uses option A, the examples use B and the personal profile uses C. Keep the graphite palette and original marks from October. PRODUCT.md defines the audiences, business and evidence needed for public claims.

Wojciech is the visible, accountable specialist. Preserve graphite, muted turquoise, Space Grotesk hierarchy, Fira Code metadata, the original Consulting Wojciech Bajer logo and the real portrait. The interface communicates technical precision through thin connections, clear outcomes and deliberate timing. Body copy speaks to founders and product teams in plain language.

Use the supplied logo in the shared header and footer, quotes, PDF and sharing images. The compact original symbol belongs in the mobile header and footer, favicon and physical ID card. Never substitute typed initials for the artwork. The supplied PNGs in public/ remain the source of truth; public/brand/ contains lossless crops with transparent exterior margins removed. Keep the original cyan, navy and magenta unchanged. On paper and in PDFs use the positive version with navy lettering.

The public shell tops out at 1536px. Side padding is `min(6.5vw, 6.25rem)`, then 5vw up to 1050px, 20px up to 720px and 16px up to 370px. Section padding scales from 3rem to 6.25rem. Visitors choose a service before seeing selected project results. The homepage also links to sample documents, the process, notes and contact.

**Key Characteristics:**
- A visible, accountable specialist with a real portrait and direct contact.
- Graphite surfaces, muted turquoise connections and thin structural rules.
- Space Grotesk hierarchy with Fira Code reserved for short metadata.
- One service decision interface and a process that ends in useful artifacts.
- Finite motion, static fallbacks and native navigation.

## Colors

The palette carries technical precision through quiet graphite surfaces and restrained turquoise signals. Normative color values are in the frontmatter; preserve authentic asset colors.

### Primary
- **Brand Turquoise** (#00e5e5): selected choices, primary actions, focus and signal arrival.
- **Turquoise Hover** (#7ff2f2): a lighter interaction state for the primary action.

### Secondary
- **Soft Turquoise** (#80e7e7): large highlighted headings, links and supporting text on dark surfaces.
- **Warm Warning** (#f4b394): validation and failure feedback, never decorative urgency.

### Neutral
- **Graphite** (#0b0f10): the page background and darker ink surface.
- **Panel Graphite** (#111819, #192223): tonal separation for panels and their stronger state.
- **Foreground** (#edf2ef): headings and essential copy.
- **Muted and Subtle Text** (#adb9bc, #8f9fa3): descriptive text and short metadata.
- **Structural Rules** (#283438, #526c70): quiet borders and stronger boundaries between meaningful controls.
- **Logo Light** (#e8ede8) gives original dark marks room on a shared surface. The same tone is used for work samples with dark text, teal links (#145356) and a darker focus outline.

The base is graphite #0b0f10. Panels step up to #111819 or #192223. Turquoise #00e5e5 marks selection, action and a signal arriving at its outcome. Use quiet 1px rules and occasional small corner markers. Controls are almost square with a 0.2rem radius. Large decorative glass pills, thick neon outlines and unrelated purple gradients are outside this direction.

Logo surfaces must preserve each original mark's contrast and proportions. Group compatible logos on shared dark or light surfaces rather than alternating nine separate high-contrast tiles. Optical sizing may vary by mark. Do not invent monochrome variants or scope-of-work claims.

**The Authentic Mark Rule.** Original artwork, partner logos and credibility marks retain their colors and proportions; never invent monochrome variants to match the interface.

## Typography

**Display Font:** Space Grotesk (with sans-serif fallback)
**Body Font:** Space Grotesk (with sans-serif fallback)
**Label/Mono Font:** Fira Code (with ui-monospace, monospace fallback)

**Character:** Large, readable personal statements lead the composition. Mono supplies short technical context without making the visitor decode a terminal.

### Hierarchy

- The homepage opens with “Find the risks in your software” followed by “and fix them.” in soft turquoise (#80e7e7). Use the display scale above and switch to display-mobile at 830px. Keep the closing phrase together when space allows.
- Major section headings use `clamp(2.25rem, 4.2vw, 4rem)`. Service choices use 1.25–1.5rem. A sample document has its own 2.25–3.5rem heading, reduced to 2rem on phones.
- Start body text at 1rem with a line height of 1.6 and a measure of about 40–60 characters. Introductory copy is 1.125–1.3125rem on desktop and 1.0625rem on phones. Use 0.875–0.9375rem for supporting information.
- For the compact hero (up to 370px wide or up to 670 × 740px), use 1.1875rem service choices, a 1rem introduction and 0.8125rem for the consultant role and short specialty lists. Keep interactive targets at least 44px tall.
- Fira Code is reserved for step numbers, short labels, publication dates and code. Essential instructions use the body face and remain visible while typing.

**The Readable Outcome Rule.** Essential copy is visible immediately; animation never controls access to the words. Preserve complete words on narrow phones and keep body lines bounded.

## Elevation

Use thin rules to separate adjacent choices. The light document surface distinguishes an illustrative handover from the dark service description. Keep the physical card shadow (`0 25px 42px -17px #000b`), clip and rounded corners local to the ID card.

## Components

- **Homepage.** The opening statement, consultant identity, three choices and “Talk about your project” belong in the initial document. Use the real photograph for the phone byline and the profile. The wider homepage shows a draggable, reversible ID card beside the text.
- **Service explorer.** Review and AI go directly to their services. Improve my releases opens QA and DevOps. A valid secondary selection adds its own direct link. Label the current specialty with an underline, color and `aria-current`. Retain the eight URLs, `#service-explorer` and the catalog anchors. Back and reload must preserve a valid `?service=` choice. Clearing the choice keeps the brief neutral.
- **Examples.** Use real fragment links and put all eight choices before the documents, with showroom in the specialist disclosure, in reading order. Label each sample “Illustrative example”. Show the context, risk and next step. Describe actual client work only when scope, materials and results are verified.
- **Process.** Show four steps in order, each with a concrete outcome. Use a vertical list at every width. On wide screens the explanation sits to its left.
- **Collaborations.** Lead with the regression result at efectivo, production delivery at Lexense and the audit remit at Human Group. Keep the main facts visible before expanding role details. Follow with Dolby on graphite and Polestar and Volvo Cars on light surfaces.
- **Contact.** Keep email visible. The header, main actions and footer retain an explicit choice on the homepage and the service being read on a detail page. The visitor can still change it. Place the closing invitation after service questions and before related services.
- **Brand sizing.** The full header logo is at most 242px at the default font size. At 720px and below, the header and footer use the original 88px symbol. The narrowest header allows 68px. Keep the 44px link target, original proportions and the full positive logo in print.
- **Navigation.** Collapse when the available header width is at most 64rem. Use native disclosures, keyboard access, Escape, outside click and a functional menu without JavaScript. If the logo and contact button no longer fit, keep contact in the menu.
- **Notes.** Distinguish dated publications from suggested questions. Preserve the author's wording and technical caveats. Use a supplied cover before any note-specific diagram. Keep the section index usable without JavaScript.
- **Credibility and private quotes.** Preserve factual claims, certificate destinations, legal content and private-client behavior.

### Buttons and fields

Primary actions use solid turquoise, dark text, a 0.2rem corner and a minimum height of 3.25rem. Secondary text links and navigation targets have a minimum height of 44px. Inline links inside prose follow their text line. Use 1rem form text, a 0.25rem field radius and inputs at least 48px high.

Keep labels and hints visible. Pair inline errors with the affected controls. Preserve the draft after failed requests and refresh the single-use check. Offer email when JavaScript or the protected form is unavailable.

For white quote/PDF surfaces, use dark teal #006b70 for text and pale cyan #e6f6f7 for emphasis. Use the original positive logo, not a filtered negative image. Existing quote panel corners remain 0.35rem.

### Motion contract

- Show the opening text immediately. The short line drawing behind the static ID is decorative. The process and document examples require no animation to read.
- A 180–260ms color or arrow transition can clarify an interaction. Keep the target stationary and the keyboard focus visible.
- Respect live `prefers-reduced-motion` and a visitor’s tab-level pause. Keep the card’s own pause independent of the global switch.
- Start the WebGL scene when the card is visible and motion is enabled. Show “Pause card” once the scene is ready. The static card remains usable on a failed or stalled request. Allow keyboard flipping, release GPU resources and suspend rendering offscreen.
- Keep visible words in the accessible name of every motion control. Use status text for states in which an action is unavailable.

### Responsive and verification requirements

Use one column up to 830px. Show the small portrait byline and load the card textures only when the visitor opens the card. Closing the card returns focus to the control below the portrait. At the default text size, fit all three choices and the first contact action in 320 × 640, 375 × 667 and 390 × 844. At larger text sizes let the content wrap and scroll vertically. Keep the full set of actions accessible.

Before delivery verify 320/390/768/1024/1440px, initial and live reduced motion, global/local pause interaction, no-JavaScript content and routes, query/deep links, Back/Forward, service-to-contact selection and Lanyard fallback. Check semantic headings, contrast and real rendering, then lint, typecheck, relevant regressions and the standalone build. Physical-device performance remains a separate claim requiring measurement.

## Do's and Don'ts

### Do:
- **Do** preserve graphite, muted turquoise, the original Consulting Wojciech Bajer logo, the real portrait and the accountable operator.
- **Do** state outcomes in plain language before technical detail.
- **Do** keep direct email visible and preserve the protected form's routes and recovery.
- **Do** retain original partner marks and add case studies only with verified scope, materials and results.
- **Do** treat process numbers as a real ordered sequence, not decorative section markers.
- **Do** make motion finite and honor live reduced motion.
- **Do** verify keyboard access, no-JavaScript content, mobile layouts and real rendering before delivery.

### Don't:
- **Don't** use generic agency polish, bloated SaaS landing-page patterns, vague innovation language or decorative case-study theater.
- **Don't** make portfolio design feel more interested in presentation than problem solving.
- **Don't** make the site feel like a large anonymous consultancy or bury the operator behind abstract company language.
- **Don't** use costume hacking copy that obscures the service offer, or jargon-first copy that a non-technical buyer has to decode.
- **Don't** use AI-consultancy hype language such as revolutionize, unlock, supercharge or 10x.
- **Don't** add decorative glass pills, thick neon outlines, unrelated purple gradients or invented performance claims.
- **Don't** add endless background sweeps, text scrambling, pointer replacement, a boot screen or a second dominant shader.
- **Don't** change legal claims, credibility links or private-client behavior as a visual side effect.
