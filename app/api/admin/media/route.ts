import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { addMedia, listMedia } from "@/lib/content/media";
import { validateUpload } from "@/lib/content/upload";
import { isSameOrigin } from "@/lib/http";

export async function GET() {
  return NextResponse.json({ media: await listMedia() });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });

  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Expected multipart form data" }, { status: 400 });

  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  const category = typeof form.get("category") === "string" ? String(form.get("category")) : undefined;
  if (!files.length) return NextResponse.json({ error: "No files" }, { status: 400 });

  const uploaded = [];
  const rejected = [];
  for (const file of files) {
    const check = validateUpload(file.name, file.type, file.size);
    if (!check.ok) {
      rejected.push({ name: file.name, error: check.error });
      continue;
    }
    const data = Buffer.from(await file.arrayBuffer());
    uploaded.push(
      await addMedia({ originalName: file.name, mime: file.type || "application/octet-stream", size: file.size, data, category })
    );
  }

  if (uploaded.length) {
    revalidateTag("site-media", { expire: 0 });
    revalidatePath("/gallery");
  }
  return NextResponse.json({ uploaded, rejected }, { status: uploaded.length ? 201 : 400 });
}
