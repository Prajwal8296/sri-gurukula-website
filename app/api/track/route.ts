import { NextResponse } from "next/server";
import { recordPageview } from "@/lib/content/analytics";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const pagePath = typeof body?.path === "string" ? body.path : "";
  if (pagePath.startsWith("/")) await recordPageview(pagePath);
  return NextResponse.json({ ok: true });
}
