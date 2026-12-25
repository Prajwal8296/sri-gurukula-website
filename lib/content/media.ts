import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { cacheTag } from "next/cache";
import { writeJsonAtomic } from "./store";
import { readDoc, writeDoc } from "./db";

export const mediaEntrySchema = z.object({
  id: z.string().uuid(),
  file: z.string().min(1),
  originalName: z.string().min(1),
  mime: z.string().min(1),
  size: z.number().int().nonnegative(),
  caption: z.string(),
  alt: z.string(),
  category: z.string().min(1),
  uploadedAt: z.string(),
});

export type MediaEntry = z.infer<typeof mediaEntrySchema>;

const indexSchema = z.array(mediaEntrySchema);

export const uploadDir = () => process.env.UPLOAD_DIR ?? path.join(process.cwd(), "public/uploads");
const indexFile = () =>
  path.join(process.env.DATA_DIR ?? path.join(process.cwd(), "data"), "media.json");

async function persist(index: MediaEntry[]): Promise<void> {
  await writeDoc("media", index).catch(() => {});
  await writeJsonAtomic(indexFile(), index);
}

async function readIndex(): Promise<MediaEntry[]> {
  const fromDb = await readDoc("media").catch(() => null);
  if (fromDb !== null) {
    const parsed = indexSchema.safeParse(JSON.parse(fromDb));
    return parsed.success ? parsed.data : [];
  }
  try {
    const parsed = indexSchema.safeParse(JSON.parse(await fs.readFile(indexFile(), "utf8")));
    if (parsed.success) await writeDoc("media", parsed.data).catch(() => {});
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export async function listMedia(): Promise<MediaEntry[]> {
  return (await readIndex()).sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
}

export async function addMedia(input: {
  originalName: string;
  mime: string;
  size: number;
  data: Buffer;
  caption?: string;
  alt?: string;
  category?: string;
}): Promise<MediaEntry> {
  const id = randomUUID();
  const ext = path.extname(input.originalName).toLowerCase();
  const slug =
    path
      .basename(input.originalName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "file";
  const file = `${id.slice(0, 8)}-${slug}${ext}`;

  await fs.mkdir(uploadDir(), { recursive: true });
  await fs.writeFile(path.join(uploadDir(), file), input.data);

  const entry: MediaEntry = {
    id,
    file,
    originalName: input.originalName,
    mime: input.mime,
    size: input.size,
    caption: input.caption ?? "",
    alt: input.alt ?? "",
    category: input.category ?? "Campus",
    uploadedAt: new Date().toISOString(),
  };
  const index = await readIndex();
  index.push(entry);
  await persist(index);
  return entry;
}

export async function updateMedia(
  id: string,
  patch: Partial<Pick<MediaEntry, "caption" | "alt" | "category">>
): Promise<MediaEntry | null> {
  const index = await readIndex();
  const entry = index.find((e) => e.id === id);
  if (!entry) return null;
  Object.assign(entry, patch);
  await persist(index);
  return entry;
}

export async function deleteMedia(id: string): Promise<{ removedFile: boolean }> {
  const index = await readIndex();
  const entry = index.find((e) => e.id === id);
  if (!entry) return { removedFile: false };
  const removedFile = await fs
    .rm(path.join(uploadDir(), path.basename(entry.file)), { force: true })
    .then(() => true)
    .catch(() => false);
  await persist(index.filter((e) => e.id !== id));
  return { removedFile };
}

/** Cached read for public pages. Invalidated by revalidateTag("site-media"). */
export async function listCachedMedia(): Promise<MediaEntry[]> {
  "use cache";
  cacheTag("site-media");
  return listMedia();
}
