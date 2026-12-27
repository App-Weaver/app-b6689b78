"use client";

import { useState } from "react";
import { CalendarClock, Trash2, X } from "lucide-react";
import { findCatalogGame, getSelectablePlatformsForCatalogGame } from "@/lib/game-catalog";
import {
  GAME_SOURCES,
  GAME_STATUSES,
  getTodayLocalDate,
  type GameDlcEntry,
  type GameEntry,
  type GameSource,
  type GameStatus,
  type UpdateGameInput,
} from "@/lib/types";
import { StarRatingInput } from "./badges";
import { DlcManagerSection } from "./dlc-manager-section";
import { GameCover } from "./game-cover";

type EditGameSheetProps = {
  game: GameEntry | null;
  activePlatforms: string[];
  onClose: () => void;
  onSave: (id: string, updates: UpdateGameInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

export function EditGameSheet({
  game,
  activePlatforms,
  onClose,
  onSave,
  onDelete,
}: EditGameSheetProps) {
  if (!game) return null;
  return (
    <EditGameSheetContent
      key={game.id}
      game={game}
      activePlatforms={activePlatforms}
      onClose={onClose}
      onSave={onSave}
      onDelete={onDelete}
    />
  );
}

function EditGameSheetContent({
  game,
  activePlatforms,
  onClose,
  onSave,
  onDelete,
}: Omit<EditGameSheetProps, "game"> & { game: GameEntry }) {
  const [platform, setPlatform] = useState(game.platform);
  const [source, setSource] = useState<GameSource>(game.source);
  const [sourceNote, setSourceNote] = useState(game.sourceNote ?? "");
  const [dueDate, setDueDate] = useState(game.dueDate ?? "");
  const [status, setStatus] = useState<GameStatus>(game.status);
  const [rating, setRating] = useState<number | null>(game.rating);
  const [completionDate, setCompletionDate] = useState(game.completionDate ?? "");
  const [notes, setNotes] = useState(game.notes ?? "");
  const [dlcs, setDlcs] = useState<GameDlcEntry[]>(() => game.dlcs ?? []);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const catalogMatch = findCatalogGame(game.title, game.catalogSlug);
  const gamePlatforms = getSelectablePlatformsForCatalogGame(catalogMatch, activePlatforms);
  const selectablePlatforms = gamePlatforms.includes(game.platform)
    ? gamePlatforms
    : [game.platform, ...gamePlatforms];

  function handleStatusChange(next: GameStatus) {
    setStatus(next);
    if (next === "Completed" && !completionDate) {
      setCompletionDate(getTodayLocalDate());
    }
  }

  async function handleSave() {
    if (!game) return;
    setSaving(true);
    setError(null);
    try {
      await onSave(game.id, {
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
      setError(err instanceof Error ? err.message : "Could not save changes.");
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!game) return;
    setSaving(true);
    try {
      await onDelete(game.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete game.");
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${game.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#121624] shadow-2xl sm:max-h-[86vh] sm:max-w-xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <GameCover
              title={game.title}
              coverUrl={game.coverUrl}
              genres={game.genres}
              compact
              className="h-12 w-9 shrink-0 rounded-lg"
            />
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-white">{game.title}</h2>
              <p className="truncate text-xs text-slate-400">
                {game.genres.join(" · ") || "Edit game details"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {/* Status */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Base Game Status
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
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

          {/* DLC & Expansions */}
          <DlcManagerSection
            gameTitle={game.title}
            catalogSlug={game.catalogSlug}
            dlcs={dlcs}
            onChange={setDlcs}
          />

          {/* Platform */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Platform
              </label>
              {catalogMatch && (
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
                    className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                      active
                        ? "bg-violet-600 text-white ring-1 ring-violet-400"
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
          <div>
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
                    className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                      active
                        ? "bg-violet-600 text-white ring-1 ring-violet-400"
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
              placeholder="Store, branch, or custom note (optional)"
              className="mt-2.5 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#1A2034] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          {/* Due Date */}
          {source === "Local Library" && (
            <div className="animate-fade-in rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <CalendarClock className="h-4 w-4" />
                Library Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-amber-400/30 bg-[#121624] px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          )}

          {/* Rating & Completion Date */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Personal Rating
              </label>
              <div className="mt-2">
                <StarRatingInput value={rating} onChange={setRating} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Completion Date
              </label>
              <input
                type="date"
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#1A2034] px-3.5 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Personal Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={1000}
              placeholder="Where you paused, favorite moments, or reminders…"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#1A2034] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-rose-400">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6">
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/10"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleDelete()}
                className="min-h-[44px] rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="min-h-[44px] rounded-xl px-2.5 py-2 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-white/12 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="min-h-[44px] rounded-xl bg-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 active:scale-[0.98] disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
