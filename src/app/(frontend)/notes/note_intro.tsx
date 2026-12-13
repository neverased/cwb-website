import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/arrow";
import { jellyfinNote } from "@/lib/jellyfin_note";
import { formatPostDate } from "@/lib/posts";
import { PERSON_NAME } from "@/lib/seo";
import type { Post } from "@/payload-types";

import styles from "./notes.module.css";

type Note = Pick<
  Post,
  "title" | "slug" | "excerpt" | "publishedAt" | "coverImage"
>;

function TestDiagram() {
  return (
    <figure className={styles.diagram}>
      <div className={styles.device}>
        <img src="/brand/mark.png" alt="" width={1179} height={355} />
        <span>QNAP TS-AI642</span>
      </div>
      <div
        className={styles.pipeline}
        role="img"
        aria-label="H.264 decoding via RKMPP, scaling via RGA, then encoding via RKMPP."
      >
        <span>
          Decode<small>RKMPP</small>
        </span>
        <Arrow size={25} />
        <span>
          Scale<small>RGA</small>
        </span>
        <Arrow size={25} />
        <span>
          Encode<small>RKMPP</small>
        </span>
      </div>
      <figcaption>
        <strong>H.264 test in the container</strong> A synthetic stream passed
        all three stages. {jellyfinNote.limits}
      </figcaption>
    </figure>
  );
}

export function NoteIntro({
  post,
  preview = false,
  number,
}: {
  post: Note;
  preview?: boolean;
  number?: number;
}) {
  const href = `/notes/${post.slug}/`;
  const cover = typeof post.coverImage === "object" ? post.coverImage : null;
  const jellyfin = post.slug === jellyfinNote.slug;
  const separator = post.title.indexOf(": ");
  return (
    <header className={`${styles.intro} ${preview ? styles.preview : ""}`}>
      <div>
        <div className={styles.author}>
          {number !== undefined && (
            <span>{String(number).padStart(2, "0")}</span>
          )}
          <Link rel="author" href="/profile/">
            <Image
              src="/brand/wojciech-bajer.jpg"
              width={42}
              height={42}
              alt=""
            />
            {PERSON_NAME}
          </Link>
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {formatPostDate(post.publishedAt)}
            </time>
          )}
        </div>
        {preview ? (
          <h2>
            <Link href={href}>{post.title}</Link>
          </h2>
        ) : (
          <h1>
            {separator > 0 ? (
              <>
                {post.title.slice(0, separator + 1)}{" "}
                <span>{post.title.slice(separator + 2)}</span>
              </>
            ) : (
              post.title
            )}
          </h1>
        )}
        <p>{post.excerpt}</p>
        {jellyfin && cover?.url && (
          <p>
            {jellyfinNote.result} {jellyfinNote.limits}
          </p>
        )}
        {preview && (
          <Link className={`text-link ${styles.read}`} href={href}>
            Read the note<span className="sr-only"> {post.title}</span>
            <Arrow />
          </Link>
        )}
      </div>
      {cover?.url ? (
        <img
          className={styles.cover}
          src={cover.url}
          alt={cover.alt || post.title}
          width={cover.width || undefined}
          height={cover.height || undefined}
          loading={number && number > 1 ? "lazy" : undefined}
        />
      ) : jellyfin ? (
        <TestDiagram />
      ) : null}
    </header>
  );
}
