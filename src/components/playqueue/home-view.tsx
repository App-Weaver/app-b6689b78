"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Compass,
  Library,
  Pencil,
  Play,
  Plus,
  Puzzle,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  GAME_SOURCES,
  getDueDateInfo,
  getTodayLocalDate,
  type GameDlcEntry,
  type GameEntry,
  type GameSource,
  type GameStatus,
  type UpdateGameInput,
} from "@/lib/types";
import {
  DlcSummaryBadge,
  DueDateBadge,
  PlatformBadge,
  SourceBadge,
  StarRatingDisplay,
} from "./badges";
import { GameCover } from "./game-cover";

type HomeViewProps = {
  games: GameEntry[];
  activePlatforms: string[];
  isSignedIn: boolean;
  onQuickUpdate: (id: string, updates: UpdateGameInput, toastMsg?: string) => Promise<void>;
  onEditGame: (game: GameEntry) => void;
  onOpenAdd: () => void;
  onLoadSamples: () => Promise<void>;
};

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type HomeShelfItem = {
  key: string;
  game: GameEntry;
  activeDlc: GameDlcEntry | null;
};

function pickDiverseSuggestions(
  pool: HomeShelfItem[],
  seed: number,
  maxCount = 6,
): HomeShelfItem[] {
  if (pool.length <= maxCount) {
    const copy = [...pool];
    const rand = seededRandom(seed);
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const rand = seededRandom(seed);
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Prioritize varied primary genres so the shelf feels fresh
  const picked: HomeShelfItem[] = [];
  const usedGenres = new Set<string>();
  const deferred: HomeShelfItem[] = [];

  for (const item of shuffled) {
    const primary = item.game.genres[0] ?? "Other";
    if (!usedGenres.has(primary) && picked.length < maxCount) {
      usedGenres.add(primary);
      picked.push(item);
    } else {
      deferred.push(item);
    }
  }

  for (const item of deferred) {
    if (picked.length >= maxCount) break;
    picked.push(item);
  }

  return picked;
}

export function HomeView({
  games,
  activePlatforms,
  isSignedIn,
  onQuickUpdate,
  onEditGame,
  onOpenAdd,
  onLoadSamples,
}: HomeViewProps) {
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [isShuffling, setIsShuffling] = useState(false);
  const [filterPlatform, setFilterPlatform] = useState<string>("All");
  const [filterSource, setFilterSource] = useState<GameSource | "All">("All");
  const [filterGenre, setFilterGenre] = useState<string>("All");

  // Optional AI recommendation state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiText, setAiText] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const currentlyPlaying = useMemo<HomeShelfItem[]>(() => {
    const items: HomeShelfItem[] = [];
    for (const game of games) {
      const activeDlc = (game.dlcs ?? []).find((d) => d.status === "Currently Playing") ?? null;
      if (game.status === "Currently Playing") {
        items.push({ key: game.id, game, activeDlc: null });
      } else if (activeDlc) {
        items.push({ key: `${game.id}:dlc:${activeDlc.id}`, game, activeDlc });
      }
    }
    // Sort urgent library due dates first
    return items.sort((a, b) => {
      const dueA = getDueDateInfo(a.game.dueDate, a.game.source)?.daysDiff ?? 9999;
      const dueB = getDueDateInfo(b.game.dueDate, b.game.source)?.daysDiff ?? 9999;
      if (dueA !== dueB) return dueA - dueB;
      return new Date(b.game.updatedAt).getTime() - new Date(a.game.updatedAt).getTime();
    });
  }, [games]);

  const wantToPlay = useMemo<HomeShelfItem[]>(() => {
    const items: HomeShelfItem[] = [];
    for (const game of games) {
      if (game.status === "Want to Play") {
        items.push({ key: game.id, game, activeDlc: null });
      } else {
        const queuedDlc = (game.dlcs ?? []).find((d) => d.status === "Want to Play");
        if (queuedDlc) {
          items.push({ key: `${game.id}:dlc:${queuedDlc.id}`, game, activeDlc: queuedDlc });
        }
      }
    }
    return items;
  }, [games]);

  const availableGenres = useMemo(() => {
    const set = new Set<string>();
    for (const item of wantToPlay) {
      for (const genre of item.game.genres) set.add(genre);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [wantToPlay]);

  const filteredWantToPlay = useMemo(() => {
    return wantToPlay.filter(({ game }) => {
      if (filterPlatform !== "All" && game.platform !== filterPlatform) return false;
      if (filterSource !== "All" && game.source !== filterSource) return false;
      if (filterGenre !== "All" && !game.genres.includes(filterGenre)) return false;
      return true;
    });
  }, [wantToPlay, filterPlatform, filterSource, filterGenre]);

  const suggestions = useMemo(
    () => pickDiverseSuggestions(filteredWantToPlay, shuffleSeed, 6),
    [filteredWantToPlay, shuffleSeed],
  );

  function updateDlcStatusQuick(
    game: GameEntry,
    dlc: GameDlcEntry,
    nextStatus: GameStatus,
    toastMsg: string,
  ) {
    const nextDlcs = (game.dlcs ?? []).map((item) =>
      item.id === dlc.id
        ? {
            ...item,
            status: nextStatus,
            completionDate:
              nextStatus === "Completed"
                ? item.completionDate ?? getTodayLocalDate()
                : item.completionDate,
          }
        : item,
    );
    return onQuickUpdate(game.id, { dlcs: nextDlcs }, toastMsg);
  }

  function handleShuffle() {
    setIsShuffling(true);
    setShuffleSeed((prev) => prev + 1);
    window.setTimeout(() => setIsShuffling(false), 260);
  }

  async function handleAiPick() {
    setAiLoading(true);
    setAiError(null);
    setAiText(null);
    try {
      const res = await fetch("/api/ai/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidates: filteredWantToPlay.slice(0, 16).map(({ game, activeDlc }) => ({
            title: activeDlc ? `${game.title} — DLC: ${activeDlc.title}` : game.title,
            platform: game.platform,
            source: game.source,
            genres: game.genres,
            dueDate: game.dueDate,
            notes: game.notes,
          })),
          currentlyPlaying: currentlyPlaying.map(({ game, activeDlc }) =>
            activeDlc ? `${game.title} (DLC: ${activeDlc.title})` : game.title,
          ),
          favorites: games
            .filter((g) => g.rating && g.rating >= 4)
            .slice(0, 5)
            .map((g) => g.title),
          mood:
            [
              filterPlatform !== "All" ? filterPlatform : null,
              filterSource !== "All" ? filterSource : null,
              filterGenre !== "All" ? filterGenre : null,
            ]
              .filter(Boolean)
              .join(", ") || undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; output?: string; message?: string };
      if (!res.ok || !data.ok) {
        setAiError(data.message || "AI recommendation is unavailable right now.");
      } else if (data.output) {
        setAiText(data.output);
      }
    } catch {
      setAiError("Could not reach AI assistant while offline.");
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div className="space-y-8 pb-6">
      {/* Top Section: Currently Playing */}
      <section aria-labelledby="currently-playing-heading">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2
                id="currently-playing-heading"
                className="text-lg font-bold tracking-tight text-white sm:text-xl"
              >
                Currently Playing
              </h2>
              <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-500/30">
                {currentlyPlaying.length}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Your active rotation across all platforms
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdd}
            className="hidden min-h-[40px] items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 transition hover:bg-violet-500 active:scale-[0.98] md:inline-flex"
          >
            <Plus className="h-4 w-4" />
            Add Game
          </button>
        </div>

        {currentlyPlaying.length === 0 ? (
          <div className="animate-fade-in rounded-2xl border border-dashed border-white/15 bg-[#131724]/80 p-6 text-center sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-semibold text-white">
              Nothing in your active rotation yet
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-400">
              {wantToPlay.length > 0
                ? "Pick a game from Suggested Games below to start playing, or search the catalog to add a new title."
                : "Search the catalog to add games you're playing or want to play next."}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onOpenAdd}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 active:scale-[0.98]"
              >
                <Plus className="h-4 w-4" />
                Add a Game
              </button>
              {games.length === 0 && (
                <button
                  type="button"
                  onClick={() => void onLoadSamples()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
                >
                  <Library className="h-4 w-4" />
                  Load Sample Library
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Mobile: Horizontal swipeable carousel */}
            <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:hidden">
              {currentlyPlaying.map(({ key, game, activeDlc }) => (
                <article
                  key={key}
                  className="animate-card-in group flex w-[76vw] max-w-[285px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131724] shadow-xl"
                >
                  <button
                    type="button"
                    onClick={() => onEditGame(game)}
                    className="relative block aspect-[3/4] w-full text-left focus:outline-none"
                  >
                    <GameCover
                      title={game.title}
                      coverUrl={game.coverUrl}
                      genres={game.genres}
                      className="h-full w-full"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#131724] via-[#131724]/60 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5">
                      <DueDateBadge dueDate={game.dueDate} source={game.source} />
                      {activeDlc && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-600/90 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-md backdrop-blur-xs">
                          <Puzzle className="h-3 w-3" />
                          DLC
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col p-3.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onEditGame(game)}
                      className="text-left"
                    >
                      <h3 className="line-clamp-1 text-base font-bold text-white">
                        {game.title}
                      </h3>
                      {activeDlc && (
                        <p className="mt-0.5 line-clamp-1 text-xs font-medium text-fuchsia-300">
                          DLC: {activeDlc.title} · Base {game.status}
                        </p>
                      )}
                    </button>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <PlatformBadge platform={game.platform} />
                      <SourceBadge source={game.source} sourceNote={game.sourceNote} />
                      {!activeDlc && <DlcSummaryBadge dlcs={game.dlcs} />}
                    </div>
                    {game.notes && (
                      <p className="mt-2 line-clamp-2 text-xs text-slate-400">{game.notes}</p>
                    )}

                    <div className="mt-3.5 grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          activeDlc
                            ? void updateDlcStatusQuick(
                                game,
                                activeDlc,
                                "Completed",
                                `Completed DLC "${activeDlc.title}"`,
                              )
                            : void onQuickUpdate(
                                game.id,
                                { status: "Completed", completionDate: getTodayLocalDate() },
                                `Marked "${game.title}" as Completed`,
                              )
                        }
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 transition active:scale-95"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {activeDlc ? "Finish DLC" : "Complete"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          activeDlc
                            ? void updateDlcStatusQuick(
                                game,
                                activeDlc,
                                "Did Not Finish",
                                `Moved DLC "${activeDlc.title}" to Did Not Finish`,
                              )
                            : void onQuickUpdate(
                                game.id,
                                { status: "Did Not Finish" },
                                `Moved "${game.title}" to Did Not Finish`,
                              )
                        }
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-300 ring-1 ring-white/10 transition active:scale-95"
                      >
                        <XCircle className="h-4 w-4" />
                        DNF
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop: Multi-column card grid (3-5 across) with hover quick actions */}
            <div className="hidden gap-4 md:grid md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
              {currentlyPlaying.map(({ key, game, activeDlc }) => (
                <article
                  key={key}
                  className="animate-card-in group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131724] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40 hover:shadow-violet-950/30"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <GameCover
                      title={game.title}
                      coverUrl={game.coverUrl}
                      genres={game.genres}
                      className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#131724] via-[#131724]/50 to-transparent" />

                    {/* Due Date & Active DLC Badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5">
                      <DueDateBadge dueDate={game.dueDate} source={game.source} />
                      {activeDlc && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-600/90 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-md backdrop-blur-xs">
                          <Puzzle className="h-3 w-3" />
                          Playing DLC
                        </span>
                      )}
                    </div>

                    {/* Hover/focus quick action overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-gradient-to-t from-[#0B0D14]/95 via-[#0B0D14]/55 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={() =>
                          activeDlc
                            ? void updateDlcStatusQuick(
                                game,
                                activeDlc,
                                "Completed",
                                `Completed DLC "${activeDlc.title}"`,
                              )
                            : void onQuickUpdate(
                                game.id,
                                { status: "Completed", completionDate: getTodayLocalDate() },
                                `Marked "${game.title}" as Completed`,
                              )
                        }
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 shadow-md transition hover:bg-emerald-400 active:scale-[0.98]"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {activeDlc ? "Complete DLC" : "Mark Completed"}
                      </button>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            activeDlc
                              ? void updateDlcStatusQuick(
                                  game,
                                  activeDlc,
                                  "Did Not Finish",
                                  `Moved DLC "${activeDlc.title}" to Did Not Finish`,
                                )
                              : void onQuickUpdate(
                                  game.id,
                                  { status: "Did Not Finish" },
                                  `Moved "${game.title}" to Did Not Finish`,
                                )
                          }
                          className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-xl bg-rose-500/20 px-2.5 py-1.5 text-xs font-semibold text-rose-200 ring-1 ring-rose-500/40 backdrop-blur-xs transition hover:bg-rose-500/30"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          DNF
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditGame(game)}
                          className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-xl bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEditGame(game)}
                    className="flex flex-1 flex-col p-3.5 pt-2.5 text-left"
                  >
                    <h3 className="line-clamp-1 text-sm font-bold text-white transition group-hover:text-violet-300">
                      {game.title}
                    </h3>
                    {activeDlc && (
                      <p className="mt-0.5 line-clamp-1 text-xs font-medium text-fuchsia-300">
                        DLC: {activeDlc.title} · Base {game.status}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <PlatformBadge platform={game.platform} />
                      <SourceBadge source={game.source} sourceNote={game.sourceNote} />
                      {!activeDlc && <DlcSummaryBadge dlcs={game.dlcs} />}
                    </div>
                    {game.rating && (
                      <div className="mt-2">
                        <StarRatingDisplay rating={game.rating} />
                      </div>
                    )}
                    {game.notes && (
                      <p className="mt-2 line-clamp-2 text-xs text-slate-400">{game.notes}</p>
                    )}
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Bottom Section: Suggested Games */}
      <section aria-labelledby="suggested-games-heading" className="border-t border-white/8 pt-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2
                id="suggested-games-heading"
                className="text-lg font-bold tracking-tight text-white sm:text-xl"
              >
                Suggested Next
              </h2>
              <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-semibold text-violet-300 ring-1 ring-violet-500/30">
                {filteredWantToPlay.length} in backlog
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Genre-varied picks from your Want to Play list — filter by platform, source, or mood
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filteredWantToPlay.length > 0 && (
              <button
                type="button"
                disabled={aiLoading}
                onClick={() => void handleAiPick()}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/12 px-3.5 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/20 active:scale-[0.98] disabled:opacity-60 sm:flex-none"
              >
                <Sparkles className="h-4 w-4" />
                {aiLoading ? "Thinking…" : "AI Pick"}
              </button>
            )}
            <button
              type="button"
              onClick={handleShuffle}
              disabled={filteredWantToPlay.length <= 1}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/12 active:scale-[0.98] disabled:opacity-40 sm:w-auto"
            >
              <Shuffle className={`h-4 w-4 transition-transform ${isShuffling ? "rotate-180" : ""}`} />
              Shuffle Suggestions
            </button>
          </div>
        </div>

        {/* AI Recommendation Banner */}
        {(aiText || aiError) && (
          <div
            role={aiError ? "alert" : "status"}
            className={`animate-fade-in mt-4 rounded-xl border p-3.5 text-sm ${
              aiError
                ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
                : "border-violet-500/35 bg-violet-500/12 text-violet-100"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                <p className="leading-relaxed">
                  {aiError ?? aiText}
                  {aiError && !isSignedIn && " Use the Sign in button to unlock AI picks."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAiText(null);
                  setAiError(null);
                }}
                className="shrink-0 text-xs text-slate-400 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Quick Filters: Platform, Source, Genre */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter suggestions by platform"
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="min-h-[40px] rounded-xl border border-white/10 bg-[#131724] px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-violet-500 focus:outline-none"
          >
            <option value="All">All Platforms</option>
            {activePlatforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter suggestions by source"
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value as GameSource | "All")}
            className="min-h-[40px] rounded-xl border border-white/10 bg-[#131724] px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-violet-500 focus:outline-none"
          >
            <option value="All">All Sources</option>
            {GAME_SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter suggestions by genre"
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
            className="min-h-[40px] rounded-xl border border-white/10 bg-[#131724] px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-violet-500 focus:outline-none"
          >
            <option value="All">All Genres</option>
            {availableGenres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>

          {(filterPlatform !== "All" || filterSource !== "All" || filterGenre !== "All") && (
            <button
              type="button"
              onClick={() => {
                setFilterPlatform("All");
                setFilterSource("All");
                setFilterGenre("All");
              }}
              className="min-h-[40px] rounded-xl px-2.5 text-xs font-medium text-violet-300 hover:bg-violet-500/10"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Genre Quick Pills */}
        {availableGenres.length > 0 && (
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFilterGenre("All")}
              className={`min-h-[34px] shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                filterGenre === "All"
                  ? "bg-violet-600 text-white"
                  : "bg-white/[0.05] text-slate-300 hover:bg-white/10"
              }`}
            >
              Mixed Genres
            </button>
            {availableGenres.slice(0, 10).map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setFilterGenre(filterGenre === genre ? "All" : genre)}
                className={`min-h-[34px] shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                  filterGenre === genre
                    ? "bg-violet-600 text-white"
                    : "bg-white/[0.05] text-slate-300 hover:bg-white/10"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        )}

        {/* Suggested Cards: Mobile 2-column grid, Desktop 3-6 column shelf */}
        {suggestions.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#131724]/60 p-6 text-center">
            <p className="text-sm text-slate-300">
              {wantToPlay.length === 0
                ? "Your Want to Play backlog is empty. Add games to get tailored suggestions!"
                : "No Want to Play games match those filters."}
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {suggestions.map(({ key, game, activeDlc }) => (
              <article
                key={key}
                className="animate-card-in group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131724] shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40"
              >
                <button
                  type="button"
                  onClick={() => onEditGame(game)}
                  className="relative block aspect-[3/4] w-full overflow-hidden text-left"
                >
                  <GameCover
                    title={game.title}
                    coverUrl={game.coverUrl}
                    genres={game.genres}
                    className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-2 left-2 right-2 flex flex-wrap gap-1">
                    <DueDateBadge dueDate={game.dueDate} source={game.source} compact />
                    {activeDlc && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-600/90 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                        <Puzzle className="h-2.5 w-2.5" />
                        DLC
                      </span>
                    )}
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                  <button
                    type="button"
                    onClick={() => onEditGame(game)}
                    className="text-left"
                  >
                    <h3 className="line-clamp-1 text-xs font-bold text-white sm:text-sm">
                      {game.title}
                    </h3>
                    {activeDlc && (
                      <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-fuchsia-300">
                        DLC: {activeDlc.title}
                      </p>
                    )}
                  </button>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    <PlatformBadge platform={game.platform} />
                  </div>
                  <p className="mt-1 truncate text-[11px] text-slate-400">
                    {activeDlc
                      ? `Base: ${game.status}`
                      : game.genres.slice(0, 2).join(" · ") || game.source}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      activeDlc
                        ? void updateDlcStatusQuick(
                            game,
                            activeDlc,
                            "Currently Playing",
                            `Started DLC "${activeDlc.title}"`,
                          )
                        : void onQuickUpdate(
                            game.id,
                            { status: "Currently Playing" },
                            `Started playing "${game.title}"`,
                          )
                    }
                    className="mt-auto inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-violet-600/90 px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-500 active:scale-[0.98] mt-3"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {activeDlc ? "Start DLC" : "Start"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
