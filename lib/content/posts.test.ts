import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { createPost, deletePost, getPostBySlug, listPosts, updatePost } from "./posts";

let dir: string;

test.beforeEach(async () => {
  dir = await mkdtemp(path.join(os.tmpdir(), "gurukula-posts-"));
  process.env.DATA_DIR = dir;
});

const draft = (title = "Annual Day Celebrations") => ({
  title,
  excerpt: "A look at this year's annual day.",
  category: "Events" as const,
  status: "draft" as const,
  publishedAt: "2026-12-10",
  body: ["Paragraph one."],
  coverId: "",
  galleryIds: [] as string[],
  videoId: "",
  pdfId: "",
});

test("createPost makes a unique slug and defaults", async () => {
  const a = await createPost(draft());
  const b = await createPost(draft());
  assert.equal(a.slug, "annual-day-celebrations");
  assert.equal(b.slug, "annual-day-celebrations-2");
  assert.equal(a.status, "draft");
});

test("listPosts hides drafts publicly, shows them for admin", async () => {
  await createPost(draft("Draft Post"));
  await createPost({ ...draft("Live Post"), status: "published" });
  assert.deepEqual((await listPosts()).map((p) => p.title), ["Live Post"]);
  assert.equal((await listPosts({ includeDrafts: true })).length, 2);
});

test("published posts sort newest first", async () => {
  await createPost({ ...draft("Older"), status: "published", publishedAt: "2026-01-01" });
  await createPost({ ...draft("Newer"), status: "published", publishedAt: "2026-12-01" });
  assert.deepEqual((await listPosts()).map((p) => p.title), ["Newer", "Older"]);
});

test("getPostBySlug only returns published posts publicly", async () => {
  const post = await createPost({ ...draft("Secret Draft"), status: "draft" });
  assert.equal(await getPostBySlug(post.slug), null);
  assert.ok(await getPostBySlug(post.slug, { includeDrafts: true }));
  await updatePost(post.id, { status: "published" });
  assert.ok(await getPostBySlug(post.slug));
});

test("update and delete work, invalid input is rejected", async () => {
  const post = await createPost(draft());
  const updated = await updatePost(post.id, { title: "Renamed Post" });
  assert.equal(updated?.title, "Renamed Post");
  await assert.rejects(() => createPost({ ...draft(), category: "Bogus" as never }));
  assert.equal(await deletePost(post.id), true);
  assert.equal(await deletePost(post.id), false);
  assert.equal((await listPosts({ includeDrafts: true })).length, 0);
});
