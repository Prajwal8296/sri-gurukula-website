import test from "node:test";
import assert from "node:assert/strict";
import { validateUpload } from "./upload";

const MB = 1024 * 1024;

test("accepts a normal photo", () => {
  const r = validateUpload("photo.JPG", "image/jpeg", 2 * MB);
  assert.deepEqual(r, { ok: true, ext: "jpg" });
});

test("accepts a video and a pdf", () => {
  assert.equal(validateUpload("film.mp4", "video/mp4", 50 * MB).ok, true);
  assert.equal(validateUpload("prospectus.pdf", "application/pdf", MB).ok, true);
});

test("rejects html and svg", () => {
  assert.equal(validateUpload("evil.html", "text/html", 10).ok, false);
  assert.equal(validateUpload("evil.svg", "image/svg+xml", 10).ok, false);
});

test("rejects a disguised executable photo", () => {
  const r = validateUpload("evil.php.jpg", "image/jpeg", 10);
  assert.equal(r.ok, false);
});

test("rejects a mime that does not match the extension", () => {
  const r = validateUpload("photo.jpg", "text/html", 10);
  assert.equal(r.ok, false);
});

test("rejects files over the size limit and empty files", () => {
  assert.equal(validateUpload("big.jpg", "image/jpeg", 300 * MB).ok, false);
  assert.equal(validateUpload("empty.jpg", "image/jpeg", 0).ok, false);
});

test("path components in the name are ignored", () => {
  const r = validateUpload("../../passwd", "image/jpeg", 10);
  assert.equal(r.ok, false); // no extension -> rejected
  const ok = validateUpload("../../photo.jpg", "image/jpeg", 10);
  assert.equal(ok.ok, true);
});
