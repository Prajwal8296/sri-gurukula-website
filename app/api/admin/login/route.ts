import { NextResponse } from "next/server";
import { checkCredentials, SESSION_COOKIE, signSession } from "@/lib/auth";

const LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const bucket = attempts.get(ip);
  if (bucket && bucket.resetAt > now && bucket.count >= LIMIT) {
    return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  }

  const form = await request.formData().catch(() => null);
  const password = String(form?.get("password") ?? "");
  const username = String(form?.get("username") ?? "");
  const identity = checkCredentials(username, password);
  if (!identity) {
    attempts.set(
      ip,
      bucket && bucket.resetAt > now
        ? { count: bucket.count + 1, resetAt: bucket.resetAt }
        : { count: 1, resetAt: now + WINDOW_MS }
    );
    return NextResponse.json({ error: "Wrong username or password." }, { status: 401 });
  }

  attempts.delete(ip);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, signSession(identity), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 12 * 3600,
    secure: new URL(request.url).protocol === "https:",
  });
  return response;
}
