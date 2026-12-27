import { NextRequest, NextResponse } from "next/server";
import { runAppAi } from "@/lib/app-ai";

type CandidateGame = {
  title: string;
  platform: string;
  platforms?: string[];
  year?: number;
  genres: string[];
};

export async function POST(request: NextRequest) {
  let body: {
    candidates?: CandidateGame[];
    activePlatforms?: string[];
    currentlyPlaying?: string[];
    favorites?: string[];
    mood?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const candidates = Array.isArray(body.candidates) ? body.candidates.slice(0, 20) : [];
  if (candidates.length === 0) {
    return NextResponse.json(
      { ok: false, message: "No matching catalog games found for your active platforms." },
      { status: 400 },
    );
  }

  const lines = candidates.map((g) => {
    const platformLabel =
      Array.isArray(g.platforms) && g.platforms.length > 0
        ? g.platforms.slice(0, 3).join(", ")
        : g.platform;
    const yearLabel = typeof g.year === "number" ? `, ${g.year}` : "";
    const genres =
      Array.isArray(g.genres) && g.genres.length > 0 ? g.genres.join(", ") : "Uncategorized";
    return `- ${g.title} (${platformLabel}${yearLabel}) | Genres: ${genres}`;
  });

  const ownedPlatforms =
    Array.isArray(body.activePlatforms) && body.activePlatforms.length > 0
      ? `User's active platforms: ${body.activePlatforms.slice(0, 10).join(", ")}.`
      : "";
  const playing =
    Array.isArray(body.currentlyPlaying) && body.currentlyPlaying.length > 0
      ? `Currently playing: ${body.currentlyPlaying.slice(0, 5).join(", ")}.`
      : "Not currently playing anything.";
  const favorites =
    Array.isArray(body.favorites) && body.favorites.length > 0
      ? `Recent favorites: ${body.favorites.slice(0, 5).join(", ")}.`
      : "";
  const mood =
    typeof body.mood === "string" && body.mood.trim()
      ? `Filter/mood focus: ${body.mood.trim().slice(0, 100)}.`
      : "";

  const input = [
    ownedPlatforms,
    playing,
    favorites,
    mood,
    "Undiscovered catalog candidates (not in user's library yet):",
    ...lines,
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 7500);

  const result = await runAppAi({
    operation: "summarize",
    input,
    instructions:
      "Pick 1 best new video game to discover from the catalog candidates (not yet in the user's library) that fits their active platforms and complements their favorites or contrasts with Currently Playing. Reply in 2 concise plain-text sentences naming the game, which of their platforms to play it on, and why.",
    maxOutputTokens: 180,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, code: result.code, message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json({ ok: true, output: result.output });
}
