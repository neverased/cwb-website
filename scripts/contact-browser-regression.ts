import assert from "node:assert/strict";

import {
  base,
  collectInteractions,
  launchBrowser,
  phone,
} from "./site-browser-helpers";

const browser = await launchBrowser();
try {
  const noScript = await browser.newPage({
    baseURL: base.href,
    viewport: phone,
    javaScriptEnabled: false,
  });
  assert.equal((await noScript.goto("/contact/"))?.status(), 200);
  await noScript.getByText(/form needs JavaScript/).waitFor();
  const noScriptEmail = noScript
    .getByRole("main")
    .getByRole("link", { name: /mail@/ });
  assert.ok(await noScriptEmail.isVisible());
  assert.equal(
    await noScriptEmail.getAttribute("href"),
    "mailto:mail@wojciechbajer.com",
  );
  assert.equal(
    await noScript
      .getByRole("button", { name: /Copy email|Send brief/ })
      .count(),
    0,
  );
  assert.equal(
    await noScript.getByText(/Preparing the secure form/).isVisible(),
    false,
  );
  await noScript.close();
  console.log(
    "PASS: direct email works without inert form controls or a loading state when JavaScript is off",
  );

  const page = await browser.newPage({
    baseURL: base.href,
    viewport: phone,
    serviceWorkers: "block",
  });
  page.setDefaultTimeout(5000);
  const interactions = await collectInteractions(page);
  const submissions: FormData[] = [];
  const results = { 422: "invalid", 500: "error", 200: "sent" } as const;
  let responseStatus: keyof typeof results = 422;
  let unavailable = false;
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== base.origin) return route.abort();
    // Intercept the request inside the browser. No form data reaches a server.
    if (url.pathname === "/api/contact/" && request.method() === "POST") {
      const body = new Response(request.postData(), {
        headers: { "content-type": request.headers()["content-type"] },
      });
      submissions.push(await body.formData());
      return route.fulfill({
        status: responseStatus,
        json: { status: results[responseStatus] },
      });
    }
    if (request.method() !== "GET") return route.abort();
    if (url.pathname === "/api/contact/bootstrap/") {
      if (unavailable)
        return route.fulfill({
          status: 500,
          json: { error: "bootstrap_unavailable" },
        });
      const first = 4 + submissions.length;
      return route.fulfill({
        json: {
          issued_at: Math.floor(Date.now() / 1000),
          nonce: `local-ui-only-${first}`,
          token: "local-ui-only",
          challenge_first: first,
          challenge_second: 3,
          challenge_prompt: `What is ${first} + 3?`,
        },
      });
    }
    await route.continue();
  });
  assert.equal((await page.goto("/contact/?service=audits"))?.status(), 200);
  await page.getByLabel("Human check", { exact: true }).waitFor();
  const main = page.getByRole("main");
  const direct = main.getByRole("link", { name: /mail@/ });
  assert.ok(
    (await direct.boundingBox())!.height >= 44,
    "Direct email needs a 44px touch target",
  );
  assert.ok(await main.getByText(/I’ll reply by email/).isVisible());
  assert.ok(
    await main.locator('a[href="/services/technical-audits/"]').isVisible(),
  );
  assert.equal(
    await page
      .getByRole("link", { name: "Get in touch" })
      .first()
      .getAttribute("href"),
    "/contact/?service=audits",
    "The current-page header link should keep the selected service",
  );
  const scope = main.getByRole("combobox");
  assert.equal(await scope.inputValue(), "audits");
  assert.ok(
    (await scope.boundingBox())!.height >= 48,
    "Service must be as easy to tap as the text fields",
  );
  assert.ok(
    (await scope.boundingBox())!.y <
      (await main.getByLabel("Name", { exact: true }).boundingBox())!.y,
  );
  console.log(
    "PASS: the phone layout shows the selected service, return link and a tappable email address",
  );
  const name = main.getByRole("textbox", { name: "Name", exact: true });
  const email = main.getByRole("textbox", { name: "Email", exact: true });
  const message = main.getByRole("textbox", {
    name: "What would you like help with?",
  });
  const answer = main.getByRole("textbox", { name: "Human check" });
  const send = main.getByRole("button", { name: "Send brief" });
  const invalidAddresses = [
    ["a..b@example.com", /repeated dots/],
    [`${"a".repeat(65)}@example.com`, /64 bytes/],
  ] as const;
  for (const [address, correction] of invalidAddresses) {
    await email.fill(address);
    await email.blur();
    assert.ok(
      await email.evaluate((field: HTMLInputElement) => !field.validity.valid),
      `Reject ${address} before a request is sent`,
    );
    assert.equal(await email.getAttribute("aria-invalid"), "true");
    assert.ok(await main.getByText(correction).isVisible());
  }
  await email.fill(`${"a".repeat(64)}@example.com`);
  assert.ok(
    await email.evaluate((field: HTMLInputElement) => field.validity.valid),
  );
  assert.equal(await email.getAttribute("aria-invalid"), null);
  await email.fill("test@example");
  await email.blur();
  assert.equal(
    await email.getAttribute("aria-invalid"),
    "true",
    "The server requires a domain with a dot",
  );
  await email.clear();
  await send.click();
  assert.ok(await name.evaluate((field) => field === document.activeElement));
  assert.equal(await name.getAttribute("aria-invalid"), "true");
  assert.ok(await main.getByText("Enter your name.").isVisible());
  await name.fill("   ");
  await name.blur();
  assert.equal(
    await name.getAttribute("aria-invalid"),
    "true",
    "Whitespace alone is not a name",
  );
  await name.fill("Test Sender");
  await email.fill("invalid");
  await email.blur();
  assert.ok(await main.getByText(/name@example.com/).isVisible());
  await email.fill("test@example.com");
  await message.fill("Short.");
  await message.blur();
  assert.ok(await main.getByText(/at least 20 characters/).isVisible());
  await message.fill(" ".repeat(20));
  assert.equal(
    await message.getAttribute("aria-invalid"),
    "true",
    "Whitespace alone is not a brief",
  );
  const brief = "Please review the release plan for our website.";
  await message.fill(brief);
  assert.ok(await main.getByText(/your goal.*deadline/i).isVisible());
  await answer.fill("7");
  assert.equal(await main.locator('[aria-invalid="true"]').count(), 0);
  console.log(
    "PASS: native validation focuses the first error and inline instructions remain available while typing",
  );
  assert.equal(submissions.length, 0);
  await scope.selectOption("multimedia");
  await send.click();
  await main.getByText("What is 5 + 3?").waitFor();
  await main.getByText("Check the form.").waitFor();
  assert.match(await page.locator(":focus").innerText(), /^Check the form\./);
  assert.equal(await answer.inputValue(), "");
  assert.equal(await scope.inputValue(), "multimedia");
  assert.equal(await message.inputValue(), brief);
  assert.equal(await email.inputValue(), "test@example.com");
  responseStatus = 500;
  await answer.fill("8");
  await send.click();
  await main.getByText("What is 6 + 3?").waitFor();
  assert.match(await page.locator(":focus").innerText(), /^Message not sent\./);
  assert.equal(await message.inputValue(), brief);
  assert.equal(submissions[1].get("scope"), "multimedia");
  assert.equal(submissions[1].get("contact_nonce"), "local-ui-only-5");
  assert.deepEqual(interactions, [], "Errors are not successful contacts");
  responseStatus = 200;
  await answer.fill("9");
  await send.click();
  await main.getByText("Message sent.").waitFor();
  assert.deepEqual(
    interactions,
    [{ action: "brief_accepted", source: "contact", service: "multimedia" }],
    "Record only a server acknowledgement and the submitted service, without personal details",
  );
  assert.equal(await message.inputValue(), "");
  assert.equal(await scope.inputValue(), "audits");
  console.log(
    "PASS: simulated server errors restore focus, preserve the draft and refresh the check before retry",
  );
  unavailable = true;
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText() {
          throw new DOMException("Denied", "NotAllowedError");
        },
      },
    });
  });
  assert.equal(
    (await page.goto("/contact/?service=multimedia"))?.status(),
    200,
  );
  const retry = main.getByRole("button", { name: "Try connecting again" });
  await retry.waitFor();
  await main.getByRole("button", { name: "Copy email" }).click();
  await main.getByText("Select the email address above to copy it.").waitFor();
  assert.equal(
    await direct.getAttribute("href"),
    "mailto:mail@wojciechbajer.com",
  );
  assert.ok(await send.isDisabled());
  await message.fill("Please help with the showroom launch.");
  unavailable = false;
  await retry.click();
  await answer.waitFor();
  assert.ok(
    await answer.evaluate((field) => field === document.activeElement),
    "Retry should restore focus to the human check",
  );
  assert.equal(
    await message.inputValue(),
    "Please help with the showroom launch.",
  );
  assert.equal(await scope.inputValue(), "multimedia");
  assert.ok(await send.isEnabled());
  // Keep the OS email client closed while testing a mailto click.
  await direct.evaluate((link) => {
    link.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
  });
  await direct.click();
  assert.deepEqual(interactions.at(-1), {
    action: "email_link",
    source: "contact",
    service: null,
  });
  console.log(
    "PASS: clipboard denial leaves direct email accessible and reconnecting keeps the draft",
  );
} finally {
  await browser.close();
}
