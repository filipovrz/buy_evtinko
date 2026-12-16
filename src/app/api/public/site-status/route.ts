import { NextResponse } from "next/server";
import { getComingSoonConfig, isComingSoonEnabled } from "@/lib/coming-soon";

export const dynamic = "force-dynamic";

export async function GET() {
  const [comingSoon, cfg] = await Promise.all([isComingSoonEnabled(), getComingSoonConfig()]);
  return NextResponse.json({
    comingSoon,
    countdownAt: cfg.countdownAt || null,
  });
}
