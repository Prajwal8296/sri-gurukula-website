import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { addMedia, deleteMedia, listMedia, updateMedia } from "./media";

let dataDir: string;
let uploadDir: string;

test.beforeEach(async () => {
  dataDir = await mkdtemp(path.join(os.tmpdir(), "gurukula-media-data-"));
  uploadDir = await mkdtemp(path.join(os.tmpdir(), "gurukula-media-files-"));
  process.env.DATA_DIR = dataDir;
  process.env.UPLOAD_DIR = uploadDir;
});

const sample = (name = "photo.jpg") => ({
  originalName: name,
  mime: "image/jpeg",
  size: 3,
  data: Buffer.from("abc"),
});

test("addMedia stores the file and an index entry", async () => {
  const entry = await addMedia(sample());
  assert.match(entry.id, /^[0-9a-f-]{36}$/);
  assert.ok(entry.file.includes("photo"));
  assert.deepEqual(await readdir(uploadDir), [entry.file]);
  assert.equal((await listMedia()).length, 1);
});

test("two uploads with the same original name get distinct files", async () => {
  const a = await addMedia(sample("same.png"));
  const b = await addMedia(sample("same.png"));
  assert.notEqual(a.file, b.file);
  assert.equal((await readdir(uploadDir)).length, 2);
});

test("updateMedia edits caption, alt and category", async () => {
  const entry = await addMedia(sample());
  const updated = await updateMedia(entry.id, { caption: "Sports day", alt: "Relay race", category: "Sports" });
  assert.equal(updated?.caption, "Sports day");
  const [stored] = await listMedia();
  assert.equal(stored.category, "Sports");
});

test("deleteMedia removes both the file and the entry", async () => {
  const entry = await addMedia(sample());
  const result = await deleteMedia(entry.id);
  assert.equal(result.removedFile, true);
  assert.deepEqual(await readdir(uploadDir), []);
  assert.equal((await listMedia()).length, 0);
});

test("deleteMedia on a missing id is a no-op, not an error", async () => {
  const result = await deleteMedia("does-not-exist");
  assert.equal(result.removedFile, false);
});
