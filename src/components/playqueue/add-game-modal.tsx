"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, CalendarClock, Plus, Search, Sparkles, Tag, X } from "lucide-react";
import {
  ALL_GENRE_TAGS,
  CATALOG_COUNT,
  getCatalogGameNativePlatforms,
  getSelectablePlatformsForCatalogGame,
  searchLocalCatalog,
} from "@/lib/game-catalog";
import { getPlatformShortLabel } from "@/lib/platforms";
import {
  GAME_SOURCES,
  GAME_STATUSES,
  getTodayLocalDate,
  type CatalogGame,
  type CreateGameInput,
  type GameDlcEntry,
  type GameSource,
  type GameStatus,
} from "@/lib/types";
import { StarRatingInput } from "./badges";
import { DlcManagerSection } from "./dlc-manager-section";
import { GameCover } from "./game-cover";

const BROWSE_GENRES = [
  "All",
  "RPG",
  "JRPG",
  "Action",
  "Adventure",
  "Indie",
  "Cozy",
  "Roguelike",
  "Metroidvania",
  "Platformer",
  "Strategy",
  "Puzzle",
  "Horror",
  "Shooter",
  "Open World",
  "Co-op",
  "Racing",
  "Fighting",
] as const;

type AddGameModalProps = {
  open: boolean;
  activePlatforms: string[];
  initialGame?: CatalogGame | null;
  initialPlatform?: string | null;
  onClose: () => void;
  onAdd: (input: CreateGameInput) => Promise<void>;
};

export function AddGameModal({
  open,
  activePlatforms,
  initialGame = null,
  initialPlatform = null,
  onClose,
  onAdd,
}: AddGameModalProps) {
  if (!open) return null;
  return (
    <AddGameModalContent
      key={initialGame ? `prefill:${initialGame.slug}:${initialPlatform ?? ""}` : "search"}
      activePlatforms={activePlatforms}
      initialGame={initialGame}
      initialPlatform={initialPlatform}
      onClose={onClose}
      onAdd={onAdd}
    />
  );
}

function AddGameModalContent({
  activePlatforms,
  initialGame = null,
  initialPlatform = null,
  onClose,
  onAdd,
}: Omit<AddGameModalProps, "open">) {
  const [query, setQuery] = useState("");
  const [browseGenre, setBrowseGenre] = useState<string>("All");
  const [results, setResults] = useState<CatalogGame[]>(() => searchLocalCatalog("", 28));
  const [searching, setSearching] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [selected, setSelected] = useState<CatalogGame | null>(initialGame);
  const [editingGenres, setEditingGenres] = useState(false);

  const selectablePlatforms = getSelectablePlatformsForCatalogGame(selected, activePlatforms);

  // Form fields
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    () => initialGame?.genres ?? [],
  );
  const [platform, setPlatform] = useState<string>(() => {
    const allowed = getSelectablePlatformsForCatalogGame(initialGame, activePlatforms);
    if (initialPlatform && allowed.includes(initialPlatform)) {
      return initialPlatform;
    }
    return allowed[0] ?? activePlatforms[0] ?? "PC";
  });
  const [source, setSource] = useState<GameSource>("Home / Owned");
  const [sourceNote, setSourceNote] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<GameStatus>("Want to Play");
  const [rating, setRating] = useState<number | null>(null);
  const [completionDate, setCompletionDate] = useState("");
  const [notes, setNotes] = useState("");
  const [dlcs, setDlcs] = useState<GameDlcEntry[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Focus search input on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  // Debounced catalog search (320ms) with live Steam/RAWG merge + offline fallback
  useEffect(() => {
    if (selected) return;
    const trimmed = query.trim();
    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const params = new URLSearchParams();
        params.set("q", trimmed);
        if (browseGenre !== "All") params.set("genre", browseGenre);

        const res = await fetch(`/api/catalog/search?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { results?: CatalogGame[] };
          if (Array.isArray(data.results)) {
            setResults(data.results);
            setHighlightIndex(0);
            setSearching(false);
            return;
          }
        }
      } catch {
        // Fallback to bundled offline catalog
      }
      if (!controller.signal.aborted) {
        setResults(searchLocalCatalog(trimmed, 28, browseGenre));
        setHighlightIndex(0);
        setSearching(false);
      }
    }, 320);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, browseGenre, selected]);

  function chooseCatalogGame(game: CatalogGame) {
    setSelected(game);
    setSelectedGenres(game.genres);
    setDlcs([]);
    setEditingGenres(game.slug.startsWith("steam-"));
    const allowed = getSelectablePlatformsForCatalogGame(game, activePlatforms);
    if (allowed.length > 0) {
      setPlatform(allowed[0]);
    }
    setError(null);
  }

  function chooseCustomTitle() {
    const trimmed = query.trim();
    if (!trimmed) return;
    setSelected({
      slug: `custom-${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: trimmed,
      year: new Date().getFullYear(),
      coverUrl: null,
      genres: [],
    });
    setSelectedGenres([]);
    setDlcs([]);
    setEditingGenres(true);
    setError(null);
  }

  function handleSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => Math.min(results.length - 1, prev + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[highlightIndex]) {
        chooseCatalogGame(results[highlightIndex]);
      } else if (query.trim()) {
        chooseCustomTitle();
      }
    }
  }

  function handleStatusChange(nextStatus: GameStatus) {
    setStatus(nextStatus);
    if (nextStatus === "Completed" && !completionDate) {
      setCompletionDate(getTodayLocalDate());
    }
  }

  function toggleGenre(genre: string) {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre].slice(0, 5),
    );
  }

  async function handleSubmit() {
    if (!selected) return;
    if (!platform) {
      setError("Select a platform first.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onAdd({
        title: selected.title,
        catalogSlug: selected.slug,
        coverUrl: selected.coverUrl,
        genres: selectedGenres,
        platform,
        source,
        sourceNote: sourceNote.trim() || null,
        dueDate: source === "Local Library" && dueDate ? dueDate : null,
        status,
        rating,
        completionDate: completionDate || null,
        notes: notes.trim() || null,
        dlcs,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add game.");
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add game to library"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#121624] shadow-2xl sm:max-h-[86vh] sm:max-w-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            {selected && (
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Back to search results"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-white">
                  {selected ? "Add to Library" : "Search Game Catalog"}
                </h2>
                {!selected && (
                  <span className="hidden rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-300 ring-1 ring-violet-500/30 sm:inline-flex">
                    {CATALOG_COUNT}+ curated + live search
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                {selected
                  ? "Choose your platform, source, and status"
                  : "Search by title, genre, or year — arrow keys + Enter to pick fast"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Search Catalog */}
        {!selected ? (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-white/8 p-4 pb-3 sm:px-6">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search by title, console, genre, or year (e.g. Pokopia, GTA VI, Switch 2)…"
                  className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#1A2034] py-3 pr-10 pl-11 text-sm text-white placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Quick Genre Browse Pills */}
              <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
                {BROWSE_GENRES.map((genre) => {
                  const active = browseGenre === genre;
                  return (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => setBrowseGenre(genre)}
                      className={`min-h-[32px] shrink-0 rounded-full px-3 py-1 text-xs font-medium transition active:scale-95 ${
                        active
                          ? "bg-violet-600 text-white shadow-xs shadow-violet-600/30"
                          : "bg-white/[0.06] text-slate-300 hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      {genre}
                    </button>
                  );
                })}
              </div>

              {searching && (
                <p className="mt-2 text-xs text-violet-300">Searching curated &amp; live catalog…</p>
              )}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
              {results.length > 0 ? (
                <ul className="space-y-1.5">
                  {results.map((game, idx) => {
                    const isHighlighted = idx === highlightIndex;
                    const isLiveSteam = game.slug.startsWith("steam-");
                    return (
                      <li key={game.slug}>
                        <button
                          type="button"
                          onClick={() => chooseCatalogGame(game)}
                          onMouseEnter={() => setHighlightIndex(idx)}
                          className={`flex min-h-[68px] w-full items-center gap-3.5 rounded-xl p-2 text-left transition active:scale-[0.99] ${
                            isHighlighted
                              ? "bg-violet-500/15 ring-1 ring-violet-500/40"
                              : "hover:bg-white/[0.05]"
                          }`}
                        >
                          <GameCover
                            title={game.title}
                            coverUrl={game.coverUrl}
                            genres={game.genres}
                            accent={game.accent}
                            compact
                            className="h-16 w-11 shrink-0 rounded-lg shadow-md"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-2">
                              <span className="truncate text-sm font-semibold text-white">
                                {game.title}
                              </span>
                              {game.year > 0 && (
                                <span className="shrink-0 text-xs text-slate-400">
                                  {game.year}
                                </span>
                              )}
                              {isLiveSteam && (
                                <span className="shrink-0 rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-medium text-sky-300">
                                  Steam
                                </span>
                              )}
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {(() => {
                                const nativePlats = getCatalogGameNativePlatforms(game);
                                const shown = nativePlats.slice(0, 3);
                                const extra = nativePlats.length - shown.length;
                                return (
                                  <>
                                    {shown.map((plat) => (
                                      <span
                                        key={plat}
                                        className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-200 ring-1 ring-violet-500/25"
                                      >
                                        {getPlatformShortLabel(plat)}
                                      </span>
                                    ))}
                                    {extra > 0 && (
                                      <span
                                        title={nativePlats.slice(3).join(", ")}
                                        className="rounded-md bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-medium text-violet-300"
                                      >
                                        +{extra}
                                      </span>
                                    )}
                                  </>
                                );
                              })()}
                              {game.genres.slice(0, 2).map((genre) => (
                                <span
                                  key={genre}
                                  className="rounded-md bg-white/[0.07] px-2 py-0.5 text-[11px] text-slate-300"
                                >
                                  {genre}
                                </span>
                              ))}
                            </div>
                          </div>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-violet-300">
                            <Plus className="h-4 w-4" />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="py-10 text-center">
                  <p className="text-sm text-slate-400">
                    No catalog match for &ldquo;{query.trim()}&rdquo;
                    {browseGenre !== "All" ? ` in ${browseGenre}` : ""}.
                  </p>
                </div>
              )}

              {query.trim().length > 0 && (
                <button
                  type="button"
                  onClick={chooseCustomTitle}
                  className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-violet-400/40 bg-violet-500/10 px-4 py-3 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20"
                >
                  <Sparkles className="h-4 w-4" />
                  Add &ldquo;{query.trim()}&rdquo; as a custom title
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Step 2: Entry Form */
          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <GameCover
                title={selected.title}
                coverUrl={selected.coverUrl}
                genres={selectedGenres}
                accent={selected.accent}
                compact
                className="h-24 w-16 shrink-0 rounded-xl shadow-lg"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-white">{selected.title}</h3>
                {selected.year > 0 && (
                  <p className="text-xs text-slate-400">Released {selected.year}</p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {selectedGenres.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-200 ring-1 ring-violet-500/30"
                    >
                      {genre}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => setEditingGenres((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <Tag className="h-3 w-3" />
                    {editingGenres ? "Done" : "Edit tags"}
                  </button>
                </div>
              </div>
            </div>

            {editingGenres && (
              <div className="animate-fade-in mt-4 rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Genre Tags (up to 5)
                </label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {ALL_GENRE_TAGS.map((genre) => {
                    const active = selectedGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => toggleGenre(genre)}
                        className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                          active
                            ? "bg-violet-600 text-white"
                            : "bg-white/[0.05] text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Platform */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Platform
                </label>
                {selected &&
                  !selected.slug.startsWith("custom-") &&
                  selected.platforms &&
                  selected.platforms.length > 0 && (
                    <span className="text-[11px] text-slate-500">
                      Available platforms for this title
                    </span>
                  )}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectablePlatforms.map((p) => {
                  const active = platform === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPlatform(p)}
                      className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                        active
                          ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 ring-1 ring-violet-400"
                          : "border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Source */}
            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Source
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {GAME_SOURCES.map((s) => {
                  const active = source === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSource(s)}
                      className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                        active
                          ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 ring-1 ring-violet-400"
                          : "border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={sourceNote}
                onChange={(e) => setSourceNote(e.target.value)}
                maxLength={100}
                placeholder={
                  source === "Local Library"
                    ? "Branch or details (optional, e.g. Central Branch)"
                    : "Store or details (optional, e.g. Steam, Game Pass, Borrowed from Sam)"
                }
                className="mt-2.5 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#1A2034] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            {/* Due Date (only when Local Library) */}
            {source === "Local Library" && (
              <div className="animate-fade-in mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
                  <CalendarClock className="h-4 w-4" />
                  Library Due Date (optional)
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-amber-400/30 bg-[#121624] px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
                <p className="mt-1.5 text-xs text-amber-200/80">
                  PlayQueue will highlight due-date reminders on your dashboard and library.
                </p>
              </div>
            )}

            {/* Status */}
            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Status
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {GAME_STATUSES.map((st) => {
                  const active = status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(st)}
                      className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                        active
                          ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 ring-1 ring-violet-400"
                          : "border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DLC & Expansions (Optional) */}
            <div className="mt-5">
              <DlcManagerSection
                gameTitle={selected.title}
                catalogSlug={selected.slug}
                dlcs={dlcs}
                onChange={setDlcs}
              />
            </div>

            {/* Optional Rating & Completion Date */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Personal Rating (optional)
                </label>
                <div className="mt-2">
                  <StarRatingInput value={rating} onChange={setRating} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Completion Date {status === "Completed" ? "(recommended)" : "(optional)"}
                </label>
                <input
                  type="date"
                  value={completionDate}
                  onChange={(e) => setCompletionDate(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#1A2034] px-3.5 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Personal Notes */}
            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Personal Notes (optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={1000}
                placeholder="Where you left off, difficulty, or quick thoughts…"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#1A2034] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="mt-3 text-sm text-rose-400">
                {error}
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[44px] rounded-xl border border-white/12 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10"
              >
                Back
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSubmit()}
                className="min-h-[44px] rounded-xl bg-violet-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 active:scale-[0.98] disabled:opacity-60"
              >
                {saving ? "Saving…" : "Save to Library"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
