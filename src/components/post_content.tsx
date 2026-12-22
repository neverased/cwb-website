import { IS_CODE } from "@payloadcms/richtext-lexical/lexical";
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText,
} from "@payloadcms/richtext-lexical/react";
import Link from "next/link";

import { jellyfinNote } from "@/lib/jellyfin_note";
import { selectedNote } from "@/lib/selected_notes";
import { findService, servicePath } from "@/lib/services";
import type { Post } from "@/payload-types";

import { NotesContents } from "./notes_contents";

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  quote: ({ node, nodesToJSX }) => {
    // The CMS stores multiline examples as code-formatted lines inside a quote.
    let example = "";
    for (const child of node.children) {
      if (child.type === "linebreak") example += "\n";
      else if (
        child.type === "text" &&
        "format" in child &&
        child.format === IS_CODE &&
        "text" in child &&
        typeof child.text === "string"
      )
        example += child.text;
      else
        return <blockquote>{nodesToJSX({ nodes: node.children })}</blockquote>;
    }
    return (
      <pre tabIndex={0}>
        <code>{example}</code>
      </pre>
    );
  },
  ...LinkJSXConverter({
    internalDocToHref: ({ linkNode }) => {
      const doc = linkNode.fields.doc?.value;
      return typeof doc === "object" &&
        doc &&
        "slug" in doc &&
        typeof doc.slug === "string"
        ? `/notes/${doc.slug}/`
        : "/notes/";
    },
  }),
});

function headingText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  if ("text" in node && typeof node.text === "string") return node.text;
  if ("type" in node && node.type === "linebreak") return " ";
  return "children" in node && Array.isArray(node.children)
    ? node.children.map(headingText).join("")
    : "";
}

function MultimediaLink() {
  return (
    <aside>
      Need to test playback on your own equipment?
      <Link href={servicePath(jellyfinNote.service)}>
        Explore multimedia consulting
      </Link>
    </aside>
  );
}

export function PostContent({ content, slug }: Pick<Post, "content" | "slug">) {
  const related = selectedNote(slug);
  const sections = new Map<number, { id: string; label: string }>();
  content.root.children.forEach((node, index) => {
    if (node.type !== "heading") return;
    const label = headingText(node).replace(/\s+/g, " ").trim();
    if (label)
      sections.set(index, { id: `section-${sections.size + 1}`, label });
  });
  const playback =
    slug === jellyfinNote.slug
      ? [...sections.values()].find(
          ({ label }) => label === jellyfinNote.playbackHeading,
        )
      : undefined;
  const withHeadings: JSXConvertersFunction = (args) => ({
    ...converters(args),
    heading: ({ childIndex, node, parent, nodesToJSX }) => {
      const section =
        parent.type === "root" ? sections.get(childIndex) : undefined;
      const Tag = node.tag === "h3" || node.tag === "h4" ? node.tag : "h2";
      const heading = (
        <Tag id={section?.id} tabIndex={section ? -1 : undefined}>
          {nodesToJSX({ nodes: node.children })}
        </Tag>
      );
      if (section && section === playback) {
        return (
          <>
            <MultimediaLink />
            {heading}
          </>
        );
      }
      return heading;
    },
  });
  return (
    <>
      {sections.size > 0 && <NotesContents sections={[...sections.values()]} />}
      <div>
        <RichText data={content} converters={withHeadings} />
        {slug === jellyfinNote.slug && !playback && <MultimediaLink />}
        {related && (
          <aside>
            {related.question}
            <Link href={servicePath(related.service)}>
              {findService(related.service)?.label}
            </Link>
          </aside>
        )}
      </div>
    </>
  );
}
