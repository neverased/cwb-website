import Link from "next/link";
import { connection } from "next/server";

import { jellyfinNote } from "@/lib/jellyfin_note";
import { formatPostDate, getPublishedNoteSummaries } from "@/lib/posts";
import { curateNotes, selectedNotes } from "@/lib/selected_notes";

import { Arrow } from "./arrow";
import styles from "./featured_note.module.css";

// This optional link should not block the rest of the page if Payload is slow.
async function lookupNotes(slugs: string[]) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getPublishedNoteSummaries(slugs),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), 300);
      }),
    ]);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function FeaturedNote({ compact = false }: { compact?: boolean }) {
  // The build has no database. Check the publication state at request time so
  // removing an article in Payload also removes its links from these pages.
  await connection();
  const published = await lookupNotes(
    compact ? [jellyfinNote.slug] : selectedNotes.map(({ slug }) => slug),
  );
  if (!published?.length) return null;
  if (compact) {
    return (
      <Link href={`/notes/${jellyfinNote.slug}/`} className="text-link">
        How I tested hardware acceleration in Jellyfin on QNAP <Arrow />
      </Link>
    );
  }

  return (
    <section className={styles.notes} aria-labelledby="notes-title">
      <div>
        <h2 className="section-title" id="notes-title">
          Technical notes.
        </h2>
        <Link href="/notes/" className="text-link">
          Browse notes <Arrow />
        </Link>
      </div>
      <div>
        {curateNotes(published).map((note) => (
          <article key={note.slug}>
            {note.publishedAt && (
              <time dateTime={note.publishedAt}>
                {formatPostDate(note.publishedAt)}
              </time>
            )}
            <h3>
              <Link href={`/notes/${note.slug}/`}>
                {note.title} <Arrow />
              </Link>
            </h3>
            <p>{note.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
