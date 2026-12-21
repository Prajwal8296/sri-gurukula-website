import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteMedia, updateMedia } from "@/lib/content/media";
import { isSameOrigin } from "@/lib/http";

const patchSchema = z
  .object({
    caption: z.string().max(300).optional(),
    alt: z.string().max(300).optional(),
    category: z.string().min(1).max(60).optional(),
  })
  .strict();

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });

  const { id } = await params;
  const patch = patchSchema.safeParse(await request.json().catch(() => null));
  if (!patch.success) return NextResponse.json({ error: "Invalid patch" }, { status: 400 });

  const entry = await updateMedia(id, patch.data);
  if (!entry) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ media: entry });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });

  const { id } = await params;
  const result = await deleteMedia(id);
  return NextResponse.json(result);
}
