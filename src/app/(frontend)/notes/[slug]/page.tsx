import "highlight.js/styles/github-dark.css";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Arrow } from "@/components/arrow";
import { PostContent } from "@/components/post_content";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import { jellyfinNote } from "@/lib/jellyfin_note";
import { getPostImageSchema, getPostSocialImage } from "@/lib/post_seo";
import { getPublishedPost } from "@/lib/posts";
import { selectedNote } from "@/lib/selected_notes";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  PERSON_ID,
  PERSON_NAME,
  personGraphNode,
  PUBLIC_ROBOTS,
  SITE_NAME,
  WEBSITE_ID,
  websiteGraphNode,
} from "@/lib/seo";

import { NoteIntro } from "../note_intro";
import styles from "./post.module.css";

export const dynamic = "force-dynamic";

type Args = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  const images = [getPostSocialImage(post)];
  const jellyfin = post.slug === jellyfinNote.slug;
  const title = jellyfin ? jellyfinNote.title : post.title;
  const description = jellyfin ? jellyfinNote.description : post.excerpt;
  return {
    title: jellyfin ? title : `${title} | ${PERSON_NAME}`,
    description,
    robots: PUBLIC_ROBOTS,
    authors: [{ name: PERSON_NAME, url: absoluteUrl("/profile/") }],
    alternates: { canonical: absoluteUrl(`/notes/${post.slug}/`) },
    openGraph: {
      type: "article",
      title,
      description,
      url: absoluteUrl(`/notes/${post.slug}/`),
      siteName: SITE_NAME,
      locale: "en_US",
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt,
      authors: [absoluteUrl("/profile/")],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export default async function PostPage({ params }: Args) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  const serviceId =
    post.slug === jellyfinNote.slug
      ? jellyfinNote.service
      : selectedNote(post.slug)?.service;
  const image = getPostImageSchema(post);
  const path = `/notes/${post.slug}/`;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Notes", path: "/notes/" },
    { name: post.title, path },
  ]);
  return (
    <SiteShell currentPath="/notes" serviceId={serviceId}>
      <StructuredData
        data={buildJsonLdGraph([
          websiteGraphNode,
          personGraphNode,
          breadcrumb,
          {
            "@type": "WebPage",
            "@id": absoluteUrl(`${path}#webpage`),
            url: absoluteUrl(path),
            name: post.title,
            description: post.excerpt,
            inLanguage: "en",
            isPartOf: { "@id": WEBSITE_ID },
            breadcrumb: { "@id": breadcrumb["@id"] },
            mainEntity: { "@id": absoluteUrl(`${path}#article`) },
            primaryImageOfPage: image,
          },
          {
            "@type": "BlogPosting",
            "@id": absoluteUrl(`${path}#article`),
            url: absoluteUrl(path),
            headline: post.title,
            description: post.excerpt,
            inLanguage: "en",
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: {
              "@id": PERSON_ID,
            },
            publisher: { "@id": PERSON_ID },
            mainEntityOfPage: { "@id": absoluteUrl(`${path}#webpage`) },
            image,
          },
        ])}
      />
      <article className={styles.post} id="note-top" tabIndex={-1}>
        <Link className="text-link" href="/notes/">
          <Arrow direction="left" size={17} /> Technical notes
        </Link>
        <NoteIntro post={post} />
        <div className={styles.content}>
          <PostContent content={post.content} slug={post.slug} />
        </div>
        <a className="text-link" href="#note-top">
          <Arrow direction="left" size={17} /> Back to the top
        </a>
      </article>
      <ContactCallout serviceId={serviceId} />
    </SiteShell>
  );
}
