import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { addEnquiry, deleteEnquiry, listEnquiries, setEnquiryStatus } from "./enquiries";

let dir: string;

test.beforeEach(async () => {
  dir = await mkdtemp(path.join(os.tmpdir(), "gurukula-enq-"));
  process.env.DATA_DIR = dir;
});

const sample = () => ({
  parent: "Test Parent",
  student: "Test Student",
  grade: "V" as const,
  mode: "Day school" as const,
  phone: "+91 90000 12345",
  email: "parent@example.com",
  message: "Please share fee details.",
});

test("addEnquiry stores a new enquiry with a reference", async () => {
  const entry = await addEnquiry(sample());
  assert.equal(entry.status, "new");
  assert.match(entry.reference, /^[A-Z0-9]{6}$/);
  assert.equal((await listEnquiries()).length, 1);
});

test("listEnquiries returns newest first", async () => {
  const a = await addEnquiry(sample());
  const b = await addEnquiry({ ...sample(), parent: "Second Parent" });
  assert.deepEqual((await listEnquiries()).map((e) => e.id), [b.id, a.id]);
});

test("status can be toggled and entries deleted", async () => {
  const entry = await addEnquiry(sample());
  const read = await setEnquiryStatus(entry.id, "read");
  assert.equal(read?.status, "read");
  assert.equal(await deleteEnquiry(entry.id), true);
  assert.equal((await listEnquiries()).length, 0);
  assert.equal(await deleteEnquiry(entry.id), false);
});

test("invalid enquiries are rejected", async () => {
  await assert.rejects(() => addEnquiry({ ...sample(), email: "not-an-email" }));
  await assert.rejects(() => addEnquiry({ ...sample(), phone: "12" }));
  await assert.rejects(() => addEnquiry({ ...sample(), grade: "Eleven" as never }));
  assert.equal((await listEnquiries()).length, 0);
});
