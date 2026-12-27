"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Compass,
  EyeOff,
  Library,
  Pencil,
  Plus,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getPlatformAccent, getPlatformShortLabel } from "@/lib/platforms";
import {
  getCatalogGameBySlug,
  getDiscoveryCatalogPool,
  type DiscoverySuggestion,
} from "@/lib/game-catalog";
import {
  getDueDateInfo,
  getTodayLocalDate,
  type CatalogGame,
  type CreateGameInput,
  type GameDlcEntry,
  type GameEntry,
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
  notInterestedSlugs: string[];
  isSignedIn: boolean;
  onQuickUpdate: (id: string, updates: UpdateGameInput, toastMsg?: string) => Promise<void>;
  onQuickAdd: (input: CreateGameInput) => Promise<void>;
  onMarkNotInterested: (game: CatalogGame) => void;
  onRestoreNotInterested: (slug: string, title?: string) => void;
  onClearNotInterested: () => void;
  onInspectCatalogGame: (game: CatalogGame, recommendedPlatform: string) => void;
  onEditGame: (game: GameEntry) => void;
  onOpenAdd: () => void;
  onLoadSamples: () => Promise<void>;
};

const INITIAL_SUGGESTION_COUNT = 12;
const SUGGESTION_BATCH_SIZE = 12;

function hashSlugWithSeed(slug: string, seed: number): number {
  let h = (seed * 2654435761) >>> 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = Math.imul(h ^ slug.charCodeAt(i), 2246822519) >>> 0;
    h = ((h << 13) | (h >>> 19)) >>> 0;
  }
  return (h % 1000000) / 1000000;
}

type HomeShelfItem = {
  key: string;
  game: GameEntry;
  activeDlc: GameDlcEntry | null;
};

/**
 * Orders the full discovery pool into genre- and platform-diverse batches so
 * infinite scrolling stays fresh, and uses per-slug seeded hashing so removing
 * one card (Want to Play / Not Interested) doesn't reshuffle the rest of the feed.
 */
function buildDiverseDiscoveryFeed(
  pool: DiscoverySuggestion[],
  seed: number,
  batchSize = SUGGESTION_BATCH_SIZE,
): DiscoverySuggestion[] {
  if (pool.length <= 1) return [...pool];

  // Weighted deterministic order: nudges taste-aligned titles higher while varying every shuffle
  const remaining = pool
    .map((item) => ({
      item,
      roll: hashSlugWithSeed(item.game.slug, seed) + Math.min(item.tasteScore, 6) * 0.06,
    }))
    .sort((a, b) => b.roll - a.roll)
    .map((entry) => entry.item);

  const ordered: DiscoverySuggestion[] = [];
  let cursor = remaining;

  while (cursor.length > 0) {
    const batch: DiscoverySuggestion[] = [];
    const usedGenres = new Set<string>();
    const platformCounts = new Map<string, number>();
    const deferred: DiscoverySuggestion[] = [];
    const targetBatch = Math.min(batchSize, cursor.length);

    for (const item of cursor) {
      const primary = item.game.genres[0] ?? "Other";
      const platCount = platformCounts.get(item.recommendedPlatform) ?? 0;
      if (!usedGenres.has(primary) && platCount < 3 && batch.length < targetBatch) {
        usedGenres.add(primary);
        platformCounts.set(item.recommendedPlatform, platCount + 1);
        batch.push(item);
      } else {
        deferred.push(item);
      }
    }

    const leftover: DiscoverySuggestion[] = [];
    for (const item of deferred) {
      if (batch.length < targetBatch) {
        batch.push(item);
      } else {
        leftover.push(item);
      }
    }

    ordered.push(...batch);
    cursor = leftover;
  }

  return ordered;
}

export function HomeView({
  games,
  activePlatforms,
  notInterestedSlugs,
  isSignedIn,
  onQuickUpdate,
  onQuickAdd,
  onMarkNotInterested,
  onRestoreNotInterested,
  onClearNotInterested,
  onInspectCatalogGame,
  onEditGame,
  onOpenAdd,
  onLoadSamples,
}: HomeViewProps) {
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [isShuffling, setIsShuffling] = useState(false);
  const [excludedPlatforms, setExcludedPlatforms] = useState<string[]>([]);
  const [filterGenre, setFilterGenre] = useState<string>("All");
  const [addingSlug, setAddingSlug] = useState<string | null>(null);
  const [showHiddenPanel, setShowHiddenPanel] = useState(false);
  const [scrollState, setScrollState] = useState<{ key: string; count: number }>({
    key: "",
    count: INITIAL_SUGGESTION_COUNT,
  });
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Optional AI recommendation state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiText, setAiText] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const selectedSuggestionPlatforms = useMemo(
    () => activePlatforms.filter((p) => !excludedPlatforms.includes(p)),
    [activePlatforms, excludedPlatforms],
  );

  const allPlatformsSelected =
    activePlatforms.length > 0 &&
    selectedSuggestionPlatforms.length === activePlatforms.length;

  function toggleSuggestionPlatform(platform: string) {
    setExcludedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform],
    );
  }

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

  const platformDiscoveryPool = useMemo(
    () =>
      getDiscoveryCatalogPool({
        libraryGames: games,
        activePlatforms: selectedSuggestionPlatforms,
        notInterestedSlugs,
        filterPlatform: "All",
        filterGenre: "All",
      }),
    [games, selectedSuggestionPlatforms, notInterestedSlugs],
  );

  const hiddenCatalogGames = useMemo(
    () =>
      notInterestedSlugs
        .map((slug) => ({
          slug,
          game: getCatalogGameBySlug(slug),
        }))
        .filter((item): item is { slug: string; game: CatalogGame } => Boolean(item.game)),
    [notInterestedSlugs],
  );

  const availableGenres = useMemo(() => {
    const set = new Set<string>();
    for (const item of platformDiscoveryPool) {
      for (const genre of item.game.genres) set.add(genre);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [platformDiscoveryPool]);

  const discoveryPool = useMemo(() => {
    if (filterGenre === "All") return platformDiscoveryPool;
    return platformDiscoveryPool.filter((item) => item.game.genres.includes(filterGenre));
  }, [platformDiscoveryPool, filterGenre]);

  const orderedDiscoveries = useMemo(
    () => buildDiverseDiscoveryFeed(discoveryPool, shuffleSeed),
    [discoveryPool, shuffleSeed],
  );

  const feedKey = `${shuffleSeed}|${filterGenre}|${selectedSuggestionPlatforms.join(",")}`;
  const visibleCount =
    scrollState.key === feedKey ? scrollState.count : INITIAL_SUGGESTION_COUNT;

  const suggestions = useMemo(
    () => orderedDiscoveries.slice(0, visibleCount),
    [orderedDiscoveries, visibleCount],
  );

  const hasMoreSuggestions = suggestions.length < orderedDiscoveries.length;

  useEffect(() => {
    if (!hasMoreSuggestions) return;
    const node = loadMoreRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setScrollState((prev) => ({
            key: feedKey,
            count:
              (prev.key === feedKey ? prev.count : INITIAL_SUGGESTION_COUNT) +
              SUGGESTION_BATCH_SIZE,
          }));
        }
      },
      { rootMargin: "420px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMoreSuggestions, feedKey, suggestions.length]);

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

  async function handleQuickAddDiscovery(suggestion: DiscoverySuggestion) {
    setAddingSlug(suggestion.game.slug);
    try {
      await onQuickAdd({
        title: suggestion.game.title,
        catalogSlug: suggestion.game.slug,
        coverUrl: suggestion.game.coverUrl,
        genres: suggestion.game.genres,
        platform: suggestion.recommendedPlatform,
        source: "Home / Owned",
        status: "Want to Play",
      });
    } finally {
      setAddingSlug(null);
    }
  }

  async function handleAiPick() {
    setAiLoading(true);
    setAiError(null);
    setAiText(null);
    try {
      const candidateBatch = buildDiverseDiscoveryFeed(
        discoveryPool,
        shuffleSeed + 17,
      ).slice(0, 16);
      const res = await fetch("/api/ai/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidates: candidateBatch.map(({ game, matchingPlatforms, recommendedPlatform }) => ({
            title: game.title,
            platform: recommendedPlatform,
            platforms: matchingPlatforms,
            year: game.year,
            genres: game.genres,
          })),
          activePlatforms: selectedSuggestionPlatforms,
          currentlyPlaying: currentlyPlaying.map(({ game, activeDlc }) =>
            activeDlc ? `${game.title} (DLC: ${activeDlc.title})` : game.title,
          ),
          favorites: games
            .filter((g) => g.rating && g.rating >= 4)
            .slice(0, 5)
            .map((g) => g.title),
          mood:
            [
              !allPlatformsSelected && selectedSuggestionPlatforms.length > 0
                ? selectedSuggestionPlatforms.join(", ")
                : null,
              filterGenre !== "All" ? filterGenre : null,
            ]
              .filter(Boolean)
              .join(" · ") || undefined,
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
              Browse Suggested Games below to discover something new for your platforms, or search the catalog to add a title.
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
                      catalogSlug={game.catalogSlug}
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
                      catalogSlug={game.catalogSlug}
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

      {/* Bottom Section: Suggested Games (Catalog Discovery) */}
      <section aria-labelledby="suggested-games-heading" className="border-t border-white/8 pt-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2
                id="suggested-games-heading"
                className="text-lg font-bold tracking-tight text-white sm:text-xl"
              >
                Suggested Games
              </h2>
              <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-semibold text-violet-300 ring-1 ring-violet-500/30">
                {discoveryPool.length} to discover
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              New games from the catalog for your active platforms — excludes titles already in your library
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {discoveryPool.length > 0 && (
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
              disabled={discoveryPool.length <= 1}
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

        {/* Multi-select Platform Checkboxes for Recommendations */}
        {activePlatforms.length > 0 && (
          <fieldset className="mt-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <legend className="text-xs font-medium text-slate-400">
                Recommend for platforms ({selectedSuggestionPlatforms.length} of{" "}
                {activePlatforms.length} selected)
              </legend>
              <div className="flex items-center gap-2">
                {!allPlatformsSelected && (
                  <button
                    type="button"
                    onClick={() => setExcludedPlatforms([])}
                    className="text-xs font-medium text-violet-300 transition hover:text-violet-200"
                  >
                    Select all
                  </button>
                )}
                {selectedSuggestionPlatforms.length > 0 && activePlatforms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setExcludedPlatforms([...activePlatforms])}
                    className="text-xs font-medium text-slate-400 transition hover:text-slate-200"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {activePlatforms.map((platform) => {
                const checked = !excludedPlatforms.includes(platform);
                const accent = getPlatformAccent(platform);
                return (
                  <label
                    key={platform}
                    className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition select-none active:scale-[0.98] ${
                      checked
                        ? "border-violet-500/45 bg-violet-500/15 text-white shadow-xs"
                        : "border-white/10 bg-[#131724] text-slate-400 hover:border-white/20 hover:text-slate-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSuggestionPlatform(platform)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                        checked
                          ? "border-violet-400 bg-violet-500 text-white"
                          : "border-white/25 bg-white/[0.03]"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: accent, opacity: checked ? 1 : 0.45 }}
                    />
                    <span className="sm:hidden">{getPlatformShortLabel(platform)}</span>
                    <span className="hidden sm:inline">{platform}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Genre Filter & Reset */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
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

          {(!allPlatformsSelected || filterGenre !== "All") && (
            <button
              type="button"
              onClick={() => {
                setExcludedPlatforms([]);
                setFilterGenre("All");
              }}
              className="min-h-[40px] rounded-xl px-2.5 text-xs font-medium text-violet-300 hover:bg-violet-500/10"
            >
              Reset filters
            </button>
          )}

          {hiddenCatalogGames.length > 0 && (
            <button
              type="button"
              onClick={() => setShowHiddenPanel((prev) => !prev)}
              aria-expanded={showHiddenPanel}
              className={`ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition active:scale-[0.98] ${
                showHiddenPanel
                  ? "border-violet-500/45 bg-violet-500/15 text-violet-200"
                  : "border-white/10 bg-[#131724] text-slate-300 hover:border-white/20 hover:text-white"
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" />
              Not interested ({hiddenCatalogGames.length})
            </button>
          )}
        </div>

        {/* Collapsible Not Interested Manager */}
        {showHiddenPanel && hiddenCatalogGames.length > 0 && (
          <div className="animate-fade-in mt-3 rounded-2xl border border-white/10 bg-[#131724]/90 p-3.5">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-200">
                Hidden from suggestions ({hiddenCatalogGames.length})
              </p>
              <button
                type="button"
                onClick={() => {
                  onClearNotInterested();
                  setShowHiddenPanel(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 transition hover:text-violet-200"
              >
                <RotateCcw className="h-3 w-3" />
                Restore all
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {hiddenCatalogGames.map(({ slug, game }) => (
                <div
                  key={slug}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-1 pr-1.5 pl-2.5 text-xs text-slate-200"
                >
                  <span className="max-w-[180px] truncate">{game.title}</span>
                  <button
                    type="button"
                    onClick={() => onRestoreNotInterested(slug, game.title)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/[0.08] px-2 py-1 text-[11px] font-medium text-violet-200 transition hover:bg-violet-500/30"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Restore
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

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

        {/* Suggested Discovery Cards: Mobile 2-column grid, Desktop 3-6 column shelf */}
        {suggestions.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#131724]/60 p-6 text-center">
            <p className="text-sm text-slate-300">
              {activePlatforms.length === 0
                ? "Enable at least one platform in the Platforms tab to get tailored game suggestions."
                : selectedSuggestionPlatforms.length === 0
                  ? "Check at least one platform above to see game recommendations."
                  : "No undiscovered catalog games match those platform and genre filters."}
            </p>
            {activePlatforms.length > 0 && selectedSuggestionPlatforms.length === 0 && (
              <button
                type="button"
                onClick={() => setExcludedPlatforms([])}
                className="mt-3 inline-flex min-h-[40px] items-center justify-center rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500 active:scale-[0.98]"
              >
                Select all platforms
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {suggestions.map((suggestion) => {
                const { game, matchingPlatforms, recommendedPlatform } = suggestion;
                const extraPlatformCount = Math.max(0, matchingPlatforms.length - 1);
                const isAdding = addingSlug === game.slug;

                return (
                  <article
                    key={game.slug}
                    className="animate-card-in group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131724] shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectCatalogGame(game, recommendedPlatform)}
                      className="relative block aspect-[3/4] w-full overflow-hidden text-left"
                    >
                      <GameCover
                        title={game.title}
                        coverUrl={game.coverUrl}
                        catalogSlug={game.slug}
                        genres={game.genres}
                        accent={game.accent}
                        className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-2 right-2 rounded-full bg-slate-950/80 px-2 py-0.5 text-[10px] font-semibold text-slate-200 backdrop-blur-xs">
                        {game.year}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                      <button
                        type="button"
                        onClick={() => onInspectCatalogGame(game, recommendedPlatform)}
                        className="text-left"
                      >
                        <h3 className="line-clamp-1 text-xs font-bold text-white transition group-hover:text-violet-300 sm:text-sm">
                          {game.title}
                        </h3>
                      </button>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1">
                        <PlatformBadge platform={recommendedPlatform} />
                        {extraPlatformCount > 0 && (
                          <span
                            title={matchingPlatforms.slice(1).join(", ")}
                            className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-slate-300"
                          >
                            +{extraPlatformCount}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-[11px] text-slate-400">
                        {game.genres.slice(0, 2).join(" · ")}
                      </p>

                      <div className="mt-auto flex items-center gap-1.5 pt-3">
                        <button
                          type="button"
                          disabled={isAdding}
                          onClick={() => void handleQuickAddDiscovery(suggestion)}
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600/90 px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-500 active:scale-[0.98] disabled:opacity-60"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          {isAdding ? "Adding…" : "Want to Play"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onMarkNotInterested(game)}
                          title="Not interested"
                          aria-label={`Mark ${game.title} as not interested`}
                          className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-200 active:scale-[0.95]"
                        >
                          <EyeOff className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Infinite scroll sentinel & status footer */}
            <div ref={loadMoreRef} className="mt-6 flex flex-col items-center justify-center gap-2 py-2">
              {hasMoreSuggestions ? (
                <>
                  <p className="text-xs text-slate-400">
                    Showing {suggestions.length} of {orderedDiscoveries.length} suggestions — scroll for more
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setScrollState({
                        key: feedKey,
                        count: visibleCount + SUGGESTION_BATCH_SIZE,
                      })
                    }
                    className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 active:scale-[0.98]"
                  >
                    Load more
                  </button>
                </>
              ) : (
                <p className="text-xs text-slate-500">
                  Showing all {orderedDiscoveries.length} matching suggestions
                </p>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
