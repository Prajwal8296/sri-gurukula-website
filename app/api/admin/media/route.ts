import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { addMedia, listMedia } from "@/lib/content/media";
import { validateUpload } from "@/lib/content/upload";
import sharp from "sharp";
import { isSameOrigin } from "@/lib/http";
import { hasRole } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ media: await listMedia() });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Cross-origin request refused" }, { status: 403 });
  if (!hasRole(request, "editor")) return NextResponse.json({ error: "This action needs a higher admin role." }, { status: 403 });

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
    let data = Buffer.from(await file.arrayBuffer());
    let storedName = file.name;
    let storedMime = file.type || "application/octet-stream";

    // Auto-optimise still images to WebP (GIFs keep their animation).
    if (storedMime.startsWith("image/") && storedMime !== "image/gif") {
      try {
        data = await sharp(data)
          .rotate()
          .resize({ width: 2400, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer();
        storedName = storedName.replace(/\.[^.]+$/, ".webp");
        storedMime = "image/webp";
      } catch {
        // keep the original file if conversion fails
      }
    }

    uploaded.push(
      await addMedia({ originalName: storedName, mime: storedMime, size: data.length, data, category })
    );
  }

  if (uploaded.length) {
    revalidateTag("site-media", { expire: 0 });
    revalidatePath("/gallery");
  }
  return NextResponse.json({ uploaded, rejected }, { status: uploaded.length ? 201 : 400 });
}
