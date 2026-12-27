"use client";

import { useMemo } from "react";
import { Check } from "lucide-react";
import { PLATFORM_CATALOG, type PlatformCategory } from "@/lib/platforms";
import type { GameEntry } from "@/lib/types";

type PlatformsViewProps = {
  activePlatforms: string[];
  games: GameEntry[];
  onTogglePlatform: (platformName: string) => void;
};

const CATEGORIES: PlatformCategory[] = [
  "Modern Consoles",
  "PC & Handhelds",
  "Retro Classics",
];

export function PlatformsView({
  activePlatforms,
  games,
  onTogglePlatform,
}: PlatformsViewProps) {
  const countsByPlatform = useMemo(() => {
    const map = new Map<string, number>();
    for (const g of games) {
      map.set(g.platform, (map.get(g.platform) ?? 0) + 1);
    }
    return map;
  }, [games]);

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            My Platforms
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Toggle the consoles and devices you play on. Only active platforms appear in quick filters and add forms.
          </p>
        </div>
        <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300 ring-1 ring-violet-500/30">
          {activePlatforms.length} active
        </span>
      </div>

      {CATEGORIES.map((category) => {
        const items = PLATFORM_CATALOG.filter((p) => p.category === category);
        return (
          <section key={category} className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {category}
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((platform) => {
                const active = activePlatforms.includes(platform.name);
                const gameCount = countsByPlatform.get(platform.name) ?? 0;

                return (
                  <button
                    key={platform.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onTogglePlatform(platform.name)}
                    className={`flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition active:scale-[0.99] ${
                      active
                        ? "border-violet-500/50 bg-violet-500/12 shadow-md shadow-violet-950/30"
                        : "border-white/8 bg-[#131724] hover:border-white/18 hover:bg-[#171C2D]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white/15"
                        style={{ backgroundColor: platform.accent }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {platform.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {gameCount === 0
                            ? "No games tracked"
                            : `${gameCount} ${gameCount === 1 ? "game" : "games"} in library`}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                        active
                          ? "bg-violet-600 text-white"
                          : "border border-white/15 bg-white/[0.03] text-transparent"
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
