import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { ensureSchema } from "@/lib/schema";
import { isValidGameSource, isValidGameStatus } from "@/lib/types";
import { mapRowToGameEntry, sanitizeDlcEntries } from "@/lib/game-mapper";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function sanitizeOptionalDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : null;
}

function sanitizeOptionalText(value: unknown, maxLen: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : null;
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to update games." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "Invalid game ID." }, { status: 400 });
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
  const userIds = getSessionUserIds(session);

  const existingRows = await sql`
    SELECT id, catalog_slug, title, cover_url, genres, platform, source, source_note,
           due_date, status, date_added, rating, completion_date, notes, dlcs, updated_at
    FROM game_entries
    WHERE id = ${id} AND user_id = ANY(${userIds})
    LIMIT 1
  `;

  if (!existingRows[0]) {
    return NextResponse.json({ error: "Game not found." }, { status: 404 });
  }

  const current = mapRowToGameEntry(existingRows[0] as Record<string, unknown>);

  const nextTitle =
    "title" in body ? sanitizeOptionalText(body.title, 180) ?? current.title : current.title;
  const nextPlatform =
    "platform" in body
      ? sanitizeOptionalText(body.platform, 80) ?? current.platform
      : current.platform;
  const nextSource =
    "source" in body && isValidGameSource(body.source) ? body.source : current.source;
  const nextSourceNote =
    "sourceNote" in body ? sanitizeOptionalText(body.sourceNote, 120) : current.sourceNote;
  const nextDueDate =
    nextSource === "Local Library"
      ? "dueDate" in body
        ? sanitizeOptionalDate(body.dueDate)
        : current.dueDate
      : null;
  const nextStatus =
    "status" in body && isValidGameStatus(body.status) ? body.status : current.status;

  let nextRating = current.rating;
  if ("rating" in body) {
    if (body.rating === null || body.rating === "") {
      nextRating = null;
    } else {
      const parsed = Number(body.rating);
      nextRating = Number.isInteger(parsed) && parsed >= 1 && parsed <= 5 ? parsed : current.rating;
    }
  }

  const nextCompletionDate =
    "completionDate" in body
      ? sanitizeOptionalDate(body.completionDate)
      : current.completionDate;
  const nextNotes = "notes" in body ? sanitizeOptionalText(body.notes, 1000) : current.notes;
  const nextDlcs = "dlcs" in body ? sanitizeDlcEntries(body.dlcs) : current.dlcs;

  const updatedRows = await sql`
    UPDATE game_entries
    SET title = ${nextTitle},
        platform = ${nextPlatform},
        source = ${nextSource},
        source_note = ${nextSourceNote},
        due_date = ${nextDueDate},
        status = ${nextStatus},
        rating = ${nextRating},
        completion_date = ${nextCompletionDate},
        notes = ${nextNotes},
        dlcs = ${JSON.stringify(nextDlcs)}::jsonb,
        updated_at = NOW()
    WHERE id = ${id} AND user_id = ANY(${userIds})
    RETURNING id, catalog_slug, title, cover_url, genres, platform, source, source_note,
              due_date, status, date_added, rating, completion_date, notes, dlcs, updated_at
  `;

  return NextResponse.json({
    game: mapRowToGameEntry(updatedRows[0] as Record<string, unknown>),
  });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to delete games." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "Invalid game ID." }, { status: 400 });
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  await ensureSchema();
  const userIds = getSessionUserIds(session);

  const deleted = await sql`
    DELETE FROM game_entries
    WHERE id = ${id} AND user_id = ANY(${userIds})
    RETURNING id
  `;

  if (!deleted[0]) {
    return NextResponse.json({ error: "Game not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, id });
}
