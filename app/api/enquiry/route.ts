import { NextResponse } from "next/server";
import { addEnquiry, enquiryInputSchema } from "@/lib/content/enquiries";
import { notifyNewEnquiry } from "@/lib/content/notify";

const LIMIT = 10;
const WINDOW_MS = 3600 * 1000;
const hits = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const bucket = hits.get(ip);
  if (bucket && bucket.resetAt > now && bucket.count >= LIMIT) {
    return NextResponse.json({ error: "Too many enquiries from this connection. Please call the office instead." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: humans never see or fill this field; bots do.
  if (typeof (body as Record<string, unknown>).website === "string" && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true, reference: "RECEIVED" });
  }

  const parsed = enquiryInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.issues.map((i) => `${i.path.join(".") || "form"}: ${i.message}`) },
      { status: 422 }
    );
  }

  const enquiry = await addEnquiry(parsed.data);
  await notifyNewEnquiry(enquiry);
  hits.set(
    ip,
    bucket && bucket.resetAt > now
      ? { count: bucket.count + 1, resetAt: bucket.resetAt }
      : { count: 1, resetAt: now + WINDOW_MS }
  );
  return NextResponse.json({ ok: true, reference: enquiry.reference }, { status: 201 });
}
