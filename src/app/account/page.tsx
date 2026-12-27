import Link from "next/link";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/sign-out-button";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { ensureSchema } from "@/lib/schema";

export default async function AccountPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/auth?redirect=/account");
  }

  let totalGames = 0;
  let completedGames = 0;
  let currentlyPlaying = 0;
  const sql = getSql();
  if (sql) {
    try {
      await ensureSchema();
      const userIds = getSessionUserIds(session);
      const rows = await sql`
        SELECT status, COUNT(*)::int AS count
        FROM game_entries
        WHERE user_id = ANY(${userIds})
        GROUP BY status
      `;
      for (const row of rows) {
        const count = Number(row.count) || 0;
        totalGames += count;
        if (row.status === "Completed") completedGames = count;
        if (row.status === "Currently Playing") currentlyPlaying = count;
      }
    } catch {
      // Ignore transient DB errors
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-white/10 bg-[#131724] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-violet-400">
              PlayQueue Account
            </p>
            <h1 className="mt-1 text-xl font-semibold text-white">
              {session.user.name || "Player"}
            </h1>
            <p className="text-sm text-slate-400">{session.user.email}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Cloud Synced
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center">
            <p className="text-2xl font-bold text-white">{totalGames}</p>
            <p className="text-xs text-slate-400">Total Games</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center">
            <p className="text-2xl font-bold text-sky-400">{currentlyPlaying}</p>
            <p className="text-xs text-slate-400">Playing</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center">
            <p className="text-2xl font-bold text-emerald-400">{completedGames}</p>
            <p className="text-xs text-slate-400">Completed</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
          >
            Back to PlayQueue
          </Link>
          <SignOutButton className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-rose-500/15 px-4 py-2 text-sm font-medium text-rose-300 ring-1 ring-rose-500/30 transition hover:bg-rose-500/25" />
        </div>
      </div>
    </main>
  );
}
