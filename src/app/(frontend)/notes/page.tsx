import Link from "next/link";
import { notFound } from "next/navigation";

import { Arrow } from "@/components/arrow";
import { ContactCallout, SiteShell } from "@/components/site_shell";
import { StructuredData } from "@/components/structured_data";
import { jellyfinNote } from "@/lib/jellyfin_note";
import { getPublishedPosts } from "@/lib/posts";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildJsonLdGraph,
  buildMetadata,
  buildWebPageNode,
  PERSON_ID,
  personGraphNode,
  websiteGraphNode,
} from "@/lib/seo";
import { servicePath } from "@/lib/service_pages";
import { findService } from "@/lib/services";
import { noteQueue } from "@/static/siteContent";

import { NoteIntro } from "./note_intro";
import styles from "./notes.module.css";

export const dynamic = "force-dynamic";

const NOTES_TITLE = "Technical Notes on QA, Delivery & AI | Wojciech Bajer";

type Args = {
  searchParams: Promise<{ page?: string | string[] }>;
};

async function getListing(searchParams: Args["searchParams"]) {
  const { page: rawPage } = await searchParams;
  const page = rawPage === undefined ? 1 : Number(rawPage);
  if (Array.isArray(rawPage) || !Number.isSafeInteger(page) || page < 1)
    notFound();
  const posts = await getPublishedPosts(page);
  if (page > 1 && page > posts.totalPages) notFound();
  const path = page === 1 ? "/notes/" : `/notes/?page=${page}`;
  const title =
    page === 1
      ? NOTES_TITLE
      : `Technical Notes — Page ${page} | Wojciech Bajer`;
  const description =
    posts.totalDocs === 1 && posts.docs[0]?.slug === jellyfinNote.slug
      ? "Read how I checked hardware transcoding on a QNAP NAS, which tests I ran and what still needs to be verified on a playback device."
      : "Practical examples of release decisions, AI evaluation and technical audits, with checks you can run on your own systems.";
  return { page, posts, path, title, description };
}

export async function generateMetadata({ searchParams }: Args) {
  const { path, title, description } = await getListing(searchParams);
  return buildMetadata({ title, description, path });
}

export default async function NotesPage({ searchParams }: Args) {
  const { page, posts, path, title, description } =
    await getListing(searchParams);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Notes", path: "/notes/" },
    ...(page > 1 ? [{ name: `Page ${page}`, path }] : []),
  ]);
  const listId = absoluteUrl(`${path}#posts`);
  const notesPageJsonLd = buildJsonLdGraph([
    websiteGraphNode,
    personGraphNode,
    breadcrumbJsonLd,
    ...(posts.docs.length
      ? [
          {
            "@type": "ItemList",
            "@id": listId,
            itemListElement: posts.docs.map((post, index) => ({
              "@type": "ListItem",
              position: (page - 1) * posts.limit + index + 1,
              url: absoluteUrl(`/notes/${post.slug}/`),
              name: post.title,
            })),
          },
        ]
      : []),
    buildWebPageNode({
      type: "CollectionPage",
      name: title,
      description,
      path,
      breadcrumbId: breadcrumbJsonLd["@id"],
      about: [{ "@id": PERSON_ID }],
      mainEntity: posts.docs.length ? { "@id": listId } : undefined,
    }),
  ]);

  return (
    <SiteShell currentPath="/notes">
      <StructuredData data={notesPageJsonLd} />
      <header className={styles.lead}>
        <h1>
          Technical <span>notes.</span>
        </h1>
        <p>What I tested, what worked and which questions are still open.</p>
      </header>
      <section aria-label="Published notes">
        {posts.docs.length ? (
          posts.docs.map((post, index) => (
            <article key={post.id}>
              <NoteIntro
                post={post}
                preview
                number={(page - 1) * posts.limit + index + 1}
              />
            </article>
          ))
        ) : (
          <p className={styles.empty}>No notes published yet.</p>
        )}
        {posts.totalPages > 1 && (
          <nav className={styles.pagination} aria-label="Notes pagination">
            {posts.hasPrevPage && (
              <Link href={page === 2 ? "/notes/" : `/notes/?page=${page - 1}`}>
                ← Newer notes
              </Link>
            )}
            <span>
              Page {page} of {posts.totalPages}
            </span>
            {posts.hasNextPage && (
              <Link href={`/notes/?page=${page + 1}`}>Older notes →</Link>
            )}
          </nav>
        )}
      </section>
      <section className={styles.questions} aria-labelledby="questions-title">
        <h2 id="questions-title">
          Questions I can <span>help with.</span>
        </h2>
        <ul>
          {noteQueue.map(({ title, service }) => (
            <li key={service}>
              <Link href={servicePath(service)}>
                <span>
                  {title}
                  <small>{findService(service)?.label}</small>
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactCallout />
    </SiteShell>
  );
}
