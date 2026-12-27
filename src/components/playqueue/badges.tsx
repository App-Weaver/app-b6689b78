"use client";

import { AlertTriangle, CalendarClock, Puzzle, Star } from "lucide-react";
import { getPlatformAccent, getPlatformShortLabel } from "@/lib/platforms";
import {
  getDueDateInfo,
  type GameDlcEntry,
  type GameSource,
  type GameStatus,
} from "@/lib/types";

const STATUS_STYLES: Record<GameStatus, string> = {
  "Currently Playing": "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30",
  "Want to Play": "bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30",
  Completed: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30",
  "Did Not Finish": "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30",
};

export function StatusBadge({ status }: { status: GameStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

export function PlatformBadge({ platform, full = false }: { platform: string; full?: boolean }) {
  const accent = getPlatformAccent(platform);
  const label = full ? platform : getPlatformShortLabel(platform);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.07] px-2 py-0.5 text-[11px] font-medium text-slate-200 ring-1 ring-white/10 whitespace-nowrap">
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function SourceBadge({
  source,
  sourceNote,
}: {
  source: GameSource;
  sourceNote?: string | null;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-slate-300 ring-1 ring-white/8 truncate max-w-[180px]"
      title={sourceNote ? `${source} — ${sourceNote}` : source}
    >
      <span className="truncate">{source}</span>
      {sourceNote && (
        <span className="truncate text-slate-400">· {sourceNote}</span>
      )}
    </span>
  );
}

export function DueDateBadge({
  dueDate,
  source,
  compact = false,
}: {
  dueDate: string | null;
  source: GameSource;
  compact?: boolean;
}) {
  const info = getDueDateInfo(dueDate, source);
  if (!info) return null;

  const isUrgent = info.state === "overdue" || info.state === "due-today";
  const isSoon = info.state === "due-soon";

  const colorClass = isUrgent
    ? "bg-rose-500/20 text-rose-200 ring-1 ring-rose-500/45"
    : isSoon
      ? "bg-amber-500/20 text-amber-200 ring-1 ring-amber-500/40"
      : "bg-sky-500/15 text-sky-200 ring-1 ring-sky-500/30";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold whitespace-nowrap ${colorClass} ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      }`}
    >
      {isUrgent ? (
        <AlertTriangle className="h-3 w-3 shrink-0" />
      ) : (
        <CalendarClock className="h-3 w-3 shrink-0" />
      )}
      {info.label}
    </span>
  );
}

export function DlcSummaryBadge({ dlcs }: { dlcs: GameDlcEntry[] }) {
  if (!dlcs || dlcs.length === 0) return null;

  const playing = dlcs.filter((d) => d.status === "Currently Playing");
  const want = dlcs.filter((d) => d.status === "Want to Play");
  const completed = dlcs.filter((d) => d.status === "Completed");

  let label = `${dlcs.length} DLC`;
  let colorClass = "bg-fuchsia-500/15 text-fuchsia-200 ring-1 ring-fuchsia-500/35";

  if (playing.length > 0) {
    label = playing.length === 1 ? `DLC: Playing` : `${playing.length} DLC Playing`;
    colorClass = "bg-sky-500/15 text-sky-200 ring-1 ring-sky-500/35";
  } else if (completed.length === dlcs.length) {
    label = dlcs.length === 1 ? "DLC Done" : `${dlcs.length}/${dlcs.length} DLC Done`;
    colorClass = "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/30";
  } else if (want.length > 0) {
    label =
      completed.length > 0
        ? `${completed.length}/${dlcs.length} DLC · ${want.length} queued`
        : `${want.length} DLC queued`;
    colorClass = "bg-fuchsia-500/15 text-fuchsia-200 ring-1 ring-fuchsia-500/35";
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${colorClass}`}
      title={dlcs.map((d) => `${d.title} (${d.status})`).join(", ")}
    >
      <Puzzle className="h-3 w-3 shrink-0" />
      {label}
    </span>
  );
}

export function StarRatingDisplay({ rating }: { rating: number | null }) {
  if (!rating) {
    return <span className="text-xs text-slate-500">—</span>;
  }
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-3.5 w-3.5 ${
            n <= rating ? "fill-amber-400 text-amber-400" : "text-slate-600"
          }`}
        />
      ))}
    </span>
  );
}

export function StarRatingInput({
  value,
  onChange,
}: {
  value: number | null;
  onChange: (next: number | null) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = value !== null && n <= value;
        return (
          <button
            key={n}
            type="button"
            onClick={() => onChange(value === n ? null : n)}
            aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:bg-white/10 active:scale-95"
          >
            <Star
              className={`h-5 w-5 transition ${
                active ? "fill-amber-400 text-amber-400 scale-105" : "text-slate-500"
              }`}
            />
          </button>
        );
      })}
      {value !== null && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="ml-1 rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-white/5 hover:text-slate-200"
        >
          Clear
        </button>
      )}
    </div>
  );
}
