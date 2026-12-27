import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { mapRowToGameEntry, sanitizeDlcEntries } from "@/lib/game-mapper";
import { ensureSchema } from "@/lib/schema";
import {
  isValidGameSource,
  isValidGameStatus,
  type GameDlcEntry,
  type GameEntry,
  type GameSource,
  type GameStatus,
} from "@/lib/types";

function sanitizeOptionalDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : null;
}

function sanitizeOptionalText(value: unknown, maxLen: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
}

function sanitizeCoverUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed.slice(0, 600);
  }
  return null;
}

function sanitizeGenres(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const unique = new Set<string>();
  for (const item of value) {
    if (typeof item === "string" && item.trim()) {
      unique.add(item.trim().slice(0, 40));
    }
    if (unique.size >= 8) break;
  }
  return Array.from(unique);
}

function sanitizeRating(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const num = Number(value);
  if (!Number.isInteger(num) || num < 1 || num > 5) return null;
  return num;
}

type ValidatedEntry = {
  title: string;
  catalogSlug: string | null;
  coverUrl: string | null;
  genres: string[];
  platform: string;
  source: GameSource;
  sourceNote: string | null;
  dueDate: string | null;
  status: GameStatus;
  rating: number | null;
  completionDate: string | null;
  notes: string | null;
  dlcs: GameDlcEntry[];
};

function validateEntryPayload(body: Record<string, unknown>): ValidatedEntry | { error: string } {
  const title = sanitizeOptionalText(body.title, 180);
  if (!title) return { error: "Game title is required." };

  const platform = sanitizeOptionalText(body.platform, 80);
  if (!platform) return { error: "Platform is required." };

  if (!isValidGameSource(body.source)) {
    return { error: "Invalid source option." };
  }

  if (!isValidGameStatus(body.status)) {
    return { error: "Invalid status option." };
  }

  const dueDate = body.source === "Local Library" ? sanitizeOptionalDate(body.dueDate) : null;
  const completionDate = sanitizeOptionalDate(body.completionDate);

  return {
    title,
    catalogSlug: sanitizeOptionalText(body.catalogSlug, 120),
    coverUrl: sanitizeCoverUrl(body.coverUrl),
    genres: sanitizeGenres(body.genres),
    platform,
    source: body.source,
    sourceNote: sanitizeOptionalText(body.sourceNote, 120),
    dueDate,
    status: body.status,
    rating: sanitizeRating(body.rating),
    completionDate,
    notes: sanitizeOptionalText(body.notes, 1000),
    dlcs: sanitizeDlcEntries(body.dlcs),
  };
}

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to access your cloud library." }, { status: 401 });
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  await ensureSchema();
  const userIds = getSessionUserIds(session);

  const rows = await sql`
    SELECT id, catalog_slug, title, cover_url, genres, platform, source, source_note,
           due_date, status, date_added, rating, completion_date, notes, dlcs, updated_at
    FROM game_entries
    WHERE user_id = ANY(${userIds})
    ORDER BY date_added DESC
  `;

  return NextResponse.json({
    games: rows.map((row) => mapRowToGameEntry(row as Record<string, unknown>)),
  });
}

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to save games." }, { status: 401 });
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  await ensureSchema();

  // Support bulk sync of local games when signing in
  if (Array.isArray(body.items)) {
    const items = body.items.slice(0, 100);
    const created: GameEntry[] = [];
    for (const rawItem of items) {
      if (!rawItem || typeof rawItem !== "object") continue;
      const validated = validateEntryPayload(rawItem as Record<string, unknown>);
      if ("error" in validated) continue;
      const id = crypto.randomUUID();
      const rows = await sql`
        INSERT INTO game_entries (
          id, user_id, catalog_slug, title, cover_url, genres, platform,
          source, source_note, due_date, status, rating, completion_date, notes, dlcs
        )
        VALUES (
          ${id}, ${session.user.id}, ${validated.catalogSlug}, ${validated.title},
          ${validated.coverUrl}, ${JSON.stringify(validated.genres)}::jsonb, ${validated.platform},
          ${validated.source}, ${validated.sourceNote}, ${validated.dueDate},
          ${validated.status}, ${validated.rating}, ${validated.completionDate}, ${validated.notes},
          ${JSON.stringify(validated.dlcs)}::jsonb
        )
        RETURNING id, catalog_slug, title, cover_url, genres, platform, source, source_note,
                  due_date, status, date_added, rating, completion_date, notes, dlcs, updated_at
      `;
      if (rows[0]) {
        created.push(mapRowToGameEntry(rows[0] as Record<string, unknown>));
      }
    }
    return NextResponse.json({ games: created }, { status: 201 });
  }

  const validated = validateEntryPayload(body);
  if ("error" in validated) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const id = crypto.randomUUID();
  const rows = await sql`
    INSERT INTO game_entries (
      id, user_id, catalog_slug, title, cover_url, genres, platform,
      source, source_note, due_date, status, rating, completion_date, notes, dlcs
    )
    VALUES (
      ${id}, ${session.user.id}, ${validated.catalogSlug}, ${validated.title},
      ${validated.coverUrl}, ${JSON.stringify(validated.genres)}::jsonb, ${validated.platform},
      ${validated.source}, ${validated.sourceNote}, ${validated.dueDate},
      ${validated.status}, ${validated.rating}, ${validated.completionDate}, ${validated.notes},
      ${JSON.stringify(validated.dlcs)}::jsonb
    )
    RETURNING id, catalog_slug, title, cover_url, genres, platform, source, source_note,
              due_date, status, date_added, rating, completion_date, notes, dlcs, updated_at
  `;

  return NextResponse.json(
    { game: mapRowToGameEntry(rows[0] as Record<string, unknown>) },
    { status: 201 },
  );
}
