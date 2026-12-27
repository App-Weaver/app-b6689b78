import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getSessionUserIds } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { DEFAULT_ACTIVE_PLATFORMS } from "@/lib/platforms";
import { ensureSchema } from "@/lib/schema";

const MAX_NOT_INTERESTED = 2000;

function sanitizeSlugs(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const unique = new Set<string>();
  for (const item of input) {
    if (typeof item !== "string") continue;
    const normalized = item.trim().toLowerCase().slice(0, 140);
    if (normalized) {
      unique.add(normalized);
      if (unique.size >= MAX_NOT_INTERESTED) break;
    }
  }
  return Array.from(unique);
}

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: "Sign in to access your dismissed games." },
      { status: 401 },
    );
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  await ensureSchema();
  const userIds = getSessionUserIds(session);

  const rows = await sql`
    SELECT not_interested_slugs
    FROM user_platforms
    WHERE user_id = ANY(${userIds})
    ORDER BY updated_at DESC
    LIMIT 1
  `;

  const notInterestedSlugs = sanitizeSlugs(rows[0]?.not_interested_slugs);
  return NextResponse.json({ notInterestedSlugs });
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: "Sign in to save dismissed games." },
      { status: 401 },
    );
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  let body: { notInterestedSlugs?: unknown };
  try {
    body = (await request.json()) as { notInterestedSlugs?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!Array.isArray(body.notInterestedSlugs)) {
    return NextResponse.json(
      { error: "notInterestedSlugs must be an array." },
      { status: 400 },
    );
  }

  const cleaned = sanitizeSlugs(body.notInterestedSlugs);
  await ensureSchema();

  await sql`
    INSERT INTO user_platforms (user_id, active_platforms, not_interested_slugs, updated_at)
    VALUES (
      ${session.user.id},
      ${JSON.stringify(DEFAULT_ACTIVE_PLATFORMS)}::jsonb,
      ${JSON.stringify(cleaned)}::jsonb,
      NOW()
    )
    ON CONFLICT (user_id)
    DO UPDATE SET
      not_interested_slugs = EXCLUDED.not_interested_slugs,
      updated_at = NOW()
  `;

  return NextResponse.json({ notInterestedSlugs: cleaned });
}
