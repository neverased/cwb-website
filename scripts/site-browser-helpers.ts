import assert from "node:assert/strict";

import { chromium, firefox, type Page, webkit } from "playwright";

export const base = new URL(
  process.env.CWB_TEST_URL || "http://127.0.0.1:3100",
);
assert(
  ["127.0.0.1", "localhost", "[::1]"].includes(base.hostname) &&
    ["http:", "https:"].includes(base.protocol),
  "Run the site checks against a local test stack.",
);

export async function launchBrowser() {
  const engine = process.env.CWB_TEST_ENGINE ?? "chromium";
  assert(engine === "chromium" || engine === "firefox" || engine === "webkit");
  const browser = await { chromium, firefox, webkit }[engine].launch({
    channel:
      engine === "chromium"
        ? process.env.CWB_TEST_CHANNEL || undefined
        : undefined,
  });
  console.log(`Testing ${engine} ${browser.version()}`);
  return browser;
}
export const phone = { width: 390, height: 844 };

export async function collectInteractions(page: Page) {
  const events: unknown[] = [];
  await page.exposeFunction("recordSiteInteraction", (detail: unknown) => {
    events.push(detail);
  });
  await page.addInitScript(() => {
    window.addEventListener("cwb:interaction", (event) => {
      const record = Reflect.get(window, "recordSiteInteraction");
      void record((event as CustomEvent).detail);
    });
  });
  return events;
}
