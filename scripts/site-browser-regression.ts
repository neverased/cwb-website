import assert from "node:assert/strict";

import {
  base,
  collectInteractions,
  launchBrowser,
  phone,
} from "./site-browser-helpers";

const routes = {
  qa: "qa-automation",
  devops: "devops-ci-cd",
  audits: "technical-audits",
  architecture: "software-architecture",
  software: "software-engineering",
  multimedia: "multimedia-consulting",
  ai: "ai-llm-engineering",
  fractional: "fractional-cto",
};
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ baseURL: base.href, viewport: phone });
  page.setDefaultTimeout(5000);
  const interactions = await collectInteractions(page);
  const main = page.getByRole("main");
  for (const [id, slug] of Object.entries(routes)) {
    await page.goto(`/services/${slug}/`);
    await main.getByRole("heading", { level: 1 }).waitFor();
    const contacts = page.locator(
      'header a[href^="/contact/"], main a[href^="/contact/"]',
    );
    const hrefs = await contacts.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")),
    );
    assert.ok(hrefs.length >= 3, `Header, opening and final CTA for ${id}`);
    for (const href of hrefs) {
      assert.equal(
        href,
        `/contact/?service=${id}`,
        `Contact link from ${slug}`,
      );
    }
    await main.locator('a[href^="/contact/"]').last().click();
    await page.getByRole("combobox").waitFor();
    assert.equal(await page.getByRole("combobox").inputValue(), id);
    assert.deepEqual(interactions.pop(), {
      action: "start_contact",
      source: "service",
      service: id,
    });
  }
  console.log(
    "PASS: header and both service CTAs preserve the selected brief on all eight routes",
  );

  const cardRequests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/lanyard/")) cardRequests.push(path);
  });
  await page.goto("/");
  const headline = "Find the risks in your software and fix them.";
  assert.equal(
    await main.getByRole("heading", { level: 1 }).textContent(),
    headline,
  );
  const hero = main.getByRole("region", { name: headline });
  const showCard = hero.getByRole("button", { name: "Show 3D card" });
  await showCard.waitFor();
  assert.deepEqual(
    cardRequests,
    [],
    "The phone portrait needs no card textures",
  );
  assert.equal(await hero.locator("canvas").count(), 0);
  const choices = main.getByRole("navigation", { name: "Choose a service" });
  const review = choices.getByText("Review my systems", { exact: true });
  await review.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const reviewBox = await review.boundingBox();
  assert.ok(
    reviewBox && reviewBox.y < 500,
    `Review should be in the first screen (y=${reviewBox?.y})`,
  );
  for (const viewport of [
    phone,
    { width: 375, height: 667 },
    { width: 320, height: 640 },
  ]) {
    await page.setViewportSize(viewport);
    const action = await hero
      .getByRole("link", { name: "Talk about your project" })
      .boundingBox();
    assert.ok(
      action && action.y + action.height <= viewport.height,
      `First CTA should fit at ${viewport.width}px (bottom=${action && action.y + action.height})`,
    );
  }
  await page.setViewportSize(phone);
  const hasWebGL = await page.evaluate(() =>
    Boolean(document.createElement("canvas").getContext("webgl2")),
  );
  const pauseCard = hero.getByRole("button", { name: "Pause card" });
  const unavailable = hero.getByText("Card animation is unavailable.");
  const automaticCard = hasWebGL ? pauseCard : unavailable;
  await showCard.press("Enter");
  await automaticCard.waitFor({ timeout: 15000 });
  const hideCard = hero.getByRole("button", {
    name: hasWebGL ? "Hide 3D card" : "Hide card",
  });
  assert.equal(await hideCard.getAttribute("aria-expanded"), "true");
  await hero.getByRole("button", { name: "Close card" }).click();
  const reopen = hero.getByRole("button", {
    name: hasWebGL ? "Show 3D card" : "Show card",
  });
  await reopen.waitFor();
  assert.ok(
    await reopen.evaluate((button) => document.activeElement === button),
  );
  assert.equal(await hero.locator("canvas").count(), 0);
  assert.ok(!(await hero.getByRole("figure").isVisible()));
  console.log("PASS: the phone card only loads on request and closes cleanly");
  const releases = choices
    .locator("summary")
    .filter({ hasText: "Improve my releases" });
  await choices.getByRole("link", { name: /Check my AI product/ }).click();
  await page.waitForURL("**/services/ai-llm-engineering/");
  assert.deepEqual(interactions.pop(), {
    action: "home_service_select",
    source: "home",
    service: "ai",
  });
  await page.goBack();
  await page.waitForURL("**/?service=ai#service-explorer");
  await choices.getByRole("link", { name: /Check my AI product/ }).waitFor();
  const assertHomeContact = async (target: string) => {
    const links = await page
      .locator('a[href^="/contact/"]')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")));
    assert.ok(links.length >= 4);
    assert.deepEqual(
      [...new Set(links)],
      [target],
      "All home contact links agree on a service",
    );
  };
  await assertHomeContact("/contact/?service=ai");
  await page.reload();
  await choices.getByRole("link", { name: /Check my AI product/ }).waitFor();
  await assertHomeContact("/contact/?service=ai");
  await releases.click();
  await choices.getByRole("link", { name: /QA automation/ }).waitFor();
  await page.waitForURL((url) => !url.searchParams.has("service"));
  await assertHomeContact("/contact/");
  await page.goBack();
  await choices.getByRole("link", { name: /Check my AI product/ }).waitFor();
  await assertHomeContact("/contact/?service=ai");
  for (const id of ["qa", "devops"] as const) {
    await page.goto("/");
    await releases.click();
    await choices.locator('a[href="/services/' + routes[id] + '/"]').click();
    await page.waitForURL("**/services/" + routes[id] + "/");
    await page.goBack();
    await page.waitForURL("**/?service=" + id + "#service-explorer");
    await page.reload();
    await assertHomeContact("/contact/?service=" + id);
    assert.ok(await choices.locator('a[aria-current="true"]').isVisible());
  }
  for (const viewport of [phone, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/?service=qa&utm_source=test");
    if (viewport === phone) {
      const toggle = page.getByLabel("Menu", { exact: true });
      const mobile = page.getByRole("navigation", { name: "Mobile" });
      await toggle.press("Enter");
      await mobile.waitFor();
      await mobile
        .getByRole("link", { name: "Services", exact: true })
        .press("Escape");
      assert.ok(await toggle.evaluate((el) => el === document.activeElement));
      await toggle.click();
      await mobile.waitFor();
      await main.getByRole("link", { name: "Talk about your project" }).focus();
      await mobile.waitFor({ state: "hidden" });
      await toggle.click();
      await mobile.waitFor();
      await page
        .locator("header")
        .first()
        .click({ position: { x: 2, y: 2 } });
      await mobile.waitFor({ state: "hidden" });
      await toggle.click();
    }
    await page
      .getByRole("link", { name: "Selected work", exact: true })
      .click();
    await page.waitForURL((url) => url.hash === "#work");
    const visited = new URL(page.url());
    assert.equal(
      visited.searchParams.get("service"),
      "qa",
      "Work navigation keeps the selected brief",
    );
    assert.equal(visited.searchParams.get("utm_source"), "test");
    await assertHomeContact("/contact/?service=qa");
  }
  await page.setViewportSize(phone);
  await page.goto("/?service=fractional#service-explorer");
  await assertHomeContact("/contact/?service=fractional");
  await choices.locator('a[href="/services/fractional-cto/"]').click();
  await page.waitForURL("**/services/fractional-cto/");
  console.log(
    "PASS: first screen, service selection, deep links, Back, reload and direct CTO route",
  );

  const article = await page.goto(
    "/notes/jellyfin-qnap-hardware-acceleration-rockchip-rkmpp/",
  );
  const contents = main.getByRole("navigation", { name: "On this page" });
  if (article?.status() === 200) {
    await contents.locator("summary").click();
    const firstSection = contents.getByRole("link").first();
    await firstSection.click();
    await page.waitForURL("**/#section-1");
    const multimedia = main
      .locator('article a[href="/services/multimedia-consulting/"]')
      .first();
    assert.ok(
      await multimedia.evaluate((link) =>
        [...link.getClientRects()].some((box) => box.height >= 44),
      ),
      "The article’s service invitation needs a full 44px touch target",
    );
    await multimedia.click();
    await page.waitForURL("**/services/multimedia-consulting/");
    assert.deepEqual(interactions.pop(), {
      action: "article_to_service",
      source: "article",
      service: "multimedia",
    });
    console.log("PASS: note section links and the multimedia link");
  } else {
    assert.equal(article?.status(), 404);
    console.log("SKIP: the Jellyfin note is not published in this CMS");
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const motion = page.getByRole("button", {
    name: "Pause motion",
    exact: true,
  });
  await motion.waitFor();
  const animate = page.getByRole("button", {
    name: "Animate card",
    exact: true,
  });
  assert.ok(!(await showCard.isVisible()));
  await automaticCard.waitFor({ timeout: 15000 });
  if (hasWebGL) {
    const badge = hero.getByRole("button", { name: /Flip ID card/ });
    await badge.press("Enter");
    assert.equal(await badge.getAttribute("aria-pressed"), "true");
    await pauseCard.click();
    await animate.waitFor();
    assert.equal(await hero.locator("canvas").count(), 0);
  }
  const flip = page.getByRole("button", { name: "Flip card", exact: true });
  await flip.press("Enter");
  assert.equal(await flip.getAttribute("aria-pressed"), "true");
  await page
    .getByRole("img", { name: /wojciechbajer\.com/ })
    .evaluate((card) =>
      Promise.all(card.getAnimations().map((animation) => animation.finished)),
    );
  await flip.press("Enter");
  const portrait = page.getByRole("img", {
    name: /independent technical consultant/i,
  });
  assert.match(
    await portrait.evaluate(
      (card) => getComputedStyle(card, "::after").backgroundImage,
    ),
    /reverse\.svg/,
    "Keep the reverse visible until the front rotates into view",
  );
  await motion.click();
  await page.getByText("Site motion is paused.").waitFor();
  assert.ok(!(await animate.isVisible()));
  const resumeMotion = page.getByRole("button", { name: "Resume motion" });
  if (hasWebGL) {
    // Resuming site motion must respect a separate pause on the card.
    await resumeMotion.click();
    await animate.click();
    await pauseCard.waitFor();
    await motion.click();
  }
  await page.reload();
  await resumeMotion.click();
  await automaticCard.waitFor();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByText("Reduced motion is on.").waitFor();
  assert.ok(!(await animate.isVisible()));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await automaticCard.waitFor();
  async function interruptCardLoad(mode: "abort" | "stall") {
    const isolated = await browser.newPage({
      baseURL: base.href,
      reducedMotion: "reduce",
    });
    if (mode === "stall") await isolated.clock.install();
    await isolated.goto("/");
    // Finish hydration before intercepting the lazy Three.js import.
    await isolated.getByText("Reduced motion is on.").waitFor();
    await isolated.route("**/_next/static/chunks/**", (route) => {
      if (route.request().resourceType() !== "script") return route.continue();
      if (mode === "abort") return route.abort();
      // Stalled scripts stay pending until the isolated page closes.
    });
    await isolated.emulateMedia({ reducedMotion: "no-preference" });
    return isolated;
  }

  const blocked = await interruptCardLoad("abort");
  await blocked
    .getByText("Card animation is unavailable.")
    .waitFor({ timeout: 10000 });
  assert.equal(
    await blocked.getByRole("button", { name: "Pause card" }).count(),
    0,
  );
  await blocked.getByRole("button", { name: "Flip card" }).click();
  await blocked.setViewportSize(phone);
  const staticToggle = blocked.getByRole("button", {
    name: "Show card",
    exact: true,
  });
  await staticToggle.waitFor({ timeout: 3000 });
  await staticToggle.click();
  await blocked.getByRole("button", { name: "Flip card" }).waitFor();
  await blocked.close();

  const stalled = await interruptCardLoad("stall");
  await stalled.getByText("Loading card…").waitFor();
  await stalled.clock.fastForward(15_000);
  await stalled
    .getByRole("button", { name: "Retry card animation" })
    .waitFor({ timeout: 3000 });
  await stalled.getByRole("button", { name: "Flip card" }).click();
  await stalled.close();
  console.log(
    "PASS: keyboard flip, motion preference, session pause, stalled and failed 3D requests",
  );

  for (const path of [
    "/notes/unknown-seo-test-note/",
    "/notes/?page=invalid",
    "/services/unknown-service/",
    "/unknown-seo-test-page/",
  ]) {
    assert.equal((await page.goto(path))?.status(), 404);
    await main.getByRole("link", { name: "Browse notes" }).waitFor();
    assert.equal(
      await main
        .getByRole("link", { name: "Back to home" })
        .getAttribute("href"),
      "/",
    );
  }
  console.log("PASS: missing pages offer routes back to Notes and home");

  const html = await browser.newPage({
    baseURL: base.href,
    viewport: phone,
    javaScriptEnabled: false,
  });
  html.setDefaultTimeout(5000);
  await html.goto("/");
  await html.getByRole("heading", { name: headline, level: 1 }).waitFor();
  assert.equal(
    await html.getByRole("button", { name: /Show .*card/ }).count(),
    0,
  );
  await html.getByRole("link", { name: "Risk register", exact: true }).click();
  const example = html
    .getByRole("article")
    .filter({ hasText: "Illustrative example" });
  assert.equal(
    await example.count(),
    1,
    "The selected example must be visible without JS",
  );
  assert.ok(
    await example.getByText("Risk register", { exact: true }).isVisible(),
  );
  assert.ok(await example.getByText("Priority", { exact: true }).isVisible());
  await html
    .getByRole("link", { name: "Architecture map", exact: true })
    .click();
  await example.getByRole("img", { name: /Orders and invoices/ }).waitFor();
  await example.getByRole("link", { name: /architecture/i }).click();
  await html.waitForURL("**/services/software-architecture/");
  await html.goto("/#showroom-checklist");
  await example.getByRole("heading", { name: "Showroom checklist" }).waitFor();
  await html.goto("/process/");
  await html.getByText("Specialist example", { exact: true }).click();
  await html
    .getByRole("link", { name: "Showroom checklist", exact: true })
    .click();
  await example.getByRole("heading", { name: "Showroom checklist" }).waitFor();
  await html.goto("/process/#architecture-map");
  await example.getByRole("heading", { name: "Architecture map" }).waitFor();
  for (const [id, slug] of Object.entries(routes)) {
    await html.goto(`/services/${slug}/`);
    assert.ok(await example.isVisible(), `Sample for ${id}`);
    assert.equal(
      await example.getByRole("link").getAttribute("href"),
      "#scope",
    );
  }

  await html.goto("/process/");
  await html.getByRole("link", { name: "Risk register", exact: true }).focus();
  // WebKit on macOS uses Option + Tab to include links in keyboard navigation.
  const linkTab =
    browser.browserType().name() === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  await html.keyboard.press(linkTab);
  assert.ok(
    await html
      .getByRole("link", { name: "Test automation health report", exact: true })
      .evaluate((element) => element === document.activeElement),
    "Keyboard focus must follow the visual order of sample links",
  );
  const steps = html.locator("#steps");
  assert.deepEqual(await steps.getByRole("heading").allTextContents(), [
    "Define the question",
    "Map the system",
    "Agree on the changes",
    "Hand over the work",
  ]);
  assert.equal(await steps.getByText("A prioritized action plan").count(), 1);
  assert.equal(await steps.getByText("Working artifact").count(), 0);
  console.log("PASS: four review steps describe a concrete handover");

  await html.goto("/services/");
  const catalog = html.getByRole("main");
  for (const [name, ids] of [
    ["Review my systems", ["audits", "architecture"]],
    ["Improve my releases", ["qa", "devops"]],
    ["Build a product", ["ai", "software", "multimedia"]],
    ["Get technical direction", ["fractional"]],
  ] as const) {
    const group = catalog.getByRole("region", { name });
    assert.equal(await group.count(), 1, `Group ${name}`);
    assert.deepEqual(
      await group
        .getByRole("link")
        .evaluateAll((links) => links.map((link) => link.id)),
      ids,
    );
    for (const id of ids) {
      assert.equal(
        await group.locator(`#${id}`).getAttribute("href"),
        `/services/${routes[id]}/`,
      );
    }
  }
  console.log(
    "PASS: grouped catalog preserves all six legacy anchors and direct links",
  );

  for (const path of ["/", "/profile/"]) {
    await html.goto(path);
    const list = html.locator("#work");
    assert.equal(await list.getByRole("listitem").count(), 3);
    assert.equal(await list.getByRole("article").count(), 3);
    for (const name of ["efectivo", "Lexense", "Human Group"]) {
      const project = list
        .getByRole("article")
        .filter({ has: html.getByText(name, { exact: true }) });
      const logo = project.locator("img");
      assert.ok(await logo.isVisible(), `Missing ${name} logo on ${path}`);
      await logo.scrollIntoViewIfNeeded();
      await logo.evaluate((image: HTMLImageElement) => image.decode());
      assert.equal(
        await logo.getAttribute("alt"),
        "",
        "The adjacent name already identifies the project",
      );
    }

    assert.match(await list.innerText(), /3 person-days to 1/);
    assert.ok(await list.getByText("Human Group", { exact: true }).isVisible());
    assert.match(await list.innerText(), /Flutter/);
    assert.doesNotMatch(await list.innerText(), /current|Freelance|Webmaster/);
    assert.equal(
      await html
        .locator('footer a[href="https://www.linkedin.com/in/wojciech-bajer/"]')
        .count(),
      1,
    );
  }
  assert.match(
    await html.locator("h1").innerText(),
    /Wojciech Bajer[\s\S]*Technical Lead & QA Automation Architect/i,
  );
  assert.ok(
    await html
      .getByRole("img", { name: "Wojciech Bajer", exact: true })
      .isVisible(),
  );
  assert.ok(await html.locator('main a[href^="mailto:"]').first().isVisible());
  console.log(
    "PASS: named consultant, real photo, direct email and six relevant roles",
  );

  for (const [id, slug] of Object.entries(routes)) {
    await html.goto(`/services/${slug}/`);
    const scope = html.locator("#scope");
    const exampleId = await example.getAttribute("id");
    assert.ok(
      await scope.locator(`a[href="/process/#${exampleId}"]`).count(),
      `${id} links to its process example`,
    );
    const back = await html
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link")
      .boundingBox();
    assert.ok(back && back.height >= 44, `Breadcrumb tap target for ${id}`);
    assert.ok((await html.locator("main details summary").count()) >= 2);
    const lastBrief = await html
      .locator('main a[href^="/contact/"]')
      .last()
      .boundingBox();
    const related = await html.locator("#related-title").boundingBox();
    assert.ok(lastBrief && related && lastBrief.y < related.y);
  }
  await html.goto("/services/software-engineering/");
  assert.ok(
    await html
      .locator('main a[href="/services/ai-llm-engineering/"]')
      .first()
      .isVisible(),
  );
  console.log(
    "PASS: contextual internal links, breadcrumb target and brief after FAQ",
  );
  await html.close();
  console.log(
    "PASS: real sample links and all eight examples work without JavaScript",
  );
} finally {
  await browser.close();
}
