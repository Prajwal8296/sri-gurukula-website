import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { deletePost, postPatchSchema, updatePost } from "@/lib/content/posts";
import { isSameOrigin } from "@/lib/http";
import { hasRole } from "@/lib/auth";

function invalidate() {
  revalidateTag("site-posts", { expire: 0 });
  revalidatePath("/news");
  revalidatePath("/", "layout");
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

  const { id } = await params;
  const parsed = postPatchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.issues.map((i) => `${i.path.join(".") || "post"}: ${i.message}`) },
      { status: 422 }
    );
  }

  const post = await updatePost(id, parsed.data);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  invalidate();
  return NextResponse.json({ post });
}

const idSchema = z.string().uuid();

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

  const { id } = await params;
  if (!idSchema.safeParse(id).success) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const removed = await deletePost(id);
  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  invalidate();
  return NextResponse.json({ ok: true });
}
