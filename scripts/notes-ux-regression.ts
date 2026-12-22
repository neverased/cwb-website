import assert from "node:assert/strict";
import { test } from "node:test";

import { JSDOM } from "jsdom";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { PostContent } from "../src/components/post_content";
import type { Post } from "../src/payload-types";

const text = (value: string) => ({ type: "text", text: value, version: 1 });
const heading = (tag: string, value: string) => ({
  type: "heading",
  tag,
  children: [text(value)],
  version: 1,
});
const content = (
  children: Post["content"]["root"]["children"],
): Post["content"] => ({
  root: {
    type: "root",
    version: 1,
    children,
    direction: null,
    indent: 0,
    format: "",
  },
});
const render = (data: Post["content"], slug = "a-technical-note") =>
  new JSDOM(
    renderToStaticMarkup(createElement(PostContent, { content: data, slug })),
  ).window.document;
const jellyfin = "jellyfin-qnap-hardware-acceleration-rockchip-rkmpp";

test("code examples preserve whitespace and ordinary quotations stay quotations", () => {
  const code = (line: string) => ({ ...text(line), format: 16 });
  const linebreak = { type: "linebreak", version: 1 };
  const document = render(
    content([
      {
        type: "quote",
        version: 1,
        children: [code("services:"), linebreak, linebreak, code("  video:")],
      },
      {
        type: "quote",
        version: 1,
        children: [text("Check "), code("video"), text(" first.")],
      },
    ]),
  );
  assert.equal(document.querySelector("nav"), null);
  assert.equal(
    document.querySelector("pre code")?.textContent,
    "services:\n\n  video:",
  );
  assert.equal(
    document.querySelector("blockquote")?.textContent,
    "Check video first.",
  );
  assert.equal(document.querySelector("blockquote code")?.textContent, "video");
});

test("the server-rendered contents link to individual CMS headings, including repeated and formatted titles", () => {
  const document = render(
    content([
      heading("h2", "Setup"),
      {
        ...heading("h3", ""),
        children: [text("A "), { ...text("test"), format: 1 }],
      },
      heading("h4", "Setup"),
      heading("h2", "   "),
    ]),
  );
  const links = [
    ...document.querySelectorAll('nav[aria-label="On this page"] a'),
  ];
  assert.equal(links.length, 3);
  const headings = [...document.querySelectorAll("h2, h3, h4")];
  assert.equal(headings[1].querySelector("strong")?.textContent, "test");
  assert.deepEqual(
    headings.slice(0, 3).map((h) => h.textContent),
    ["Setup", "A test", "Setup"],
  );
  links.forEach((link, index) => {
    const target = document.getElementById(link.getAttribute("href")!.slice(1));
    assert.equal(target, headings[index]);
    assert.equal(target?.getAttribute("tabindex"), "-1");
    assert.ok(link.textContent?.includes(headings[index].textContent!));
  });
});

test("Jellyfin readers can go from the FFmpeg result to the multimedia service without losing the playback section", () => {
  const data = content([
    heading("h2", "Run a test that actually uses the hardware"),
    { type: "paragraph", version: 1, children: [text("The test passed.")] },
    heading("h3", "Follow up with playback through a client"),
    {
      type: "paragraph",
      version: 1,
      children: [text("Playback still needs a test.")],
    },
  ]);
  const document = render(data, jellyfin);
  // Next applies the configured trailing slash only in the running app.
  const serviceLink =
    'a[href="/services/multimedia-consulting/"], a[href="/services/multimedia-consulting"]';
  const links = document.querySelectorAll(serviceLink);
  assert.equal(links.length, 1);
  assert.match(
    document.body.textContent!,
    /The test passed\..*Explore multimedia consulting.*Follow up.*Playback still needs a test\./s,
  );
  assert.equal(render(data, jellyfin + "-2").querySelector(serviceLink), null);
  const edited = render(
    content([heading("h2", "A different heading")]),
    jellyfin,
  );
  assert.equal(edited.querySelectorAll(serviceLink).length, 1);
  assert.match(
    edited.body.textContent!,
    /A different heading.*Explore multimedia consulting/s,
  );
});

test("a short note with no headings retains its CMS and external links", () => {
  const document = render(
    content([
      {
        type: "paragraph",
        version: 1,
        children: [
          {
            type: "link",
            version: 3,
            fields: {
              linkType: "internal",
              doc: { relationTo: "posts", value: { slug: "related-note" } },
            },
            children: [text("Related article")],
          },
          {
            type: "link",
            version: 3,
            fields: { linkType: "custom", url: "https://example.test/docs/" },
            children: [text("Source")],
          },
        ],
      },
    ]),
  );
  assert.equal(document.querySelector("nav"), null);
  assert.deepEqual(
    [...document.querySelectorAll("a")].map((link) =>
      link.getAttribute("href"),
    ),
    ["/notes/related-note/", "https://example.test/docs/"],
  );
});

test("selected articles link to their service, other notes stay independent", () => {
  for (const [slug, path] of [
    ["checking-ai-citations", "ai-llm-engineering"],
    ["green-pipeline-wrong-release", "devops-ci-cd"],
    ["measuring-rag-quality", "ai-llm-engineering"],
    ["fractional-technical-lead", "fractional-cto"],
    ["agency-handover", "technical-audits"],
    ["playwright-release-decisions", "qa-automation"],
  ]) {
    const data = content([heading("h2", "Example")]);
    const link = render(data, slug).querySelector("aside a");
    assert.equal(
      link?.getAttribute("href")?.replace(/\/$/, ""),
      "/services/" + path,
    );
    assert.equal(render(data, slug + "-copy").querySelector("aside"), null);
  }
});

test("the homepage follows editorial order and skips unrelated or missing publications", async () => {
  const { curateNotes } = await import("../src/lib/selected_notes");
  assert.deepEqual(curateNotes([{ slug: jellyfin }]), []);
  const ai = { slug: "checking-ai-citations", title: "Edited headline" };
  const qa = { slug: "playwright-release-decisions", title: "Release checks" };
  assert.deepEqual(
    curateNotes([ai, { slug: jellyfin, title: "Archived" }, qa]),
    [qa, ai],
  );
});
