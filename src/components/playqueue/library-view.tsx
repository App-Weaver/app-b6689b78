"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  LayoutGrid,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Table2,
  Trash2,
  X,
} from "lucide-react";
import {
  formatShortDate,
  GAME_SOURCES,
  GAME_STATUSES,
  type GameEntry,
  type GameSource,
  type GameStatus,
} from "@/lib/types";
import {
  DlcSummaryBadge,
  DueDateBadge,
  PlatformBadge,
  SourceBadge,
  StarRatingDisplay,
  StatusBadge,
} from "./badges";
import { GameCover } from "./game-cover";

type SortKey = "dateAdded" | "title" | "rating" | "completionDate" | "dueDate";

type LibraryViewProps = {
  games: GameEntry[];
  activePlatforms: string[];
  onEditGame: (game: GameEntry) => void;
  onDeleteGame: (id: string) => Promise<void>;
  onOpenAdd: () => void;
};

export function LibraryView({
  games,
  activePlatforms,
  onEditGame,
  onDeleteGame,
  onOpenAdd,
}: LibraryViewProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<GameStatus | "All">("All");
  const [platformFilter, setPlatformFilter] = useState<string>("All");
  const [sourceFilter, setSourceFilter] = useState<GameSource | "All">("All");
  const [genreFilter, setGenreFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("dateAdded");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [desktopMode, setDesktopMode] = useState<"grid" | "table">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const allGenres = useMemo(() => {
    const set = new Set<string>();
    for (const g of games) {
      for (const genre of g.genres) set.add(genre);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [games]);

  const activeFilterCount =
    (statusFilter !== "All" ? 1 : 0) +
    (platformFilter !== "All" ? 1 : 0) +
    (sourceFilter !== "All" ? 1 : 0) +
    (genreFilter !== "All" ? 1 : 0);

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = games.filter((game) => {
      if (statusFilter !== "All") {
        const matchesBase = game.status === statusFilter;
        const matchesDlc = (game.dlcs ?? []).some((d) => d.status === statusFilter);
        if (!matchesBase && !matchesDlc) return false;
      }
      if (platformFilter !== "All" && game.platform !== platformFilter) return false;
      if (sourceFilter !== "All" && game.source !== sourceFilter) return false;
      if (genreFilter !== "All" && !game.genres.includes(genreFilter)) return false;
      if (q) {
        const dlcText = (game.dlcs ?? []).map((d) => `${d.title} ${d.status}`).join(" ");
        const hay = `${game.title} ${game.platform} ${game.source} ${game.sourceNote ?? ""} ${game.genres.join(" ")} ${game.notes ?? ""} ${dlcText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const dir = sortDir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      switch (sortKey) {
        case "title":
          return a.title.localeCompare(b.title) * dir;
        case "rating": {
          const ra = a.rating ?? -1;
          const rb = b.rating ?? -1;
          return (ra - rb) * dir || a.title.localeCompare(b.title);
        }
        case "completionDate": {
          const ca = a.completionDate ?? "";
          const cb = b.completionDate ?? "";
          if (!ca && !cb) return a.title.localeCompare(b.title);
          if (!ca) return 1;
          if (!cb) return -1;
          return ca.localeCompare(cb) * dir;
        }
        case "dueDate": {
          const da = a.source === "Local Library" ? a.dueDate ?? "" : "";
          const db = b.source === "Local Library" ? b.dueDate ?? "" : "";
          if (!da && !db) return a.title.localeCompare(b.title);
          if (!da) return 1;
          if (!db) return -1;
          return da.localeCompare(db) * dir;
        }
        case "dateAdded":
        default:
          return (
            (new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime()) * dir
          );
      }
    });

    return list;
  }, [games, search, statusFilter, platformFilter, sourceFilter, genreFilter, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "title" || key === "dueDate" ? "asc" : "desc");
    }
  }

  function resetFilters() {
    setStatusFilter("All");
    setPlatformFilter("All");
    setSourceFilter("All");
    setGenreFilter("All");
    setSearch("");
  }

  const filterSelectClass =
    "min-h-[42px] w-full rounded-xl border border-white/10 bg-[#131724] px-3 py-2 text-xs font-medium text-slate-200 focus:border-violet-500 focus:outline-none md:w-auto";

  return (
    <div className="space-y-4 pb-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Game Library
          </h2>
          <p className="text-xs text-slate-400">
            Showing {filteredAndSorted.length} of {games.length} saved{" "}
            {games.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop Grid / Table switch */}
          <div className="hidden items-center rounded-xl border border-white/10 bg-[#131724] p-1 md:flex">
            <button
              type="button"
              onClick={() => setDesktopMode("grid")}
              aria-label="Grid view"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                desktopMode === "grid"
                  ? "bg-violet-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setDesktopMode("table")}
              aria-label="Table view"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                desktopMode === "table"
                  ? "bg-violet-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              Table
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAdd}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 transition hover:bg-violet-500 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            Add Game
          </button>
        </div>
      </div>

      {/* Search + Mobile Filter Trigger + Sort */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter your library by title, genre, platform, or notes…"
            className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#131724] py-2 pr-9 pl-9 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear filter search"
              className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Mobile collapsible filter drawer toggle */}
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition md:hidden ${
            mobileFiltersOpen || activeFilterCount > 0
              ? "border-violet-500/40 bg-violet-500/15 text-violet-200"
              : "border-white/10 bg-[#131724] text-slate-200"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-violet-600 px-1.5 text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Sort selector */}
        <div className="flex items-center gap-1.5">
          <select
            aria-label="Sort games by"
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="min-h-[44px] rounded-xl border border-white/10 bg-[#131724] px-3 py-2 text-xs font-medium text-slate-200 focus:border-violet-500 focus:outline-none"
          >
            <option value="dateAdded">Sort: Date Added</option>
            <option value="title">Sort: Title</option>
            <option value="rating">Sort: Star Rating</option>
            <option value="completionDate">Sort: Completion Date</option>
            <option value="dueDate">Sort: Due Date</option>
          </select>
          <button
            type="button"
            onClick={() => setSortDir((prev) => (prev === "asc" ? "desc" : "asc"))}
            aria-label={`Sort ${sortDir === "asc" ? "ascending" : "descending"}`}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#131724] text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            {sortDir === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Filters Row (Always visible on desktop, collapsible drawer on mobile) */}
      <div
        className={`${
          mobileFiltersOpen ? "grid" : "hidden"
        } animate-fade-in grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#131724]/80 p-3 md:flex md:flex-wrap md:items-center md:border-0 md:bg-transparent md:p-0`}
      >
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as GameStatus | "All")}
          className={filterSelectClass}
        >
          <option value="All">All Statuses</option>
          {GAME_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by platform"
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value)}
          className={filterSelectClass}
        >
          <option value="All">All Platforms</option>
          {activePlatforms.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by source"
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as GameSource | "All")}
          className={filterSelectClass}
        >
          <option value="All">All Sources</option>
          {GAME_SOURCES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by genre"
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className={filterSelectClass}
        >
          <option value="All">All Genres</option>
          {allGenres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>

        {(activeFilterCount > 0 || search) && (
          <button
            type="button"
            onClick={resetFilters}
            className="col-span-2 min-h-[40px] rounded-xl px-3 text-xs font-semibold text-violet-300 hover:bg-violet-500/10 md:col-span-1"
          >
            Reset all
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredAndSorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#131724]/60 p-8 text-center">
          <p className="text-sm font-medium text-slate-300">
            {games.length === 0
              ? "Your library is empty."
              : "No games match your current search or filters."}
          </p>
          {games.length === 0 ? (
            <button
              type="button"
              onClick={onOpenAdd}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Add your first game
            </button>
          ) : (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 text-sm font-medium text-violet-300 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Mobile: Compact Card List */}
          <ul className="space-y-2.5 md:hidden">
            {filteredAndSorted.map((game) => (
              <li key={game.id}>
                <button
                  type="button"
                  onClick={() => onEditGame(game)}
                  className="animate-card-in flex w-full items-start gap-3 rounded-2xl border border-white/10 bg-[#131724] p-3 text-left transition active:scale-[0.99]"
                >
                  <GameCover
                    title={game.title}
                    coverUrl={game.coverUrl}
                    genres={game.genres}
                    compact
                    className="h-20 w-14 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-1 text-sm font-bold text-white">
                        {game.title}
                      </h3>
                      <StatusBadge status={game.status} />
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <PlatformBadge platform={game.platform} />
                      <SourceBadge source={game.source} sourceNote={game.sourceNote} />
                      <DlcSummaryBadge dlcs={game.dlcs} />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {game.rating && <StarRatingDisplay rating={game.rating} />}
                      <DueDateBadge dueDate={game.dueDate} source={game.source} compact />
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop: Grid View */}
          {desktopMode === "grid" && (
            <div className="hidden gap-4 md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredAndSorted.map((game) => (
                <article
                  key={game.id}
                  className="animate-card-in group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131724] shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <GameCover
                      title={game.title}
                      coverUrl={game.coverUrl}
                      genres={game.genres}
                      className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-2 left-2 right-2 flex flex-wrap items-center justify-between gap-1">
                      <StatusBadge status={game.status} />
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1">
                      <DueDateBadge dueDate={game.dueDate} source={game.source} compact />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <h3 className="line-clamp-1 text-sm font-bold text-white">{game.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <PlatformBadge platform={game.platform} />
                      <SourceBadge source={game.source} sourceNote={game.sourceNote} />
                      <DlcSummaryBadge dlcs={game.dlcs} />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <StarRatingDisplay rating={game.rating} />
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEditGame(game)}
                          aria-label={`Edit ${game.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void onDeleteGame(game.id)}
                          aria-label={`Delete ${game.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Desktop: Dense Table View */}
          {desktopMode === "table" && (
            <div className="hidden overflow-x-auto rounded-2xl border border-white/10 bg-[#131724] md:block">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleSort("title")}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        Title
                      </button>
                    </th>
                    <th className="px-3 py-3">Platform</th>
                    <th className="px-3 py-3">Source</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => toggleSort("rating")}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        Rating
                      </button>
                    </th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => toggleSort("dueDate")}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        Due Date
                      </button>
                    </th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => toggleSort("dateAdded")}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        Added
                      </button>
                    </th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {filteredAndSorted.map((game) => (
                    <tr
                      key={game.id}
                      className="transition hover:bg-white/[0.03]"
                    >
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-3">
                          <GameCover
                            title={game.title}
                            coverUrl={game.coverUrl}
                            genres={game.genres}
                            compact
                            className="h-10 w-7 shrink-0 rounded-md"
                          />
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => onEditGame(game)}
                              className="line-clamp-1 text-left text-sm font-semibold text-white hover:text-violet-300"
                            >
                              {game.title}
                            </button>
                            <p className="truncate text-[11px] text-slate-400">
                              {game.genres.slice(0, 3).join(" · ")}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <PlatformBadge platform={game.platform} />
                      </td>
                      <td className="px-3 py-2.5">
                        <SourceBadge source={game.source} sourceNote={game.sourceNote} />
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={game.status} />
                          <DlcSummaryBadge dlcs={game.dlcs} />
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <StarRatingDisplay rating={game.rating} />
                      </td>
                      <td className="px-3 py-2.5">
                        {game.source === "Local Library" && game.dueDate ? (
                          <DueDateBadge dueDate={game.dueDate} source={game.source} compact />
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap text-slate-400">
                        {formatShortDate(game.dateAdded)}
                      </td>
                      <td className="px-4 py-2.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onEditGame(game)}
                            aria-label={`Edit ${game.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void onDeleteGame(game.id)}
                            aria-label={`Delete ${game.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
