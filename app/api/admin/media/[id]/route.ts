import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { deleteMedia, updateMedia } from "@/lib/content/media";
import { isSameOrigin } from "@/lib/http";
import { hasRole } from "@/lib/auth";

const patchSchema = z
  .object({
    caption: z.string().max(300).optional(),
    alt: z.string().max(300).optional(),
    category: z.string().min(1).max(60).optional(),
  })
  .strict();

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

  const { id } = await params;
  const patch = patchSchema.safeParse(await request.json().catch(() => null));
  if (!patch.success) return NextResponse.json({ error: "Invalid patch" }, { status: 400 });

  const entry = await updateMedia(id, patch.data);
  if (entry) {
    revalidateTag("site-media", { expire: 0 });
    revalidatePath("/gallery");
  }
  if (!entry) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ media: entry });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

  const { id } = await params;
  const result = await deleteMedia(id);
  revalidateTag("site-media", { expire: 0 });
  revalidatePath("/gallery");
  return NextResponse.json(result);
}
