import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getContent, saveContent } from "@/lib/content/store";
import { isSameOrigin } from "@/lib/http";
import { hasRole } from "@/lib/auth";

export async function GET() {
  const read = await getContent();
  return NextResponse.json({ content: read.content, ok: read.ok, reason: read.reason });
}

export async function PUT(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

  const patch = await request.json().catch(() => null);
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    return NextResponse.json({ error: "Expected a JSON object" }, { status: 400 });
  }

  const result = await saveContent(patch);
  if (!result.ok) return NextResponse.json({ errors: result.errors }, { status: 422 });

  revalidateTag("site-content", { expire: 0 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, content: result.content });
}
