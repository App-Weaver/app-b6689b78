import { NextRequest, NextResponse } from "next/server";
import { searchLocalCatalog } from "@/lib/game-catalog";
import type { CatalogGame } from "@/lib/types";

type RawgResult = {
  slug?: string;
  name?: string;
  released?: string | null;
  background_image?: string | null;
  genres?: Array<{ name?: string }>;
};

async function searchRawgCatalog(query: string): Promise<CatalogGame[]> {
  const apiKey = process.env.RAWG_API_KEY?.trim();
  if (!apiKey || query.trim().length < 2) return [];

  try {
    const url = new URL("https://api.rawg.io/api/games");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("search", query.trim());
    url.searchParams.set("page_size", "8");

    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });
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
          slug: item.slug,
          title: item.name,
          year: yearMatch ? Number(yearMatch[1]) : 0,
          coverUrl:
            typeof item.background_image === "string" && item.background_image.startsWith("https://")
              ? item.background_image
              : null,
          genres: genres.length > 0 ? genres : ["Adventure"],
        };
      });
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const localMatches = searchLocalCatalog(q, 18);

  if (q.trim().length >= 2 && process.env.RAWG_API_KEY?.trim()) {
    const rawgMatches = await searchRawgCatalog(q);
    const seen = new Set(localMatches.map((g) => g.title.toLowerCase()));
    const merged = [...localMatches];
    for (const item of rawgMatches) {
      if (!seen.has(item.title.toLowerCase())) {
        seen.add(item.title.toLowerCase());
        merged.push(item);
      }
    }
    return NextResponse.json({ results: merged.slice(0, 20), source: "hybrid" });
  }

  return NextResponse.json({ results: localMatches, source: "catalog" });
}
