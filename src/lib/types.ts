export const GAME_STATUSES = [
  "Want to Play",
  "Currently Playing",
  "Completed",
  "Did Not Finish",
] as const;

export type GameStatus = (typeof GAME_STATUSES)[number];

export const GAME_SOURCES = [
  "Home / Owned",
  "Digital Store",
  "Local Library",
  "Subscription Service",
  "Borrowed",
] as const;

export type GameSource = (typeof GAME_SOURCES)[number];

export type ActiveTab = "home" | "library" | "stats" | "platforms";

export type GameDlcEntry = {
  id: string;
  slug: string | null;
  title: string;
  status: GameStatus;
  completionDate: string | null; // YYYY-MM-DD
  rating: number | null; // 1..5
  notes: string | null;
  addedAt: string; // ISO string
};

export type GameEntry = {
  id: string;
  title: string;
  catalogSlug: string | null;
  coverUrl: string | null;
  genres: string[];
  platform: string;
  source: GameSource;
  sourceNote: string | null;
  dueDate: string | null; // YYYY-MM-DD
  status: GameStatus;
  dateAdded: string; // ISO string
  rating: number | null; // 1..5
  completionDate: string | null; // YYYY-MM-DD
  notes: string | null;
  dlcs: GameDlcEntry[];
  updatedAt: string; // ISO string
};

export type CreateGameInput = {
  title: string;
  catalogSlug?: string | null;
  coverUrl?: string | null;
  genres: string[];
  platform: string;
  source: GameSource;
  sourceNote?: string | null;
  dueDate?: string | null;
  status: GameStatus;
  rating?: number | null;
  completionDate?: string | null;
  notes?: string | null;
  dlcs?: GameDlcEntry[];
};

export type UpdateGameInput = Partial<CreateGameInput>;

export type CatalogGame = {
  slug: string;
  title: string;
  year: number;
  coverUrl: string | null;
  genres: string[];
  accent?: string;
  platforms?: string[];
  aliases?: string[];
};

export type DueDateInfo = {
  state: "overdue" | "due-today" | "due-soon" | "upcoming";
  daysDiff: number;
  label: string;
};

export function isValidGameStatus(value: unknown): value is GameStatus {
  return typeof value === "string" && (GAME_STATUSES as readonly string[]).includes(value);
}

export function isValidGameSource(value: unknown): value is GameSource {
  return typeof value === "string" && (GAME_SOURCES as readonly string[]).includes(value);
}

export function getTodayLocalDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDueDateInfo(dueDate: string | null, source: GameSource): DueDateInfo | null {
  if (source !== "Local Library" || !dueDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dueDate.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const target = new Date(year, month, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - today.getTime();
  const daysDiff = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (daysDiff < 0) {
    const overdueDays = Math.abs(daysDiff);
    return {
      state: "overdue",
      daysDiff,
      label: overdueDays === 1 ? "1 day overdue" : `${overdueDays} days overdue`,
    };
  }
  if (daysDiff === 0) {
    return {
      state: "due-today",
      daysDiff: 0,
      label: "Due today",
    };
  }
  if (daysDiff <= 5) {
    return {
      state: "due-soon",
      daysDiff,
      label: daysDiff === 1 ? "Due tomorrow" : `Due in ${daysDiff} days`,
    };
  }
  return {
    state: "upcoming",
    daysDiff,
    label: `Due ${target.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`,
  };
}

export function formatShortDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr);
  if (isoMatch) {
    const d = new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
