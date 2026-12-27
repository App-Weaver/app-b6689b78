import { NextRequest, NextResponse } from "next/server";
import { CATALOG_COUNT, searchLocalCatalog } from "@/lib/game-catalog";
import type { CatalogGame } from "@/lib/types";

type RawgResult = {
  slug?: string;
  name?: string;
  released?: string | null;
  background_image?: string | null;
  genres?: Array<{ name?: string }>;
  platforms?: Array<{ platform?: { name?: string } }>;
};

const RAWG_PLATFORM_NORMALIZE: Record<string, string> = {
  pc: "PC",
  macos: "PC",
  linux: "PC",
  "playstation 5": "PlayStation 5",
  "playstation 4": "PlayStation 4",
  "playstation 3": "PlayStation 3",
  "playstation 2": "PlayStation 2",
  playstation: "PlayStation 1",
  psp: "PSP",
  "ps vita": "PSP",
  "xbox series s/x": "Xbox Series X|S",
  "xbox one": "Xbox One",
  "xbox 360": "Xbox 360",
  xbox: "Xbox",
  "nintendo switch": "Nintendo Switch",
  "nintendo switch 2": "Nintendo Switch 2",
  "nintendo 3ds": "Nintendo 3DS",
  "nintendo ds": "Nintendo DS",
  "game boy advance": "Game Boy Advance",
  "game boy color": "Game Boy Color",
  "game boy": "Game Boy",
  gamecube: "GameCube",
  "nintendo 64": "Nintendo 64",
  wii: "Wii",
  "wii u": "Wii U",
  snes: "SNES",
  nes: "NES",
  genesis: "Sega Genesis",
  dreamcast: "Dreamcast",
  ios: "Mobile",
  android: "Mobile",
};

function mapRawgPlatforms(
  rawPlatforms?: Array<{ platform?: { name?: string } }>,
): string[] | undefined {
  if (!Array.isArray(rawPlatforms) || rawPlatforms.length === 0) return undefined;
  const seen = new Set<string>();
  const result: string[] = [];
  for (const entry of rawPlatforms) {
    const rawName = entry.platform?.name?.trim();
    if (!rawName) continue;
    const normalized = RAWG_PLATFORM_NORMALIZE[rawName.toLowerCase()];
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      result.push(normalized);
    }
  }
  return result.length > 0 ? result : undefined;
}

type SteamStoreItem = {
  type?: string;
  id?: number;
  name?: string;
};

async function searchRawgCatalog(query: string): Promise<CatalogGame[]> {
  const apiKey = process.env.RAWG_API_KEY?.trim();
  if (!apiKey || query.trim().length < 2) return [];

  try {
    const url = new URL("https://api.rawg.io/api/games");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("search", query.trim());
    url.searchParams.set("page_size", "10");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      signal: controller.signal,
      next: { revalidate: 3600 },
    }).finally(() => clearTimeout(timer));

    if (!res.ok) return [];

    const data = (await res.json()) as { results?: RawgResult[] };
    if (!Array.isArray(data.results)) return [];

    return data.results
      .filter((item): item is Required<Pick<RawgResult, "slug" | "name">> & RawgResult =>
        Boolean(item.slug && item.name),
      )
      .map((item) => {
        const yearMatch = typeof item.released === "string" ? /^(\d{4})/.exec(item.released) : null;
        const genres = Array.isArray(item.genres)
          ? item.genres
              .map((g) => g.name?.trim())
              .filter((name): name is string => Boolean(name))
              .slice(0, 4)
          : [];
        return {
          slug: `rawg-${item.slug}`,
          title: item.name,
          year: yearMatch ? Number(yearMatch[1]) : 0,
          coverUrl:
            typeof item.background_image === "string" && item.background_image.startsWith("https://")
              ? item.background_image
              : null,
          genres: genres.length > 0 ? genres : ["Adventure"],
          platforms: mapRawgPlatforms(item.platforms),
        };
      });
  } catch {
    return [];
  }
}

async function searchSteamCatalog(query: string): Promise<CatalogGame[]> {
  if (query.trim().length < 2) return [];

  try {
    const url = new URL("https://store.steampowered.com/api/storesearch/");
    url.searchParams.set("term", query.trim());
    url.searchParams.set("l", "english");
    url.searchParams.set("cc", "US");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      signal: controller.signal,
      next: { revalidate: 3600 },
    }).finally(() => clearTimeout(timer));

    if (!res.ok) return [];

    const data = (await res.json()) as { items?: SteamStoreItem[] };
    if (!Array.isArray(data.items)) return [];

    return data.items
      .filter(
        (item): item is { type: "app"; id: number; name: string } =>
          item.type === "app" && typeof item.id === "number" && typeof item.name === "string" && item.name.trim().length > 0,
      )
      .slice(0, 12)
      .map((item) => ({
        slug: `steam-${item.id}`,
        title: item.name.trim(),
        year: 0,
        coverUrl: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${item.id}/library_600x900.jpg`,
        genres: ["Action", "Adventure"],
        platforms: ["PC"],
      }));
  } catch {
    return [];
  }
}

function normalizeTitleKey(title: string): string {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const genre = request.nextUrl.searchParams.get("genre") ?? "All";
  const localMatches = searchLocalCatalog(q, 30, genre);

  const shouldLiveSearch = q.trim().length >= 2 && (!genre || genre === "All");

  if (shouldLiveSearch) {
    const [rawgMatches, steamMatches] = await Promise.all([
      process.env.RAWG_API_KEY?.trim() ? searchRawgCatalog(q) : Promise.resolve([]),
      searchSteamCatalog(q),
    ]);

    const seen = new Set(localMatches.map((g) => normalizeTitleKey(g.title)));
    const merged = [...localMatches];

    for (const item of [...rawgMatches, ...steamMatches]) {
      const key = normalizeTitleKey(item.title);
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(item);
      }
      if (merged.length >= 30) break;
    }

    return NextResponse.json({
      results: merged,
      totalCurated: CATALOG_COUNT,
      source: merged.length > localMatches.length ? "hybrid" : "catalog",
    });
  }

  return NextResponse.json({
    results: localMatches,
    totalCurated: CATALOG_COUNT,
    source: "catalog",
  });
}
