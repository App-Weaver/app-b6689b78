import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import type { GameProgressReport } from "@/lib/hub-bridge";
import { ensureSchema } from "@/lib/schema";

export async function GET(req: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { synced: false, reason: "unauthorized", reports: [] as GameProgressReport[] },
      { status: 401 },
    );
  }

  const rawDays = Number(req.nextUrl.searchParams.get("days") ?? 14);
  const days = Number.isFinite(rawDays) ? Math.min(60, Math.max(1, Math.floor(rawDays))) : 14;

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ synced: true, days, reports: [] as GameProgressReport[] });
  }

  try {
    await ensureSchema();
    const userIds = getSessionUserIds(session);
    const rows = await sql`
      SELECT status, COUNT(*)::int AS count
      FROM game_entries
      WHERE user_id = ANY(${userIds})
      GROUP BY status
    `;
    const counts: Record<string, number> = {};
    for (const row of rows) {
      counts[String(row.status)] = Number(row.count) || 0;
    }

    return NextResponse.json({
      synced: true,
      days,
      libraryCounts: counts,
      reports: [] as GameProgressReport[],
    });
  } catch {
    return NextResponse.json({ synced: true, days, reports: [] as GameProgressReport[] });
  }
}
