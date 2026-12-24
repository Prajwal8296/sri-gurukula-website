import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { createPost, listPosts, postInputSchema } from "@/lib/content/posts";
import { isSameOrigin } from "@/lib/http";
import { hasRole } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ posts: await listPosts({ includeDrafts: true }) });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

  const parsed = postInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.issues.map((i) => `${i.path.join(".") || "post"}: ${i.message}`) },
      { status: 422 }
    );
  }

  const post = await createPost(parsed.data);
  revalidateTag("site-posts", { expire: 0 });
  revalidatePath("/news");
  revalidatePath("/");
  return NextResponse.json({ post }, { status: 201 });
}
