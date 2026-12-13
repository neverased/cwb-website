import Link from "next/link";
import { connection } from "next/server";

import { jellyfinNote } from "@/lib/jellyfin_note";
import { formatPostDate, getPublishedNoteDate } from "@/lib/posts";
import { servicePath } from "@/lib/services";

import { Arrow } from "./arrow";
import styles from "./featured_note.module.css";

// This optional link should not block the rest of the page if Payload is slow.
async function lookupNote() {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getPublishedNoteDate(jellyfinNote.slug),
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
  const note = await lookupNote();
  const path = `/notes/${jellyfinNote.slug}/`;

  if (compact) {
    return (
      note && (
        <Link href={path} className="text-link">
          How I tested hardware acceleration in Jellyfin on QNAP <Arrow />
        </Link>
      )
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
      {note && (
        <div>
          {note.publishedAt && (
            <time dateTime={note.publishedAt}>
              {formatPostDate(note.publishedAt)}
            </time>
          )}
          <h3>
            <Link href={path}>
              How I tested Jellyfin on a QNAP NAS <Arrow />
            </Link>
          </h3>
          <p>
            {jellyfinNote.result} {jellyfinNote.limits}
          </p>
          <Link className="text-link" href={servicePath(jellyfinNote.service)}>
            Multimedia systems <Arrow />
          </Link>
        </div>
      )}
    </section>
  );
}
