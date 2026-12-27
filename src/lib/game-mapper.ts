import { isValidGameSource, isValidGameStatus, type GameEntry } from "@/lib/types";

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
    updatedAt: formatTimestampColumn(row.updated_at),
  };
}
