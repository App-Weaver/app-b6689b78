import {
  isValidGameSource,
  isValidGameStatus,
  type GameDlcEntry,
  type GameEntry,
} from "@/lib/types";

function formatDateColumn(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === "string") {
    const match = /^(\d{4}-\d{2}-\d{2})/.exec(value);
    return match ? match[1] : null;
  }
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const y = value.getUTCFullYear();
    const m = String(value.getUTCMonth() + 1).padStart(2, "0");
    const d = String(value.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  return null;
}

function formatTimestampColumn(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value === "string" && value.trim()) {
    return value;
  }
  return new Date().toISOString();
}

export function sanitizeDlcEntries(value: unknown): GameDlcEntry[] {
  if (!Array.isArray(value)) return [];
  const result: GameDlcEntry[] = [];
  const seenIds = new Set<string>();

  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    const title = typeof item.title === "string" ? item.title.trim().slice(0, 140) : "";
    if (!title) continue;

    const rawId = typeof item.id === "string" && item.id.trim() ? item.id.trim().slice(0, 80) : `dlc-${result.length + 1}`;
    if (seenIds.has(rawId)) continue;
    seenIds.add(rawId);

    const rawRating =
      item.rating === null || item.rating === undefined || item.rating === ""
        ? null
        : Number(item.rating);
    const rating =
      rawRating !== null && Number.isInteger(rawRating) && rawRating >= 1 && rawRating <= 5
        ? rawRating
        : null;

    result.push({
      id: rawId,
      slug: typeof item.slug === "string" && item.slug.trim() ? item.slug.trim().slice(0, 120) : null,
      title,
      status: isValidGameStatus(item.status) ? item.status : "Want to Play",
      completionDate: formatDateColumn(item.completionDate),
      rating,
      notes: typeof item.notes === "string" && item.notes.trim() ? item.notes.trim().slice(0, 400) : null,
      addedAt: formatTimestampColumn(item.addedAt),
    });

    if (result.length >= 30) break;
  }

  return result;
}

export function mapRowToGameEntry(row: Record<string, unknown>): GameEntry {
  const genres = Array.isArray(row.genres)
    ? row.genres.filter((g): g is string => typeof g === "string" && g.trim().length > 0)
    : [];
  const rawRating = typeof row.rating === "number" ? row.rating : Number(row.rating);
  const rating =
    row.rating !== null &&
    row.rating !== undefined &&
    Number.isInteger(rawRating) &&
    rawRating >= 1 &&
    rawRating <= 5
      ? rawRating
      : null;

  return {
    id: String(row.id),
    title: String(row.title),
    catalogSlug: typeof row.catalog_slug === "string" ? row.catalog_slug : null,
    coverUrl: typeof row.cover_url === "string" ? row.cover_url : null,
    genres,
    platform: String(row.platform),
    source: isValidGameSource(row.source) ? row.source : "Home / Owned",
    sourceNote: typeof row.source_note === "string" ? row.source_note : null,
    dueDate: formatDateColumn(row.due_date),
    status: isValidGameStatus(row.status) ? row.status : "Want to Play",
    dateAdded: formatTimestampColumn(row.date_added),
    rating,
    completionDate: formatDateColumn(row.completion_date),
    notes: typeof row.notes === "string" ? row.notes : null,
    dlcs: sanitizeDlcEntries(row.dlcs),
    updatedAt: formatTimestampColumn(row.updated_at),
  };
}
