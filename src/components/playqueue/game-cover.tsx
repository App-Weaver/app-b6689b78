"use client";

import { useState } from "react";
import { Gamepad2 } from "lucide-react";
import { resolveCatalogCover } from "@/lib/game-catalog";

type GameCoverProps = {
  title: string;
  coverUrl: string | null;
  catalogSlug?: string | null;
  genres?: string[];
  accent?: string;
  className?: string;
  compact?: boolean;
};

const FALLBACK_GRADIENTS = [
  "from-violet-600 via-indigo-700 to-slate-950",
  "from-sky-600 via-blue-800 to-slate-950",
  "from-emerald-600 via-teal-800 to-slate-950",
  "from-rose-600 via-pink-800 to-slate-950",
  "from-amber-600 via-orange-800 to-slate-950",
  "from-fuchsia-600 via-purple-800 to-slate-950",
  "from-cyan-600 via-sky-900 to-slate-950",
];

function hashTitle(title: string): number {
  let h = 0;
  for (let i = 0; i < title.length; i += 1) {
    h = (h * 31 + title.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function GameCover({
  title,
  coverUrl,
  catalogSlug,
  genres = [],
  accent,
  className = "",
  compact = false,
}: GameCoverProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const resolvedUrl = resolveCatalogCover(coverUrl, title, catalogSlug);
  const showImage = Boolean(resolvedUrl) && failedUrl !== resolvedUrl;
  const gradientClass = FALLBACK_GRADIENTS[hashTitle(title) % FALLBACK_GRADIENTS.length];
  const primaryGenre = genres[0] ?? "Game";

  return (
    <div
      className={`relative overflow-hidden bg-[#181D2E] select-none ${className}`}
      style={!showImage && accent ? { background: `linear-gradient(155deg, ${accent} 0%, #111625 75%, #090C14 100%)` } : undefined}
    >
      {showImage ? (
        <>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-50`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedUrl!}
            alt={title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailedUrl(resolvedUrl)}
            className="relative h-full w-full object-cover"
          />
        </>
      ) : (
        <div
          className={`flex h-full w-full flex-col justify-between ${
            accent ? "" : `bg-gradient-to-br ${gradientClass}`
          } ${compact ? "p-2" : "p-3.5"}`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/30 text-white/80 backdrop-blur-xs">
              <Gamepad2 className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
            </span>
            {!compact && (
              <span className="truncate rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/85 backdrop-blur-xs">
                {primaryGenre}
              </span>
            )}
          </div>
          <div className="mt-auto">
            <p
              className={`font-bold leading-tight text-white drop-shadow-xs ${
                compact ? "line-clamp-3 text-[11px]" : "line-clamp-4 text-sm sm:text-base"
              }`}
            >
              {title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
