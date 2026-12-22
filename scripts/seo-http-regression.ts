import assert from "node:assert/strict";

import { JSDOM } from "jsdom";

import { jellyfinNote } from "../src/lib/jellyfin_note";
import { selectedNotes } from "../src/lib/selected_notes";
import { absoluteUrl, LINKEDIN_URL, SITE_URL } from "../src/lib/seo";
import { servicePages, servicePath } from "../src/lib/service_pages";

// Read-only checks against a running production build with its CMS database.
const base = new URL(process.env.SEO_TEST_URL || "http://127.0.0.1:3100");
const decode = (value: string) =>
  value.replace(
    /&(amp|quot|apos|lt|gt|#39|#x27);/g,
    (entity) =>
      ({
        "&amp;": "&",
        "&quot;": '"',
        "&apos;": "'",
        "&lt;": "<",
        "&gt;": ">",
        "&#39;": "'",
        "&#x27;": "'",
      })[entity]!,
  );
const attributes = (tag: string) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [
      name,
      decode(value),
    ]),
  );
const tags = (html: string, name: string) =>
  [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) =>
    attributes(tag),
  );
const fetchPath = (path: string, redirect: RequestRedirect = "follow") =>
  fetch(new URL(path, base), { redirect, signal: AbortSignal.timeout(30000) });
const localPath = (href: string, from = "/") => {
  const url = new URL(href, new URL(from, SITE_URL));
  return url.origin === SITE_URL ? `${url.pathname}${url.search}` : null;
};

for (const path of [
  "/notes/unknown-seo-test-note/",
  "/notes/?page=invalid",
  "/services/unknown-service/",
  "/unknown-seo-test-page/",
]) {
  const response = await fetchPath(path, "manual");
  assert.equal(response.status, 404, `${path} must not become a soft 404`);
  const html = await response.text();
  const directives = tags(html, "meta")
    .filter((tag) => ["robots", "googlebot"].includes(tag.name))
    .flatMap((tag) => tag.content.toLowerCase().split(/,\s*/));
  assert(
    directives.includes("noindex"),
    `${path} must be excluded from indexing`,
  );
  assert(!directives.includes("index"), `${path} cannot also request indexing`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.match(title ?? "", /404|not found/i, `${path} needs a 404 title`);
}

const sitemapResponse = await fetchPath("/sitemap.xml", "manual");
assert.equal(sitemapResponse.status, 200, "Sitemap must be available");
const sitemap = await sitemapResponse.text();
assert.doesNotMatch(
  sitemap,
  /<changefreq>/,
  "Do not promise a fixed publishing schedule for on-demand updates",
);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) =>
  decode(url),
);
assert.equal(
  new Set(urls).size,
  urls.length,
  "Sitemap must not duplicate URLs",
);
for (const { id } of servicePages) {
  assert(
    urls.includes(absoluteUrl(servicePath(id))),
    `Missing service in sitemap: ${id}`,
  );
}
assert(
  !urls.some((url) => /\/(quotes|admin|api)\//.test(url)),
  "Private routes cannot enter the sitemap",
);

const titles = new Set<string>();
const descriptions = new Set<string>();
const links = new Set<string>();
const images = new Set<string>();
const htmlByPath = new Map<string, string>();

for (const url of urls) {
  const path = localPath(url);
  assert(path, `Unexpected sitemap origin: ${url}`);
  const response = await fetchPath(path, "manual");
  assert.equal(
    response.status,
    200,
    `${path} must return 200 without a redirect`,
  );
  assert(
    !/noindex/i.test(response.headers.get("x-robots-tag") || ""),
    `${path} has an indexing block`,
  );
  const html = await response.text();
  htmlByPath.set(path, html);
  for (const section of ["header", "footer"]) {
    const fragment = html.match(
      new RegExp(`<${section}\\b[^>]*>([\\s\\S]*?)</${section}>`),
    )?.[1];
    assert(fragment, `${path} needs its shared ${section}`);
    assert(
      tags(fragment, "img").some(
        (image) => image.src === "/brand/logo-on-dark.png",
      ),
      `${path} ${section} must display the original brand logo`,
    );
  }
  const mobileBrand = tags(html, "source").find(
    (source) => source.srcSet === "/brand/mark.png",
  );
  assert(mobileBrand, `${path} needs the original mark for small screens`);
  images.add("/brand/mark.png");
  images.add("/brand/logo-on-light.png");
  assert.match(
    html,
    /<html[^>]*lang="en"/,
    `${path} needs the correct language`,
  );
  assert.equal(tags(html, "h1").length, 1, `${path} needs one primary heading`);
  const titleMatches = [...html.matchAll(/<title>([^<]+)<\/title>/g)];
  assert.equal(titleMatches.length, 1, `${path} needs one title`);
  const title = decode(titleMatches[0][1]);
  assert(!titles.has(title), `${path} repeats a page title`);
  titles.add(title);
  const meta = tags(html, "meta");
  const descriptionTags = meta.filter((tag) => tag.name === "description");
  assert.equal(descriptionTags.length, 1, `${path} needs one description`);
  const description = descriptionTags[0].content;
  assert(
    description && !descriptions.has(description),
    `${path} needs a distinct description`,
  );
  descriptions.add(description);
  assert(
    !meta.some(
      (tag) =>
        ["robots", "googlebot"].includes(tag.name) &&
        /noindex/i.test(tag.content),
    ),
    `${path} must be indexable`,
  );
  const canonicals = tags(html, "link").filter(
    (tag) => tag.rel === "canonical",
  );
  assert.deepEqual(
    canonicals.map((tag) => tag.href),
    [url],
    `${path} canonical must match its sitemap URL`,
  );
  assert.equal(
    meta.find((tag) => tag.property === "og:url")?.content,
    url,
    `${path} needs its own OG URL`,
  );

  const graphs = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ].flatMap(([, json]) => JSON.parse(json)["@graph"] || []);
  assert(graphs.length, `${path} needs valid structured data`);
  const portrait = "/brand/wojciech-bajer.jpg";
  assert.equal(
    graphs.find((node) => node["@type"] === "Person")?.image,
    absoluteUrl(portrait),
    `${path} needs the author's portrait`,
  );
  assert.deepEqual(
    graphs.find((node) => node["@type"] === "Person")?.sameAs,
    [LINKEDIN_URL],
    `${path} should identify the consultant’s LinkedIn profile`,
  );
  images.add(portrait);
  const service = servicePages.find(({ id }) => servicePath(id) === path);
  if (service) {
    const preview = absoluteUrl(`/og/${service.slug}.png`);
    assert.equal(
      meta.find((tag) => tag.property === "og:image")?.content,
      preview,
      `${path} needs its own Open Graph preview`,
    );
    assert.equal(
      meta.find((tag) => tag.name === "twitter:image")?.content,
      preview,
      `${path} needs the same Twitter preview`,
    );
    assert.equal(
      graphs.find((node) => node["@type"] === "WebPage")?.primaryImageOfPage
        ?.url,
      preview,
      `${path} needs the same structured-data image`,
    );
    assert(
      graphs.some((node) => node["@type"] === "Service" && node.url === url),
      `${path} needs a matching Service entity`,
    );
    assert(
      graphs.some((node) => node["@type"] === "BreadcrumbList"),
      `${path} needs breadcrumbs`,
    );
    assert(
      html.includes(`href="/contact/?service=${service.id}"`),
      `${path} must preserve the contact intent`,
    );
  }
  for (const tag of tags(html, "a")) {
    if (!tag.href) continue;
    const target = localPath(tag.href, path);
    if (target && !/^\/(quotes|admin|api)\//.test(target)) links.add(target);
  }
  for (const tag of tags(html, "img")) {
    assert("alt" in tag, `Image without alt on ${path}`);
    if (tag.src) {
      const target = localPath(tag.src, path);
      if (target) images.add(target);
    }
  }
  for (const tag of meta.filter(
    (item) => item.property === "og:image" || item.name === "twitter:image",
  )) {
    const target = localPath(tag.content, path);
    if (target) images.add(target);
  }
}

for (const { id } of servicePages) {
  const href = `href="${servicePath(id)}"`;
  assert(
    htmlByPath.get("/services/")?.includes(href),
    `Service hub must link to ${id} in server HTML`,
  );
  assert(
    htmlByPath.get("/profile/")?.includes(href),
    `Profile must link to ${id} in server HTML`,
  );
}
const mainLinks = (path: string) => {
  const main = htmlByPath
    .get(path)
    ?.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, `Missing page content for ${path}`);
  return new Set(tags(main, "a").map(({ href }) => href));
};
const home = mainLinks("/");
assert.ok(home.has("/profile/"), "Feature the consultant in the page content");
for (const path of ["/", "/profile/"]) {
  const links = mainLinks(path);
  const featured = selectedNotes.map(({ slug }) => `/notes/${slug}/`);
  for (const article of featured) {
    assert.equal(
      links.has(article),
      htmlByPath.has(article),
      `${path} should feature ${article} only when published`,
    );
  }
  if (featured.some((article) => links.has(article))) {
    assert.ok(links.has("/notes/"), "Featured notes must link to the archive");
  }
}
for (const { id } of servicePages) {
  assert.ok(home.has(servicePath(id)), `Home needs a real link to ${id}`);
  assert.ok(
    mainLinks("/process/").has(servicePath(id)),
    `Process example for ${id} needs a service link`,
  );
}

const article = `/notes/${jellyfinNote.slug}/`;
const published = htmlByPath.has(article);
for (const path of ["/", "/profile/", servicePath("multimedia")]) {
  assert.equal(
    mainLinks(path).has(article),
    published && path === servicePath("multimedia"),
    `${path} must reserve the Jellyfin feature for the multimedia service`,
  );
}
const notes = htmlByPath.get("/notes/")!;
// Follow the real pagination links. Older articles may leave the first page.
const archive = new Set<string>();
let listing = notes;
for (let page = 1; ; page++) {
  const root = JSDOM.fragment(listing);
  for (const link of root.querySelectorAll("main article h2 a")) {
    archive.add(link.getAttribute("href")!);
  }
  const next = `/notes/?page=${page + 1}`;
  if (!root.querySelector(`main nav a[href="${next}"]`)) break;
  assert(page < urls.length, "Archive pagination must end");
  const response = await fetchPath(next, "manual");
  assert.equal(response.status, 200);
  listing = await response.text();
}
assert.deepEqual(
  archive,
  new Set(
    [...htmlByPath.keys()].filter((path) => /^\/notes\/[^/]+\/$/.test(path)),
  ),
  "Archive and sitemap must expose the same published notes, including Jellyfin",
);
if (
  urls.some(
    (url) =>
      new URL(url).pathname.startsWith("/notes/") &&
      new URL(url).pathname !== "/notes/",
  )
) {
  const firstArticle = JSDOM.fragment(notes).querySelector("main article");
  assert.match(
    firstArticle?.textContent ?? "",
    /^\s*01/,
    "Even a single published note should be numbered.",
  );
}
if (published) {
  assert.ok(
    mainLinks(article).has(servicePath("multimedia")),
    "Connect the Jellyfin test to its service",
  );
  assert.ok(
    mainLinks(article).has("/profile/"),
    "The byline must link to the author",
  );
}

for (const path of links) {
  const response = await fetchPath(path);
  assert.equal(response.status, 200, `Broken internal link: ${path}`);
}
for (const path of images) {
  const response = await fetchPath(path);
  assert.equal(response.status, 200, `Broken image: ${path}`);
  assert.match(
    response.headers.get("content-type") || "",
    /^image\//,
    `Expected an image: ${path}`,
  );
}
console.log(
  `SEO HTTP checks passed: ${urls.length} sitemap pages, ${links.size} internal links, ${images.size} images; all ${servicePages.length} services discoverable without JavaScript.`,
);
