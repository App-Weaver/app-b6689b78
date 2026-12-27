"use client";

import { useMemo } from "react";
import { CalendarCheck2, CheckCircle2, Gamepad2, Star, Trophy } from "lucide-react";
import { getPlatformAccent } from "@/lib/platforms";
import { getDueDateInfo, type GameEntry } from "@/lib/types";

type StatsViewProps = {
  games: GameEntry[];
  activePlatforms: string[];
};

export function StatsView({ games, activePlatforms }: StatsViewProps) {
  const stats = useMemo(() => {
    const completed = games.filter((g) => g.status === "Completed");
    const dnf = games.filter((g) => g.status === "Did Not Finish");
    const playing = games.filter((g) => g.status === "Currently Playing");
    const rated = games.filter((g) => g.rating !== null);
    const avgRating =
      rated.length > 0
        ? (rated.reduce((acc, g) => acc + (g.rating ?? 0), 0) / rated.length).toFixed(1)
        : "—";

    const dueSoonCount = games.filter((g) => {
      const info = getDueDateInfo(g.dueDate, g.source);
      return info && info.daysDiff <= 7;
    }).length;

    // Games Completed per Year
    const byYearMap = new Map<string, number>();
    for (const game of completed) {
      const dateSource = game.completionDate || game.updatedAt;
      const match = /^(\d{4})/.exec(dateSource);
      const year = match ? match[1] : "Unknown";
      byYearMap.set(year, (byYearMap.get(year) ?? 0) + 1);
    }
    const completedByYear = Array.from(byYearMap.entries())
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => b.year.localeCompare(a.year));
    const maxYearCount = Math.max(1, ...completedByYear.map((y) => y.count));

    // Platform Breakdown (active platforms + any platform with saved games)
    const platformCounts = new Map<string, number>();
    for (const p of activePlatforms) {
      platformCounts.set(p, 0);
    }
    for (const g of games) {
      platformCounts.set(g.platform, (platformCounts.get(g.platform) ?? 0) + 1);
    }
    const platformBreakdown = Array.from(platformCounts.entries())
      .map(([platform, count]) => ({ platform, count }))
      .sort((a, b) => b.count - a.count || a.platform.localeCompare(b.platform));

    // Completion vs DNF ratio
    const finishedTotal = completed.length + dnf.length;
    const completedPct =
      finishedTotal > 0 ? Math.round((completed.length / finishedTotal) * 100) : 0;
    const dnfPct = finishedTotal > 0 ? 100 - completedPct : 0;

    return {
      total: games.length,
      completedCount: completed.length,
      dnfCount: dnf.length,
      playingCount: playing.length,
      avgRating,
      dueSoonCount,
      completedByYear,
      maxYearCount,
      platformBreakdown,
      finishedTotal,
      completedPct,
      dnfPct,
    };
  }, [games, activePlatforms]);

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
          Stats &amp; Play History
        </h2>
        <p className="mt-0.5 text-xs text-slate-400">
          Completion trends, platform distribution, and finish rate
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#131724] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Gamepad2 className="h-4 w-4 text-violet-400" />
            Total Library
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#131724] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Trophy className="h-4 w-4 text-emerald-400" />
            Completed
          </div>
          <p className="mt-2 text-2xl font-bold text-emerald-300">{stats.completedCount}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#131724] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Star className="h-4 w-4 text-amber-400" />
            Avg Rating
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-300">{stats.avgRating}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#131724] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CalendarCheck2 className="h-4 w-4 text-sky-400" />
            Library Due Soon
          </div>
          <p className="mt-2 text-2xl font-bold text-sky-300">{stats.dueSoonCount}</p>
        </div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Games Completed per Year */}
        <section className="rounded-2xl border border-white/10 bg-[#131724] p-5">
          <h3 className="text-sm font-semibold text-white">Games Completed per Year</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Grouped by completion date
          </p>

          {stats.completedByYear.length === 0 ? (
            <p className="mt-6 text-sm text-slate-400">
              Mark games as Completed to start building your yearly history.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {stats.completedByYear.map(({ year, count }) => {
                const widthPct = Math.max(10, Math.round((count / stats.maxYearCount) * 100));
                return (
                  <div key={year} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{year}</span>
                      <span className="font-mono text-emerald-300">
                        {count} {count === 1 ? "game" : "games"}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Completion vs DNF Ratio */}
        <section className="rounded-2xl border border-white/10 bg-[#131724] p-5">
          <h3 className="text-sm font-semibold text-white">Completion vs. DNF Ratio</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Finished playthroughs compared against Did Not Finish
          </p>

          {stats.finishedTotal === 0 ? (
            <p className="mt-6 text-sm text-slate-400">
              No Completed or Did Not Finish entries yet.
            </p>
          ) : (
            <div className="mt-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-bold text-emerald-300">
                    {stats.completedPct}%
                  </span>
                  <span className="ml-2 text-xs text-slate-400">completion rate</span>
                </div>
                <span className="text-xs text-slate-400">
                  {stats.finishedTotal} resolved
                </span>
              </div>

              <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="bg-emerald-500 transition-all duration-500"
                  style={{ width: `${stats.completedPct}%` }}
                />
                <div
                  className="bg-rose-500 transition-all duration-500"
                  style={{ width: `${stats.dnfPct}%` }}
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Completed
                  </div>
                  <p className="mt-1 text-xl font-bold text-white">{stats.completedCount}</p>
                  <p className="text-[11px] text-emerald-200/75">{stats.completedPct}% of finished</p>
                </div>
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3">
                  <div className="text-xs font-medium text-rose-300">Did Not Finish</div>
                  <p className="mt-1 text-xl font-bold text-white">{stats.dnfCount}</p>
                  <p className="text-[11px] text-rose-200/75">{stats.dnfPct}% of finished</p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Platform Breakdown */}
      <section className="rounded-2xl border border-white/10 bg-[#131724] p-5">
        <h3 className="text-sm font-semibold text-white">Platform Breakdown</h3>
        <p className="mt-0.5 text-xs text-slate-400">
          Distribution of library entries across your platforms
        </p>

        {stats.platformBreakdown.length === 0 ? (
          <p className="mt-4 text-sm text-slate-400">No active platforms selected.</p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {stats.platformBreakdown.map(({ platform, count }) => {
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              const accent = getPlatformAccent(platform);
              return (
                <div
                  key={platform}
                  className="rounded-xl border border-white/8 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-slate-200">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      {platform}
                    </span>
                    <span className="text-slate-400">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${count > 0 ? Math.max(6, pct) : 0}%`,
                        backgroundColor: accent,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
