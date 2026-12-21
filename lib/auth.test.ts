import test from "node:test";
import assert from "node:assert/strict";
import { checkPassword, signSession, verifySession } from "./auth";

test.beforeEach(() => {
  process.env.SESSION_SECRET = "test-secret";
  process.env.ADMIN_PASSWORD = "correct horse";
});

test("a fresh session verifies", () => {
  assert.equal(verifySession(signSession()), true);
});

test("a tampered signature fails", () => {
  const token = signSession();
  const [payload, sig] = token.split(".");
  const flipped = sig.slice(0, -1) + (sig.endsWith("0") ? "1" : "0");
  assert.equal(verifySession(`${payload}.${flipped}`), false);
});

test("an expired session fails", () => {
  const dayAgo = Date.now() - 13 * 3600 * 1000;
  const token = signSession(dayAgo); // 12h expiry already passed
  assert.equal(verifySession(token), false);
});

test("garbage tokens fail", () => {
  for (const bad of ["", "x", "1.2.3", "abc.def", undefined]) {
    assert.equal(verifySession(bad as string | undefined), false);
  }
});

test("password check accepts only the configured password", () => {
  assert.equal(checkPassword("correct horse"), true);
  assert.equal(checkPassword("wrong"), false);
  assert.equal(checkPassword(""), false);
});

test("no secret configured means nothing verifies", () => {
  delete process.env.SESSION_SECRET;
  assert.equal(verifySession(signSession()), false);
});
