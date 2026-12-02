import {
  type MigrateDownArgs,
  type MigrateUpArgs,
  sql,
} from "@payloadcms/db-postgres";

// Application-owned tables are managed here, outside Payload's collection schema.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE quote_grants (
      token_digest text PRIMARY KEY,
      quote_id integer NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
      expires_at timestamptz NOT NULL
    );
    CREATE INDEX quote_grants_expiry_idx ON quote_grants (expires_at);
    CREATE INDEX quote_grants_quote_idx ON quote_grants (quote_id);
    CREATE INDEX quote_rate_limits_expiry_idx ON quote_rate_limits (reset_at);
    CREATE TABLE quote_password_slots (
      id smallint PRIMARY KEY CHECK (id IN (1, 2)),
      available_at timestamptz NOT NULL DEFAULT '-infinity'
    );
    INSERT INTO quote_password_slots (id) VALUES (1), (2);
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql`DROP TABLE quote_password_slots; DROP INDEX quote_rate_limits_expiry_idx; DROP TABLE quote_grants;`,
  );
}
