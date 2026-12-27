import { PlayQueueApp } from "@/components/playqueue/playqueue-app";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { DEFAULT_ACTIVE_PLATFORMS, PLATFORM_CATALOG } from "@/lib/platforms";
import { ensureSchema } from "@/lib/schema";
import { mapRowToGameEntry } from "@/lib/game-mapper";
import type { GameEntry } from "@/lib/types";

const VALID_PLATFORMS = new Set(PLATFORM_CATALOG.map((p) => p.name));

export default async function HomePage() {
  const session = await getServerSession();
  if (!session) {
    return <PlayQueueApp initialUser={null} />;
  }

  let initialGames: GameEntry[] | undefined;
  let initialPlatforms: string[] | undefined;
  let initialNotInterestedSlugs: string[] | undefined;

  const sql = getSql();
  if (sql) {
    try {
      await ensureSchema();
      const userIds = getSessionUserIds(session);

      const [gameRows, platformRows] = await Promise.all([
        sql`
          SELECT id, catalog_slug, title, cover_url, genres, platform, source, source_note,
                 due_date, status, date_added, rating, completion_date, notes, dlcs, updated_at
          FROM game_entries
          WHERE user_id = ANY(${userIds})
          ORDER BY date_added DESC
        `,
        sql`
          SELECT active_platforms, not_interested_slugs
          FROM user_platforms
          WHERE user_id = ANY(${userIds})
          ORDER BY updated_at DESC
          LIMIT 1
        `,
      ]);

      initialGames = gameRows.map((row) => mapRowToGameEntry(row as Record<string, unknown>));

      const stored = platformRows[0]?.active_platforms;
      if (Array.isArray(stored)) {
        const cleaned = stored.filter(
          (p): p is string => typeof p === "string" && VALID_PLATFORMS.has(p),
        );
        initialPlatforms = cleaned.length > 0 ? cleaned : DEFAULT_ACTIVE_PLATFORMS;
      } else {
        initialPlatforms = DEFAULT_ACTIVE_PLATFORMS;
      }

      const storedNotInterested = platformRows[0]?.not_interested_slugs;
      if (Array.isArray(storedNotInterested)) {
        initialNotInterestedSlugs = storedNotInterested.filter(
          (s): s is string => typeof s === "string" && s.trim().length > 0,
        );
      } else {
        initialNotInterestedSlugs = [];
      }
    } catch {
      // Fall back to client cache if DB is temporarily unreachable
    }
  }

  return (
    <PlayQueueApp
      initialUser={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
      }}
      initialGames={initialGames}
      initialPlatforms={initialPlatforms}
      initialNotInterestedSlugs={initialNotInterestedSlugs}
    />
  );
}
