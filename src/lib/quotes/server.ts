import { createHash } from "node:crypto";

import config from "@payload-config";
import { cookies, headers } from "next/headers";
import { getPayload } from "payload";

import { calculateQuote } from "./calculations";
import {
  createQuoteSession,
  QUOTE_SESSION_SECONDS,
  quoteRevision,
  verifyQuoteSession,
} from "./credentials";
import { extractQuoteContent } from "./presentation";
import type { PublicQuote, QuoteAcceptance, QuoteSelection } from "./types";

export const QUOTE_PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
} as const;

export const quoteCookieName = (publicId: string) => `cwb_quote_${publicId}`;
export const validPublicId = (value: string) => /^[a-f0-9]{32}$/.test(value);

export function quoteSecret(): string {
  const secret = process.env.PAYLOAD_SECRET;
  if (!secret || secret.length < 32)
    throw new Error("Quote signing is not configured");
  return secret;
}

export async function getQuoteRecord(publicId: string, draft = false) {
  if (!validPublicId(publicId)) return null;
  const payload = await getPayload({ config });
  // Explicit privileged read at the security boundary. No result leaves this
  // module until the per-document grant (or staff preview) has been verified.
  const result = await payload.find({
    collection: "quotes",
    where: { publicId: { equals: publicId } },
    limit: 1,
    depth: 0,
    draft,
    overrideAccess: true,
    showHiddenFields: true,
  });
  return result.docs[0] ?? null;
}

type QuoteRecord = NonNullable<Awaited<ReturnType<typeof getQuoteRecord>>>;

const grantDigest = (token: string) =>
  createHash("sha256").update(token).digest("hex");

export async function grantQuoteAccess(
  record: QuoteRecord,
): Promise<string | null> {
  const token = createQuoteSession(
    record.publicId!,
    record.passwordHash!,
    quoteSecret(),
  );
  const payload = await getPayload({ config });
  const issued = await payload.db.pool.query(
    `WITH expired AS (DELETE FROM quote_grants WHERE expires_at <= CURRENT_TIMESTAMP)
     INSERT INTO quote_grants (token_digest, quote_id, expires_at)
     SELECT $1, id, CURRENT_TIMESTAMP + $3 * INTERVAL '1 second' FROM quotes
     WHERE id = $2 AND password_hash = $4 AND _status = 'published' AND access_enabled
       AND (access_expires_at IS NULL OR access_expires_at > CURRENT_TIMESTAMP)`,
    [grantDigest(token), record.id, QUOTE_SESSION_SECONDS, record.passwordHash],
  );
  return issued.rowCount === 1 ? token : null;
}

export async function revokeQuoteGrant(
  publicId: string,
  token: string | undefined,
) {
  if (!token || token.length > 1024) return;
  const payload = await getPayload({ config });
  await payload.db.pool.query(
    `DELETE FROM quote_grants g USING quotes q WHERE g.quote_id = q.id
       AND q.public_id = $1 AND g.token_digest = $2`,
    [publicId, grantDigest(token)],
  );
}

export function quoteIsAvailable(
  quote: QuoteRecord,
  now = Date.now(),
): boolean {
  return (
    quote._status === "published" &&
    quote.accessEnabled === true &&
    Boolean(quote.passwordHash) &&
    (!quote.accessExpiresAt || Date.parse(quote.accessExpiresAt) > now)
  );
}

function toPublicQuote(quote: QuoteRecord, preview = false): PublicQuote {
  const content = extractQuoteContent(
    quote as unknown as Record<string, unknown>,
  );
  const revision = preview ? quoteRevision(content) : quote.revision;
  if (!quote.publicId || !revision)
    throw new Error("Quote is not ready for sharing");
  // Neither arbitrary JSON fields nor credentials are spread into client props.
  return {
    ...content,
    publicId: quote.publicId,
    revision,
    allowAcceptance: !preview && quote.allowAcceptance === true,
    acceptance: (quote.acceptance as unknown as QuoteAcceptance) || null,
    ...(preview ? { preview: true } : {}),
  };
}

async function isStaffPreview(): Promise<boolean> {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  return user?.collection === "users";
}

export async function getAuthorizedQuote(publicId: string, preview = false) {
  const staff = preview && (await isStaffPreview());
  const record = await getQuoteRecord(publicId, staff);
  if (!record) return null;
  if (staff) return { record, quote: toPublicQuote(record, true), grant: null };
  if (!quoteIsAvailable(record)) return null;
  const token = (await cookies()).get(quoteCookieName(publicId))?.value;
  if (
    !token ||
    !verifyQuoteSession(token, publicId, record.passwordHash!, quoteSecret())
  )
    return null;
  const grant = grantDigest(token);
  const payload = await getPayload({ config });
  const active = await payload.db.pool.query(
    `SELECT 1 FROM quote_grants g JOIN quotes q ON q.id = g.quote_id
     WHERE g.token_digest = $1 AND q.id = $2 AND g.expires_at > CURRENT_TIMESTAMP
       AND q.password_hash = $3 AND q.revision = $4 AND q._status = 'published' AND q.access_enabled
       AND (q.access_expires_at IS NULL OR q.access_expires_at > CURRENT_TIMESTAMP)`,
    [grant, record.id, record.passwordHash, record.revision],
  );
  if (!active.rowCount) return null;
  return { record, quote: toPublicQuote(record), grant };
}

export async function getQuotePage(
  publicId: string,
  preview = false,
): Promise<
  | { kind: "unavailable" }
  | { kind: "locked" }
  | { kind: "incomplete" }
  | { kind: "open"; quote: PublicQuote }
> {
  const authorized = await getAuthorizedQuote(publicId, preview);
  if (authorized) {
    if (authorized.quote.preview) {
      try {
        if (!authorized.quote.packages.length) return { kind: "incomplete" };
        for (const pkg of authorized.quote.packages) {
          calculateQuote(authorized.quote, {
            packageId: pkg.id,
            addonIds: authorized.quote.addons.map((addon) => addon.id),
          });
        }
        if (
          !Number.isFinite(Date.parse(authorized.quote.validUntil)) ||
          !Number.isFinite(Date.parse(authorized.quote.issuedAt))
        )
          return { kind: "incomplete" };
      } catch {
        return { kind: "incomplete" };
      }
    }
    return { kind: "open", quote: authorized.quote };
  }
  const record = await getQuoteRecord(publicId);
  return record && quoteIsAvailable(record)
    ? { kind: "locked" }
    : { kind: "unavailable" };
}

export async function recordQuoteAcceptance(
  record: QuoteRecord,
  quote: PublicQuote,
  grant: string,
  selection: QuoteSelection,
  identity: { name: string; email: string },
): Promise<QuoteAcceptance | null> {
  const payload = await getPayload({ config });
  const snapshot = extractQuoteContent(
    quote as unknown as Record<string, unknown>,
  );
  const acceptance: QuoteAcceptance = {
    ...identity,
    acceptedAt: new Date().toISOString(),
    revision: quote.revision,
    selection,
    totals: calculateQuote(snapshot, selection),
    snapshot,
  };
  // One statement is the concurrency boundary. Publication, revocation, expiry,
  // password rotation and prior acceptance are checked again under the row lock.
  // The companion DB trigger prevents changing accepted content afterwards.
  const result = await payload.db.pool.query(
    `WITH active_grant AS MATERIALIZED (
       SELECT 1 FROM quote_grants WHERE token_digest = $5 AND quote_id = $2
         AND expires_at > clock_timestamp() FOR UPDATE
     )
     UPDATE quotes SET acceptance = $1::jsonb, updated_at = CURRENT_TIMESTAMP
     WHERE id = $2 AND revision = $3 AND password_hash = $4
       AND EXISTS (SELECT 1 FROM active_grant)
       AND _status = 'published' AND access_enabled = true
       AND allow_acceptance = true AND acceptance IS NULL
       AND valid_until > CURRENT_TIMESTAMP
       AND (access_expires_at IS NULL OR access_expires_at > CURRENT_TIMESTAMP)
     RETURNING id`,
    [
      JSON.stringify(acceptance),
      record.id,
      quote.revision,
      record.passwordHash,
      grant,
    ],
  );
  return result.rowCount === 1 ? acceptance : null;
}
