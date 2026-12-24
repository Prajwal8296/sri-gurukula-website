import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteEnquiry, setEnquiryStatus } from "@/lib/content/enquiries";
import { isSameOrigin } from "@/lib/http";
import { hasRole } from "@/lib/auth";

const patchSchema = z.object({ status: z.enum(["new", "read"]) }).strict();

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });
  const { id } = await params;
  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid patch" }, { status: 400 });
  const enquiry = await setEnquiryStatus(id, parsed.data.status);
  if (!enquiry) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ enquiry });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });
  const { id } = await params;
  const removed = await deleteEnquiry(id);
  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
