"use client";

import type { GameEntry } from "./types";
import { DEFAULT_ACTIVE_PLATFORMS } from "./platforms";

const STORAGE_PREFIX = "playqueue_v1";
const COVER_CACHE_NAME = "playqueue-covers-v1";

function gamesKey(scope: string): string {
  return `${STORAGE_PREFIX}:games:${scope}`;
}

function platformsKey(scope: string): string {
  return `${STORAGE_PREFIX}:platforms:${scope}`;
}

function notInterestedKey(scope: string): string {
  return `${STORAGE_PREFIX}:not-interested:${scope}`;
}

export function loadCachedGames(scope: string): GameEntry[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(gamesKey(scope));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.map((item) => ({
      ...(item as GameEntry),
      dlcs: Array.isArray((item as GameEntry).dlcs) ? (item as GameEntry).dlcs : [],
    }));
  } catch {
    return null;
  }
}

export function saveCachedGames(scope: string, games: GameEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(gamesKey(scope), JSON.stringify(games));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCachedPlatforms(scope: string): string[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(platformsKey(scope));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : null;
  } catch {
    return null;
  }
}

export function saveCachedPlatforms(scope: string, platforms: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(platformsKey(scope), JSON.stringify(platforms));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCachedNotInterested(scope: string): string[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(notInterestedKey(scope));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((s): s is string => typeof s === "string")
      : null;
  } catch {
    return null;
  }
}

export function saveCachedNotInterested(scope: string, slugs: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(notInterestedKey(scope), JSON.stringify(slugs));
  } catch {
    // Ignore storage quota errors
  }
}

export function getDefaultPlatforms(): string[] {
  return [...DEFAULT_ACTIVE_PLATFORMS];
}

export async function precacheCoverImages(urls: Array<string | null | undefined>): Promise<void> {
  if (typeof window === "undefined" || !("caches" in window)) return;
  const uniqueUrls = Array.from(
    new Set(
      urls.filter((u): u is string => typeof u === "string" && u.startsWith("https://")),
    ),
  );
  if (uniqueUrls.length === 0) return;

  try {
    const cache = await window.caches.open(COVER_CACHE_NAME);
    await Promise.allSettled(
      uniqueUrls.slice(0, 40).map(async (url) => {
        const existing = await cache.match(url);
        if (!existing) {
          const req = new Request(url, { mode: "no-cors" });
          const res = await fetch(req);
          await cache.put(url, res);
        }
      }),
    );
  } catch {
    // Cache Storage unavailable or blocked
  }
}

export function createSampleLibrary(): GameEntry[] {
  const now = new Date();
  const iso = (daysAgo: number) =>
    new Date(now.getTime() - daysAgo * 86400000).toISOString();
  const dateOffset = (daysFromNow: number) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysFromNow);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  return [
    {
      id: "sample-1",
      title: "Hades II",
      catalogSlug: "hades-ii",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/library_600x900.jpg",
      genres: ["Roguelike", "Action", "Indie"],
      platform: "Steam Deck",
      source: "Digital Store",
      sourceNote: "Steam",
      dueDate: null,
      status: "Currently Playing",
      dateAdded: iso(12),
      rating: 5,
      completionDate: null,
      notes: "Reached the surface boss — trying staff builds next.",
      dlcs: [],
      updatedAt: iso(1),
    },
    {
      id: "sample-2",
      title: "The Legend of Zelda: Tears of the Kingdom",
      catalogSlug: "zelda-tears-of-the-kingdom",
      coverUrl: null,
      genres: ["Adventure", "Open World", "Puzzle"],
      platform: "Nintendo Switch",
      source: "Local Library",
      sourceNote: "Central Branch",
      dueDate: dateOffset(3),
      status: "Currently Playing",
      dateAdded: iso(18),
      rating: 5,
      completionDate: null,
      notes: "Just finished Wind Temple, heading to Eldin.",
      dlcs: [],
      updatedAt: iso(2),
    },
    {
      id: "sample-3",
      title: "Balatro",
      catalogSlug: "balatro",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2379780/library_600x900.jpg",
      genres: ["Roguelike", "Deckbuilder", "Indie"],
      platform: "PC",
      source: "Home / Owned",
      sourceNote: "Steam",
      dueDate: null,
      status: "Want to Play",
      dateAdded: iso(9),
      rating: null,
      completionDate: null,
      notes: "Great for quick 20-minute runs.",
      dlcs: [],
      updatedAt: iso(9),
    },
    {
      id: "sample-4",
      title: "Astro Bot",
      catalogSlug: "astro-bot",
      coverUrl: null,
      genres: ["Platformer", "Adventure"],
      platform: "PlayStation 5",
      source: "Local Library",
      sourceNote: "Downtown Library",
      dueDate: dateOffset(6),
      status: "Want to Play",
      dateAdded: iso(5),
      rating: null,
      completionDate: null,
      notes: "Picked up on hold — play before due date!",
      dlcs: [],
      updatedAt: iso(5),
    },
    {
      id: "sample-5",
      title: "Outer Wilds",
      catalogSlug: "outer-wilds",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg",
      genres: ["Adventure", "Puzzle", "Indie"],
      platform: "PC",
      source: "Subscription Service",
      sourceNote: "Game Pass",
      dueDate: null,
      status: "Want to Play",
      dateAdded: iso(25),
      rating: null,
      completionDate: null,
      notes: "Go in completely blind.",
      dlcs: [
        {
          id: "sample-dlc-ow",
          slug: "outer-wilds-echoes-of-the-eye",
          title: "Echoes of the Eye",
          status: "Want to Play",
          completionDate: null,
          rating: null,
          notes: null,
          addedAt: iso(25),
        },
      ],
      updatedAt: iso(25),
    },
    {
      id: "sample-6",
      title: "Clair Obscur: Expedition 33",
      catalogSlug: "clair-obscur-expedition-33",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/library_600x900.jpg",
      genres: ["RPG", "JRPG", "Tactics"],
      platform: "PlayStation 5",
      source: "Home / Owned",
      sourceNote: "Physical disc",
      dueDate: null,
      status: "Want to Play",
      dateAdded: iso(7),
      rating: null,
      completionDate: null,
      notes: null,
      dlcs: [],
      updatedAt: iso(7),
    },
    {
      id: "sample-7",
      title: "Hollow Knight",
      catalogSlug: "hollow-knight",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg",
      genres: ["Metroidvania", "Platformer", "Indie"],
      platform: "Nintendo Switch",
      source: "Digital Store",
      sourceNote: "eShop",
      dueDate: null,
      status: "Completed",
      dateAdded: iso(160),
      rating: 5,
      completionDate: dateOffset(-60),
      notes: "108% completion. Unforgettable atmosphere.",
      dlcs: [
        {
          id: "sample-dlc-hk-1",
          slug: "hollow-knight-the-grimm-troupe",
          title: "The Grimm Troupe",
          status: "Completed",
          completionDate: dateOffset(-55),
          rating: 5,
          notes: null,
          addedAt: iso(120),
        },
        {
          id: "sample-dlc-hk-2",
          slug: "hollow-knight-godmaster",
          title: "Godmaster",
          status: "Currently Playing",
          completionDate: null,
          rating: null,
          notes: "Working through Pantheon of Hallownest.",
          addedAt: iso(30),
        },
      ],
      updatedAt: iso(60),
    },
    {
      id: "sample-8",
      title: "Elden Ring",
      catalogSlug: "elden-ring",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg",
      genres: ["RPG", "Open World", "Soulslike"],
      platform: "PlayStation 5",
      source: "Home / Owned",
      sourceNote: null,
      dueDate: null,
      status: "Completed",
      dateAdded: iso(420),
      rating: 5,
      completionDate: dateOffset(-340),
      notes: "Dex/Faith build, beat Malenia!",
      dlcs: [
        {
          id: "sample-dlc-er",
          slug: "elden-ring-shadow-of-the-erdtree",
          title: "Shadow of the Erdtree",
          status: "Want to Play",
          completionDate: null,
          rating: null,
          notes: "Ready to enter the Land of Shadow next!",
          addedAt: iso(14),
        },
      ],
      updatedAt: iso(340),
    },
    {
      id: "sample-9",
      title: "Disco Elysium - The Final Cut",
      catalogSlug: "disco-elysium",
      coverUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632470/library_600x900.jpg",
      genres: ["RPG", "Adventure", "Indie"],
      platform: "Steam Deck",
      source: "Digital Store",
      sourceNote: "Steam",
      dueDate: null,
      status: "Did Not Finish",
      dateAdded: iso(200),
      rating: 3,
      completionDate: null,
      notes: "Loved the writing, might revisit later on PC.",
      dlcs: [],
      updatedAt: iso(150),
    },
  ];
}
