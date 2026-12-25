import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { writeJsonAtomic } from "./store";
import { readDoc, writeDoc } from "./db";
import {
  postInputSchema,
  postPatchSchema,
  postSchema,
  type Post,
  type PostInput,
} from "./post-schema";

export { POST_CATEGORIES, postInputSchema, postPatchSchema, postSchema } from "./post-schema";
export type { Post, PostCategory, PostInput } from "./post-schema";

const postsFile = () => path.join(process.env.DATA_DIR ?? path.join(process.cwd(), "data"), "posts.json");

async function persist(all: Post[]): Promise<void> {
  await writeDoc("posts", all).catch(() => {});
  await writeJsonAtomic(postsFile(), all);
}

async function readAll(): Promise<Post[]> {
  const fromDb = await readDoc("posts").catch(() => null);
  if (fromDb !== null) {
    const parsed = z.array(postSchema).safeParse(JSON.parse(fromDb));
    return parsed.success ? parsed.data : [];
  }
  try {
    const parsed = z.array(postSchema).safeParse(JSON.parse(await fs.readFile(postsFile(), "utf8")));
    if (parsed.success) await writeDoc("posts", parsed.data).catch(() => {});
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

const byNewest = (a: Post, b: Post) =>
  b.publishedAt.localeCompare(a.publishedAt) || b.createdAt.localeCompare(a.createdAt);

export async function listPosts(opts: { includeDrafts?: boolean } = {}): Promise<Post[]> {
  const today = new Date().toISOString().slice(0, 10);
  const all = await readAll();
  return all
    .filter((p) => opts.includeDrafts || (p.status === "published" && p.publishedAt <= today))
    .sort(byNewest);
}

export async function getPostBySlug(
  slug: string,
  opts: { includeDrafts?: boolean } = {}
): Promise<Post | null> {
  const all = await readAll();
  const post = all.find((p) => p.slug === slug);
  if (!post) return null;
  if (!opts.includeDrafts && (post.status !== "published" || post.publishedAt > new Date().toISOString().slice(0, 10))) return null;
  return post;
}

export function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "post"
  );
}

async function uniqueSlug(title: string, excludeId?: string): Promise<string> {
  const base = slugify(title);
  const all = await readAll();
  const taken = new Set(all.filter((p) => p.id !== excludeId).map((p) => p.slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

export async function createPost(input: PostInput): Promise<Post> {
  const parsed = postInputSchema.parse(input);
  const now = new Date().toISOString();
  const post: Post = {
    id: randomUUID(),
    slug: await uniqueSlug(parsed.title),
    ...parsed,
    publishedAt: parsed.publishedAt || now.slice(0, 10),
    createdAt: now,
    updatedAt: now,
  };
  const all = await readAll();
  all.push(post);
  await persist(all);
  return post;
}

export async function updatePost(id: string, patch: Partial<PostInput>): Promise<Post | null> {
  const all = await readAll();
  const post = all.find((p) => p.id === id);
  if (!post) return null;
  const validated = postPatchSchema.parse(patch);
  Object.assign(post, validated, { updatedAt: new Date().toISOString() });
  await persist(all);
  return post;
}

export async function deletePost(id: string): Promise<boolean> {
  const all = await readAll();
  const next = all.filter((p) => p.id !== id);
  if (next.length === all.length) return false;
  await persist(next);
  return true;
}

