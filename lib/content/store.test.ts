import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { getContent, saveContent } from "./store";
import { defaultContent } from "./defaults";

let dir: string;

test.beforeEach(async () => {
  dir = await mkdtemp(path.join(os.tmpdir(), "gurukula-store-"));
  process.env.DATA_DIR = dir;
});

test("getContent returns defaults when nothing is saved", async () => {
  const result = await getContent();
  assert.equal(result.ok, true);
  assert.equal(result.content.school.name, defaultContent.school.name);
});

test("saveContent rejects invalid data and leaves the file untouched", async () => {
  const before = await saveContent({ school: { email: "gurukula@example.com" } });
  assert.equal(before.ok, true);
  const file = path.join(dir, "site.json");
  const saved = await readFile(file, "utf8");

  const result = await saveContent({ school: { email: "not-an-email" } });
  assert.equal(result.ok, false);
  if (!result.ok) assert.match(result.errors.join(" "), /email/);
  assert.equal(await readFile(file, "utf8"), saved);
});

test("saveContent persists a valid patch and getContent reads it back", async () => {
  const phone = "+91 90000 00001";
  const saved = await saveContent({ school: { phones: [phone] } });
  assert.equal(saved.ok, true);
  const result = await getContent();
  assert.equal(result.ok, true);
  assert.deepEqual(result.content.school.phones, [phone]);
});

test("getContent falls back to defaults on corrupt JSON", async () => {
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "site.json"), "{broken");
  const result = await getContent();
  assert.equal(result.ok, false);
  assert.equal(result.content.school.name, defaultContent.school.name);
});

test("saving keeps a .bak of the previous version", async () => {
  await saveContent({ school: { city: "Davangere" } });
  await saveContent({ school: { city: "Davanagere" } });
  const bak = JSON.parse(await readFile(path.join(dir, "site.json.bak"), "utf8"));
  assert.equal(bak.school.city, "Davangere");
});
