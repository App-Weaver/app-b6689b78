import { getSql } from "@/lib/db";

let schemaPromise: Promise<void> | null = null;

export async function ensureSchema(): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS game_entries (
          id UUID PRIMARY KEY,
          user_id TEXT NOT NULL,
          catalog_slug TEXT,
          title TEXT NOT NULL,
          cover_url TEXT,
          genres JSONB NOT NULL DEFAULT '[]'::jsonb,
          platform TEXT NOT NULL,
          source TEXT NOT NULL,
          source_note TEXT,
          due_date DATE,
          status TEXT NOT NULL,
          date_added TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          rating SMALLINT CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5)),
          completion_date DATE,
          notes TEXT,
          dlcs JSONB NOT NULL DEFAULT '[]'::jsonb,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        ALTER TABLE game_entries
        ADD COLUMN IF NOT EXISTS dlcs JSONB NOT NULL DEFAULT '[]'::jsonb
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_game_entries_user_status
        ON game_entries (user_id, status)
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_game_entries_user_updated
        ON game_entries (user_id, updated_at DESC)
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS user_platforms (
          user_id TEXT PRIMARY KEY,
          active_platforms JSONB NOT NULL DEFAULT '[]'::jsonb,
          not_interested_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        ALTER TABLE user_platforms
        ADD COLUMN IF NOT EXISTS not_interested_slugs JSONB NOT NULL DEFAULT '[]'::jsonb
      `;
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }

  await schemaPromise;
  return true;
}
