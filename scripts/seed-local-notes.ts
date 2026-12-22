// Populate a disposable local Payload database without replacing existing posts.
import assert from "node:assert/strict";

import { jellyfinNote } from "../src/lib/jellyfin_note";
import { notesWithServices } from "../src/lib/selected_notes";
import type { Post } from "../src/payload-types";

const args = process.argv.slice(2);
assert(
  args.length === 0 || (args.length === 1 && args[0] === "--jellyfin-only"),
  "Usage: tsx scripts/seed-local-notes.ts [--jellyfin-only]",
);
const base = new URL(process.env.CMS_TEST_URL || "http://127.0.0.1:3100");
assert(
  base.protocol === "http:" &&
    ["127.0.0.1", "localhost", "[::1]"].includes(base.hostname),
  "Only local HTTP stacks are supported",
);
assert.equal(
  process.env.CMS_TEST_ALLOW_WRITES,
  "1",
  "Opt into local CMS writes",
);
const { CMS_TEST_EMAIL: email, CMS_TEST_PASSWORD: password } = process.env;
assert(email && password, "Provide credentials for a disposable local CMS");

const articles = {
  "green-pipeline-wrong-release": {
    title: "Why your CI pipeline is green but your release is broken",
    excerpt:
      "Follow one change from the commit to a customer request. A mismatch tells you where to look next.",
    body: `The build passed. The deployment job finished. Support still sees the old checkout. Before restarting anything, I ask which version handled the request.

## Trace one revision

In a staging rehearsal, pick a change with a visible result, such as a new validation message. Record the commit, the immutable image digest produced by the build and the digest deployed to the environment. Compare them with the version reported by each running instance. A reusable tag like “latest” cannot show which build an instance actually loaded.

## Check the path the customer took

If all instances run the right build, repeat the journey through the public entry point with a test account. Compare the browser’s asset version with the origin and check whether a cache, feature flag or account setting explains the difference. A fresh browser alone cannot rule out a stale response from a shared cache.

## Decide whether to proceed

I pause the rollout if versions diverge unexpectedly or the critical journey fails. Before resuming, I want a repeatable check of the customer path, a named owner and evidence that the previous version can still run against the current data. A rollback that breaks after a database change is a second incident.`,
  },
  "measuring-rag-quality": {
    title: "How to measure the quality of a RAG application",
    excerpt:
      "Separate missing evidence from unsupported answers before spending time on a new model.",
    body: `A search assistant gives the wrong cancellation deadline. Did it miss the relevant terms or misread a passage it had already found? A single score for the final answer hides that distinction.

## Build a small reference set

Use synthetic documents with version dates. For each question, record the applicable version, the passage needed to answer, an acceptable answer and when to decline. Include a superseded agreement and a question the documents never address.

## Score retrieval and answers separately

Imagine ten answerable questions. Eight searches return the necessary passage in the first five results. Six of those eight answers use the passage correctly. Retrieval succeeded for eight of ten questions. Answer generation succeeded in six of the eight cases where evidence was present. Only six of the original ten passed both checks.

Keep unanswerable questions in a separate group. Record unsupported answers and unnecessary refusals independently. Otherwise a system can look better simply by declining more requests.

## Compare changes on the same cases

Freeze the documents and questions, change one component and inspect every newly failing case. Compare latency and cost alongside the results. I would investigate a new unsupported deadline even if the average score improved.`,
  },
  "fractional-technical-lead": {
    title: "When your company needs a fractional technical lead",
    excerpt:
      "Use a week of stalled decisions to tell a temporary leadership gap from a delivery backlog.",
    body: `Three people can deploy the app. Nobody can decide whether to postpone a release when a supplier changes an integration. Hiring another developer may increase capacity while leaving that decision untouched.

## Look at the last three delays

Write down the decision, who had the relevant information, who could approve the change and how long it waited. If the same decision crosses several teams without an owner, temporary technical leadership may help. If the decision was clear and the work simply had no engineer available, start with delivery capacity.

## Agree on authority

For a supplier transition, I would ask the business owner to define what I can approve, what needs escalation and who can stop a release. Then I would work with the team on one real decision and record the options, evidence and consequences.

## Define the handover at the start

A useful exit test is a release I do not lead. Can the team identify the owner, check the evidence and explain why it shipped or waited? If daily decisions still depend on an external lead, revisit the internal role and whether it needs full-time ownership.`,
  },
  "playwright-release-decisions": {
    title: "When a failed Playwright test should block a release",
    excerpt:
      "A checkout test times out after payment. Three different causes call for three different release decisions.",
    body: `A buyer clicks Pay. The test waits for an order number and times out. A retry passes. Would you ship? I start by saving the first trace and the test order ID. A passing retry tells me very little about what happened to that first order.

## Look for the business event

In a sandbox, compare the payment record, the saved order and the confirmation shown in the browser. Check the build identifier too. If the test reached yesterday’s deployment, it tells you nothing about today’s candidate.

## Make the decision explicit

A payment succeeded but no order exists. I block the release. Before retesting I ask the team to account for the original payment and check what a second attempt would do.

One order exists and the confirmation is visible in the trace. The locator still expects an old CSS class. I check the customer journey independently, update the locator to use the accessible confirmation text and rerun against the same candidate. A reviewer can now see why the failure was in the test.

The shared test account already had a pending order. The result is inconclusive. I repeat the check with isolated data. Until that succeeds or an equivalent independent check covers the same risk, the release decision stays open.

## Give quarantine an exit condition

If I temporarily remove a check from the release gate, I record the risk, the alternative check, a named owner and a review date. To restore it, I want to reproduce the original failure, verify the fix under parallel load and see the test catch a deliberately broken confirmation in an isolated build. A streak of green retries alone cannot show that the test still detects a regression.`,
  },
  "checking-ai-citations": {
    title: "How I check whether an AI answer is supported by its sources",
    excerpt:
      "A small document test separates finding the right passage, quoting it accurately and drawing a supported conclusion.",
    body: `Consider a fictional supplier handbook. Section 2 says “Acknowledge each request within two working days.” Section 4 says “Complete the review within ten working days.” Ask the assistant how soon a request must be acknowledged.

## Test one claim at a time

“Within two working days, according to section 2” passes. The source exists, the deadline matches and the action is correct.

“Within ten working days, according to section 4” quotes a real deadline from the wrong rule. A check that only looks for the number in the cited passage would accept this answer.

“Within 48 hours” changes the meaning. A request on Friday illustrates why the distinction matters. I keep this as a separate test even if the answer links to section 2.

## Remove the evidence

Run the same question with only section 4 available. A useful answer explains that the review deadline is available but the acknowledgement deadline is missing. Returning the original two-day answer now fails the test, even though it matches the full handbook.

## Find the layer that failed

Save the document version, retrieved passages and final claims for each synthetic case. If section 2 never reached the model, investigate document processing and retrieval. If it did, compare the quoted text and the claim separately. A correct answer with a broken link still needs a citation fix.

Before changing models I run the same cases against both versions. I report missing passages, unsupported claims and incorrect refusals separately, alongside latency and cost. That makes it possible to spot a cheaper model that quietly answers questions it should decline.`,
  },
  "agency-handover": {
    title: "What to check before taking over a system from an agency",
    excerpt:
      "Rehearse a small release and a recovery before the outgoing team leaves. Use the gaps to decide who owns each remaining risk.",
    body: `Imagine your new team has the repository and a clean build. On launch day the website still serves the previous version. Only the outgoing agency can clear the cache. A handover rehearsal gives you time to uncover that dependency while both teams can help.

## Trace one real customer action

Pick a journey such as submitting a contact form. Follow a synthetic submission through a staging site, a queue and a test CRM. Check where a failed delivery is visible and who receives the alert. Ask the incoming team to locate that submission without help from the supplier.

## Rehearse a reversible change

Have the incoming team deploy a small change to staging, identify the running revision and return to the previous version. Record every step that needs the agency’s account, laptop or knowledge. Keep credentials in the agreed secure system and record only the access owner in the handover document.

## Check the less frequent operations

Walk through a domain renewal, a billing alert and a backup restore in isolation. For each, ask who can take action if the primary contact is unavailable. A receipt proves someone paid the invoice. It says little about who controls the account.

## Close with an ownership record

For each open item I record the dependency, the person responsible, the due date and the evidence required to close it. Here is a sample from the fictional handover.

Domain renewal — Operations lead, before supplier access ends. Confirm company control of the registrar account and a second authorised contact.

Release rollback — Engineering lead, before the next release. Demonstrate a staging rollback and record the revision that was restored.

Missing CRM submissions — Support lead, before the next campaign. Trigger a test failure and verify that the incoming team receives and resolves the alert.`,
  },
} satisfies Record<
  (typeof notesWithServices)[number]["slug"],
  { title: string; excerpt: string; body: string }
>;

function content(body: string): Post["content"] {
  const block = { version: 1, format: "", indent: 0, direction: null } as const;
  return {
    root: {
      ...block,
      type: "root",
      children: body.split("\n\n").map((line) => ({
        ...block,
        ...(line.startsWith("## ")
          ? { type: "heading", tag: "h2" }
          : { type: "paragraph", textFormat: 0, textStyle: "" }),
        children: [
          {
            type: "text",
            version: 1,
            text: line.replace(/^## /, ""),
            format: 0,
            detail: 0,
            mode: "normal",
            style: "",
          },
        ],
      })),
    },
  };
}

async function request(path: string, token?: string, body?: unknown) {
  const res = await fetch(new URL("/api/cms/" + path, base), {
    redirect: "error",
    signal: AbortSignal.timeout(30000),
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "JWT " + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  assert(res.ok, `CMS request failed for ${path} (${res.status})`);
  return res.json();
}
const { token } = await request("users/login/", undefined, { email, password });
assert(typeof token === "string" && token);
async function addMissingPost(
  slug: string,
  load: () => Promise<
    Pick<Post, "title" | "excerpt" | "content" | "publishedAt">
  >,
) {
  const { totalDocs } = await request(
    `posts/?draft=true&where[slug][equals]=${slug}`,
    token,
  );
  if (totalDocs !== 0) {
    console.log("Skipping existing post", slug);
    return;
  }
  const fields = await load();
  const { doc } = await request("posts/", token, {
    ...fields,
    slug,
    _status: "published",
  });
  assert.equal(doc.slug, slug);
  assert.equal(doc._status, "published");
  console.log("Added local note", slug);
}

// A public GET only. Never pass local CMS credentials to the public site.
if (args[0] === "--jellyfin-only") {
  await addMissingPost(jellyfinNote.slug, async () => {
    const url = new URL("https://wojciechbajer.com/api/cms/posts/");
    url.searchParams.set("where[slug][equals]", jellyfinNote.slug);
    url.searchParams.set("depth", "0");
    const result = await fetch(url, {
      redirect: "error",
      signal: AbortSignal.timeout(30000),
    });
    assert(result.ok, `Public post lookup failed (${result.status})`);
    const { docs }: { docs: Post[] } = await result.json();
    assert.equal(docs.length, 1);
    const { slug, _status, title, excerpt, content, publishedAt, coverImage } =
      docs[0];
    assert.equal(slug, jellyfinNote.slug);
    assert.equal(_status, "published");
    assert(!coverImage, "Import the cover separately before copying this post");
    assert(publishedAt && content.root.children.length);
    return { title, excerpt, content, publishedAt };
  });
} else {
  for (const { slug } of [...notesWithServices].reverse()) {
    await addMissingPost(slug, async () => {
      const { title, excerpt, body } = articles[slug];
      return { title, excerpt, content: content(body) };
    });
  }
}
