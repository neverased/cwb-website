import { createHmac } from "node:crypto";

import config from "@payload-config";
import { getPayload } from "payload";

import { getClientAddress } from "@/lib/client_address";

import { verifyQuotePassword } from "./credentials";
import { quoteSecret } from "./server";

const MAX_ATTEMPTS = 10;

function sourceKey(publicId: string, headers: Headers) {
  const address = getClientAddress(headers);
  return createHmac("sha256", quoteSecret())
    .update(`quote-unlock-v2:${publicId}:${address}`)
    .digest("hex");
}

export async function checkQuoteUnlock(
  publicId: string,
  headers: Headers,
  password: string,
  passwordHash: string,
): Promise<
  | { outcome: "verified" | "incorrect" | "busy" }
  | { outcome: "limited"; retryAfter: number }
> {
  const key = sourceKey(publicId, headers);
  const payload = await getPayload({ config });
  const client = await payload.db.pool.connect();
  let releaseError: Error | undefined;
  try {
    await client.query("BEGIN");
    // SKIP LOCKED never queues password work. The two rows and their cooldown
    // are shared by all processes. A disconnected worker releases its row lock.
    const slot = await client.query<{ id: number }>(
      `SELECT id FROM quote_password_slots WHERE available_at <= clock_timestamp()
       ORDER BY available_at, id LIMIT 1 FOR UPDATE SKIP LOCKED`,
    );
    if (!slot.rowCount) {
      await client.query("ROLLBACK");
      return { outcome: "busy" };
    }

    // New source keys can only be created by paced admissions.
    const attempts = await client.query<{ attempts: number; reset_at: Date }>(
      `INSERT INTO quote_rate_limits (key, attempts, reset_at)
       VALUES ($1, 1, CURRENT_TIMESTAMP + INTERVAL '15 minutes')
       ON CONFLICT (key) DO UPDATE SET
         attempts = CASE WHEN quote_rate_limits.reset_at <= CURRENT_TIMESTAMP
           THEN 1 ELSE least(quote_rate_limits.attempts + 1, $2::integer + 1) END,
         reset_at = CASE WHEN quote_rate_limits.reset_at <= CURRENT_TIMESTAMP
           THEN CURRENT_TIMESTAMP + INTERVAL '15 minutes' ELSE quote_rate_limits.reset_at END
       RETURNING attempts, reset_at`,
      [key, MAX_ATTEMPTS],
    );
    const attempt = attempts.rows[0];
    if (attempt.attempts > MAX_ATTEMPTS) {
      await client.query("COMMIT");
      return {
        outcome: "limited",
        retryAfter: Math.max(
          1,
          Math.ceil((attempt.reset_at.getTime() - Date.now()) / 1000),
        ),
      };
    }
    // Prune more expired keys than each admission can create. Skip rows
    // refreshed by another transaction that is verifying its password.
    await client.query(
      `DELETE FROM quote_rate_limits WHERE key IN (
         SELECT key FROM quote_rate_limits WHERE reset_at <= CURRENT_TIMESTAMP
         ORDER BY reset_at LIMIT 256 FOR UPDATE SKIP LOCKED
       )`,
    );
    await client.query(
      `UPDATE quote_password_slots SET available_at = clock_timestamp() + INTERVAL '125 milliseconds'
       WHERE id = $1`,
      [slot.rows[0].id],
    );
    const valid = await verifyQuotePassword(password, passwordHash);
    await client.query("COMMIT");
    return { outcome: valid ? "verified" : "incorrect" };
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      releaseError =
        rollbackError instanceof Error
          ? rollbackError
          : new Error("Rollback failed");
    }
    throw error;
  } finally {
    client.release(releaseError);
  }
}
