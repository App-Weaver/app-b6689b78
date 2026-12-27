import { NextRequest, NextResponse } from "next/server";
import { runAppAi } from "@/lib/app-ai";

type CandidateGame = {
  title: string;
  platform: string;
  source: string;
  genres: string[];
  dueDate?: string | null;
  notes?: string | null;
};

export async function POST(request: NextRequest) {
  let body: {
    candidates?: CandidateGame[];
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
      { ok: false, message: "Add at least one Want to Play game first." },
      { status: 400 },
    );
  }

  const lines = candidates.map((g) => {
    const due = g.dueDate ? ` [Library due ${g.dueDate}]` : "";
    const genres = Array.isArray(g.genres) && g.genres.length > 0 ? g.genres.join(", ") : "Uncategorized";
    return `- ${g.title} (${g.platform}, ${g.source}${due}) | Genres: ${genres}`;
  });

  const playing = Array.isArray(body.currentlyPlaying) && body.currentlyPlaying.length > 0
    ? `Currently playing: ${body.currentlyPlaying.slice(0, 5).join(", ")}.`
    : "Not currently playing anything.";
  const favorites = Array.isArray(body.favorites) && body.favorites.length > 0
    ? `Recent favorites: ${body.favorites.slice(0, 5).join(", ")}.`
    : "";
  const mood = typeof body.mood === "string" && body.mood.trim()
    ? `Filter/mood focus: ${body.mood.trim().slice(0, 100)}.`
    : "";

  const input = [playing, favorites, mood, "Want to Play candidates:", ...lines]
    .filter(Boolean)
    .join("\n")
    .slice(0, 7500);

  const result = await runAppAi({
    operation: "summarize",
    input,
    instructions:
      "Pick 1 best next video game from the Want to Play list (prioritizing any approaching Local Library due date or a genre contrast with Currently Playing). Reply in 2 concise plain-text sentences explaining which game to start and why.",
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
