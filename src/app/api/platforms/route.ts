import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { DEFAULT_ACTIVE_PLATFORMS, PLATFORM_CATALOG } from "@/lib/platforms";
import { ensureSchema } from "@/lib/schema";

const VALID_PLATFORM_NAMES = new Set(PLATFORM_CATALOG.map((p) => p.name));

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to access your platforms." }, { status: 401 });
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  await ensureSchema();
  const userIds = getSessionUserIds(session);

  const rows = await sql`
    SELECT active_platforms
    FROM user_platforms
    WHERE user_id = ANY(${userIds})
    ORDER BY updated_at DESC
    LIMIT 1
  `;

  const stored = rows[0]?.active_platforms;
  const activePlatforms = Array.isArray(stored)
    ? stored.filter((p): p is string => typeof p === "string" && VALID_PLATFORM_NAMES.has(p))
    : DEFAULT_ACTIVE_PLATFORMS;

  return NextResponse.json({
    activePlatforms: activePlatforms.length > 0 ? activePlatforms : DEFAULT_ACTIVE_PLATFORMS,
  });
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to save platforms." }, { status: 401 });
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  let body: { activePlatforms?: unknown };
  try {
    body = (await request.json()) as { activePlatforms?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!Array.isArray(body.activePlatforms)) {
    return NextResponse.json({ error: "activePlatforms must be an array." }, { status: 400 });
  }

  const cleaned = Array.from(
    new Set(
      body.activePlatforms.filter(
        (p): p is string => typeof p === "string" && VALID_PLATFORM_NAMES.has(p),
      ),
    ),
  );

  await ensureSchema();

  await sql`
    INSERT INTO user_platforms (user_id, active_platforms, updated_at)
    VALUES (${session.user.id}, ${JSON.stringify(cleaned)}::jsonb, NOW())
    ON CONFLICT (user_id)
    DO UPDATE SET active_platforms = EXCLUDED.active_platforms, updated_at = NOW()
  `;

  return NextResponse.json({ activePlatforms: cleaned });
}
