"use client";

import { useMemo, useState } from "react";
import { Check, PackagePlus, Plus, Puzzle, Search, Trash2, X } from "lucide-react";
import {
  DLC_CATALOG_COUNT,
  searchDlcCatalog,
  type CatalogDlc,
} from "@/lib/dlc-catalog";
import {
  GAME_STATUSES,
  getTodayLocalDate,
  type GameDlcEntry,
  type GameStatus,
} from "@/lib/types";

type DlcManagerSectionProps = {
  gameTitle: string;
  catalogSlug?: string | null;
  dlcs: GameDlcEntry[];
  onChange: (nextDlcs: GameDlcEntry[]) => void;
  defaultOpenPicker?: boolean;
};

const DLC_STATUS_PILL: Record<GameStatus, string> = {
  "Want to Play": "border-violet-500/40 bg-violet-500/15 text-violet-200",
  "Currently Playing": "border-sky-500/40 bg-sky-500/15 text-sky-200",
  Completed: "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
  "Did Not Finish": "border-rose-500/40 bg-rose-500/15 text-rose-200",
};

function createDlcId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `dlc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function DlcManagerSection({
  gameTitle,
  catalogSlug,
  dlcs,
  onChange,
  defaultOpenPicker = false,
}: DlcManagerSectionProps) {
  const [pickerOpen, setPickerOpen] = useState(defaultOpenPicker);
  const [query, setQuery] = useState("");

  const { matchingGame, otherResults } = useMemo(
    () => searchDlcCatalog(query, catalogSlug, gameTitle, 18),
    [query, catalogSlug, gameTitle],
  );

  const attachedSlugs = useMemo(
    () => new Set(dlcs.map((d) => d.slug).filter((s): s is string => Boolean(s))),
    [dlcs],
  );
  const attachedTitles = useMemo(
    () => new Set(dlcs.map((d) => d.title.toLowerCase())),
    [dlcs],
  );

  function addCatalogDlc(item: CatalogDlc) {
    if (attachedSlugs.has(item.slug) || attachedTitles.has(item.title.toLowerCase())) {
      return;
    }
    const next: GameDlcEntry = {
      id: createDlcId(),
      slug: item.slug,
      title: item.title,
      status: "Want to Play",
      completionDate: null,
      rating: null,
      notes: null,
      addedAt: new Date().toISOString(),
    };
    onChange([...dlcs, next]);
  }

  function addCustomDlc() {
    const trimmed = query.trim();
    if (!trimmed) return;
    if (attachedTitles.has(trimmed.toLowerCase())) {
      setQuery("");
      return;
    }
    const next: GameDlcEntry = {
      id: createDlcId(),
      slug: null,
      title: trimmed.slice(0, 140),
      status: "Want to Play",
      completionDate: null,
      rating: null,
      notes: null,
      addedAt: new Date().toISOString(),
    };
    onChange([...dlcs, next]);
    setQuery("");
  }

  function updateDlcStatus(id: string, nextStatus: GameStatus) {
    onChange(
      dlcs.map((dlc) => {
        if (dlc.id !== id) return dlc;
        return {
          ...dlc,
          status: nextStatus,
          completionDate:
            nextStatus === "Completed"
              ? dlc.completionDate ?? getTodayLocalDate()
              : dlc.completionDate,
        };
      }),
    );
  }

  function updateDlcCompletionDate(id: string, completionDate: string) {
    onChange(
      dlcs.map((dlc) =>
        dlc.id === id ? { ...dlc, completionDate: completionDate || null } : dlc,
      ),
    );
  }

  function removeDlc(id: string) {
    onChange(dlcs.filter((dlc) => dlc.id !== id));
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Puzzle className="h-4 w-4 text-fuchsia-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            DLC &amp; Expansions
          </span>
          {dlcs.length > 0 && (
            <span className="rounded-full bg-fuchsia-500/15 px-2 py-0.5 text-[11px] font-semibold text-fuchsia-300 ring-1 ring-fuchsia-500/30">
              {dlcs.length}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => setPickerOpen((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-fuchsia-500/35 bg-fuchsia-500/12 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20 active:scale-95"
        >
          {pickerOpen ? (
            <>
              <X className="h-3.5 w-3.5" />
              Close DLC Library
            </>
          ) : (
            <>
              <PackagePlus className="h-3.5 w-3.5" />
              Add from DLC Library
            </>
          )}
        </button>
      </div>

      <p className="mt-1 text-[11px] text-slate-400">
        Each DLC tracks its own status independently — keep the base game Completed while playing or queuing expansions.
      </p>

      {/* Quick one-tap matching DLC chips even when picker is collapsed */}
      {!pickerOpen && matchingGame.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {matchingGame.map((item) => {
            const added = attachedSlugs.has(item.slug) || attachedTitles.has(item.title.toLowerCase());
            return (
              <button
                key={item.slug}
                type="button"
                disabled={added}
                onClick={() => addCatalogDlc(item)}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition active:scale-95 ${
                  added
                    ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 opacity-80"
                    : "border border-white/10 bg-white/[0.04] text-slate-200 hover:border-fuchsia-400/40 hover:bg-fuchsia-500/15 hover:text-white"
                }`}
              >
                {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3 text-fuchsia-300" />}
                {item.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Attached DLC List */}
      {dlcs.length > 0 && (
        <ul className="mt-3 space-y-2.5">
          {dlcs.map((dlc) => (
            <li
              key={dlc.id}
              className="animate-fade-in rounded-xl border border-white/10 bg-[#151A2B] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">{dlc.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeDlc(dlc.id)}
                  aria-label={`Remove ${dlc.title}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {GAME_STATUSES.map((st) => {
                  const active = dlc.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateDlcStatus(dlc.id, st)}
                      className={`min-h-[34px] rounded-lg border px-2 py-1 text-[11px] font-semibold transition active:scale-[0.98] ${
                        active
                          ? DLC_STATUS_PILL[st]
                          : "border-white/8 bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-slate-200"
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>

              {dlc.status === "Completed" && (
                <div className="mt-2 flex items-center gap-2">
                  <label className="text-[11px] text-slate-400">Completed:</label>
                  <input
                    type="date"
                    value={dlc.completionDate ?? ""}
                    onChange={(e) => updateDlcCompletionDate(dlc.id, e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#0F1320] px-2 py-1 text-[11px] text-white focus:border-violet-500 focus:outline-none"
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Expandable Curated DLC Library Picker */}
      {pickerOpen && (
        <div className="animate-fade-in mt-3 rounded-xl border border-fuchsia-500/25 bg-[#0F1320] p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (matchingGame.length === 1 && !attachedSlugs.has(matchingGame[0].slug)) {
                    addCatalogDlc(matchingGame[0]);
                  } else if (otherResults.length === 1 && !attachedSlugs.has(otherResults[0].slug)) {
                    addCatalogDlc(otherResults[0]);
                  } else if (query.trim()) {
                    addCustomDlc();
                  }
                }
              }}
              placeholder={`Search ${DLC_CATALOG_COUNT}+ curated DLCs or type a custom add-on…`}
              className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#171D30] py-2 pr-8 pl-9 text-xs text-white placeholder:text-slate-500 focus:border-fuchsia-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear DLC search"
                className="absolute top-1/2 right-2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="mt-2.5 max-h-52 space-y-3 overflow-y-auto pr-1">
            {matchingGame.length > 0 && (
              <div>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-fuchsia-300">
                  DLC for {gameTitle}
                </p>
                <div className="space-y-1">
                  {matchingGame.map((item) => {
                    const added =
                      attachedSlugs.has(item.slug) || attachedTitles.has(item.title.toLowerCase());
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        disabled={added}
                        onClick={() => addCatalogDlc(item)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                          added
                            ? "bg-emerald-500/10 text-emerald-300"
                            : "bg-white/[0.03] text-slate-200 hover:bg-fuchsia-500/15 hover:text-white"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="font-semibold">{item.title}</span>
                          <span className="ml-2 text-[11px] text-slate-400">
                            {item.type} · {item.year}
                          </span>
                        </div>
                        {added ? (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-emerald-300">
                            <Check className="h-3.5 w-3.5" />
                            Added
                          </span>
                        ) : (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-fuchsia-300">
                            <Plus className="h-3.5 w-3.5" />
                            Add
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {otherResults.length > 0 && (
              <div>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {query.trim() ? "More DLC Library Matches" : "Browse DLC Library"}
                </p>
                <div className="space-y-1">
                  {otherResults.map((item) => {
                    const added =
                      attachedSlugs.has(item.slug) || attachedTitles.has(item.title.toLowerCase());
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        disabled={added}
                        onClick={() => addCatalogDlc(item)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                          added
                            ? "bg-emerald-500/10 text-emerald-300"
                            : "bg-white/[0.03] text-slate-200 hover:bg-white/[0.08] hover:text-white"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{item.title}</p>
                          <p className="truncate text-[11px] text-slate-400">
                            {item.baseGameTitle} · {item.type} ({item.year})
                          </p>
                        </div>
                        {added ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                        ) : (
                          <Plus className="h-3.5 w-3.5 shrink-0 text-fuchsia-300" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {query.trim().length > 0 && (
              <button
                type="button"
                onClick={addCustomDlc}
                className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-2 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20"
              >
                <Plus className="h-3.5 w-3.5" />
                Add &ldquo;{query.trim()}&rdquo; as custom DLC
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
