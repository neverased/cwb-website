import assert from "node:assert/strict";

import {
  explorerChoices,
  resolveServiceIntent,
  serviceIntents,
  serviceSelectionUrl,
} from "../src/lib/service_intents";
import { contactHref } from "../src/lib/services";
import { services } from "../src/static/siteContent";

assert.deepEqual(
  explorerChoices().map(({ serviceIds }) => serviceIds),
  [["audits"], ["qa", "devops"], ["ai"]],
  "The three home choices expose the four primary services",
);

const expectedIntents = {
  audits: "review",
  qa: "releases",
  devops: "releases",
  architecture: "review",
  software: "build",
  multimedia: "build",
  ai: "build",
  fractional: "direction",
} as const;

for (const [serviceId, intentId] of Object.entries(expectedIntents)) {
  const selected = resolveServiceIntent(serviceId);
  assert.ok(selected);
  const { service, intent } = selected;
  assert.equal(
    service.id,
    serviceId,
    "Existing service URLs retain their selection",
  );
  assert.equal(intent.id, intentId, "Every service opens its matching need");
  assert.ok(intent.serviceIds.includes(service.id));
  assert.equal(
    explorerChoices(service.id)
      .flatMap(({ serviceIds }) => serviceIds)
      .filter((id) => id === service.id).length,
    1,
    "Selected specialties remain visible once, including legacy links",
  );
  assert.equal(contactHref(service.id), `/contact/?service=${serviceId}`);
  const link = serviceSelectionUrl("https://example.com/", service.id);
  assert.equal(
    link.pathname + link.search + link.hash,
    `/?service=${serviceId}#service-explorer`,
  );
  assert.equal(
    resolveServiceIntent(link.searchParams.getAll("service"))?.service.id,
    serviceId,
  );
}

const mappedServices = serviceIntents.flatMap((intent) => intent.serviceIds);
assert.deepEqual(
  [...mappedServices].sort(),
  services.map(({ id }) => id).sort(),
);
assert.equal(
  new Set(mappedServices).size,
  services.length,
  "No specialty is mapped twice",
);
for (const value of [
  null,
  undefined,
  "",
  "unknown",
  "AI",
  "<script>",
  ["ai", "audits"],
  [],
]) {
  const selected = resolveServiceIntent(value);
  assert.equal(
    contactHref(selected?.service.id),
    "/contact/",
    "Unclear or invalid selections must leave the contact topic open.",
  );
}

const selection = serviceSelectionUrl(
  "https://example.com/?utm_source=referral&service=audits#contact",
  "ai",
);
assert.equal(selection.pathname, "/");
assert.equal(selection.searchParams.get("utm_source"), "referral");
assert.deepEqual(selection.searchParams.getAll("service"), ["ai"]);
assert.equal(selection.hash, "#service-explorer");
assert.equal(
  resolveServiceIntent(selection.searchParams.get("service"))?.intent.id,
  "build",
);

console.log(
  "Service intent regressions passed: all eight specialties, neutral state, contact and explorer URLs.",
);
