import { promises as fs } from "node:fs";
import { cacheTag } from "next/cache";
import path from "node:path";
import { contentSchema, type Content } from "./schema";
import { defaultContent } from "./defaults";
import { readDoc, writeDoc } from "./db";

export type ContentRead = {
  content: Content;
  ok: boolean;
  reason?: string;
};

export type SaveResult =
  | { ok: true; content: Content }
  | { ok: false; errors: string[] };

const dataDir = () => process.env.DATA_DIR ?? path.join(process.cwd(), "data");
const contentFile = () => path.join(dataDir(), "site.json");

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Arrays replace; plain objects merge; everything else replaces. */
export function deepMerge<T>(base: T, patch: unknown): T {
  if (patch === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(patch)) return patch as T;
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    out[key] = key in out ? deepMerge((out as Record<string, unknown>)[key], value) : value;
  }
  return out as T;
}

type RawRead =
  | { state: "missing" }
  | { state: "corrupt"; error: string }
  | { state: "ok"; data: unknown };

async function readRaw(): Promise<RawRead> {
  const fromDb = await readDoc("site").catch(() => null);
  if (fromDb !== null) {
    try {
      return { state: "ok", data: JSON.parse(fromDb) };
    } catch (error) {
      return { state: "corrupt", error: (error as Error)?.message ?? String(error) };
    }
  }
  try {
    const data = JSON.parse(await fs.readFile(contentFile(), "utf8"));
    await writeDoc("site", data).catch(() => {});
    return { state: "ok", data };
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return { state: "missing" };
    return { state: "corrupt", error: (error as Error)?.message ?? String(error) };
  }
}

/** Current site content: saved data merged over code defaults. Never throws. */
export async function getContent(): Promise<ContentRead> {
  const raw = await readRaw();
  if (raw.state === "missing") return { content: defaultContent, ok: true, reason: "no data file; using defaults" };
  if (raw.state === "corrupt") return { content: defaultContent, ok: false, reason: `site.json could not be read: ${raw.error}` };

  const parsed = contentSchema.safeParse(deepMerge(defaultContent, raw.data));
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { content: defaultContent, ok: false, reason: `site.json failed validation at ${first?.path.join(".") || "content"}: ${first?.message}` };
  }
  return { content: parsed.data, ok: true };
}

/** Validate a partial patch on top of the current content, then save atomically. */
export async function saveContent(patch: unknown): Promise<SaveResult> {
  const current = await getContent();
  const parsed = contentSchema.safeParse(deepMerge(current.content, patch));
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => `${i.path.join(".") || "content"}: ${i.message}`),
    };
  }
  await writeDoc("site", parsed.data).catch(() => {});
  await writeJsonAtomic(contentFile(), parsed.data);
  return { ok: true, content: parsed.data };
}

/** Write JSON atomically, keeping a .bak of the previous version. Windows-safe. */
export async function writeJsonAtomic(file: string, value: unknown): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2));

  await fs.copyFile(file, `${file}.bak`).catch(() => {});
  try {
    await fs.rename(tmp, file);
  } catch {
    // Windows cannot rename over an existing file.
    await fs.rm(file, { force: true });
    await fs.rename(tmp, file);
  }
}

/** Cached read for public pages. Invalidated by revalidateTag("site-content"). */
export async function getCachedContent(): Promise<ContentRead> {
  "use cache";
  cacheTag("site-content");
  return getContent();
}
