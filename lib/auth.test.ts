import test from "node:test";
import assert from "node:assert/strict";
import { checkCredentials, checkPassword, parseSession, signSession, verifySession } from "./auth";

test.beforeEach(() => {
  process.env.SESSION_SECRET = "test-secret";
  process.env.ADMIN_PASSWORD = "legacy-pass";
  delete process.env.ADMIN_USERS;
});

test("a fresh session verifies and carries its role", () => {
  const token = signSession({ user: "principal", role: "admin" });
  assert.equal(verifySession(token), true);
  assert.deepEqual(parseSession(token), { user: "principal", role: "admin" });
});

test("a tampered signature fails", () => {
  const token = signSession({ user: "office", role: "editor" });
  const tampered = token.slice(0, -1) + (token.endsWith("0") ? "1" : "0");
  assert.equal(verifySession(tampered), false);
});

test("changing the role in the payload fails", () => {
  const token = signSession({ user: "office", role: "viewer" });
  const forged = token.replace(".viewer.", ".admin.");
  assert.equal(verifySession(forged), false);
});

test("an expired session fails", () => {
  const token = signSession({ user: "admin", role: "admin" }, Date.now() - 13 * 3600 * 1000);
  assert.equal(verifySession(token), false);
});

test("garbage tokens fail", () => {
  for (const bad of ["", "x", "1.2.3", "abc.def", undefined]) {
    assert.equal(verifySession(bad as string | undefined), false);
  }
});

test("no secret configured means nothing verifies", () => {
  delete process.env.SESSION_SECRET;
  assert.equal(verifySession(signSession()), false);
});

test("legacy ADMIN_PASSWORD signs in as admin with an empty username", () => {
  assert.deepEqual(checkCredentials("", "legacy-pass"), { user: "admin", role: "admin" });
  assert.deepEqual(checkCredentials("admin", "legacy-pass"), { user: "admin", role: "admin" });
  assert.equal(checkCredentials("admin", "wrong"), null);
  assert.equal(checkPassword("legacy-pass"), true);
});

test("ADMIN_USERS accounts carry their own roles", () => {
  process.env.ADMIN_USERS = "principal:topsecret:admin,office:desk123:editor,teacher:view1:viewer";
  assert.deepEqual(checkCredentials("principal", "topsecret"), { user: "principal", role: "admin" });
  assert.deepEqual(checkCredentials("office", "desk123"), { user: "office", role: "editor" });
  assert.deepEqual(checkCredentials("teacher", "view1"), { user: "teacher", role: "viewer" });
  assert.equal(checkCredentials("office", "topsecret"), null);
  // legacy password still works alongside named accounts
  assert.deepEqual(checkCredentials("admin", "legacy-pass"), { user: "admin", role: "admin" });
});

test("an unknown role falls back to editor", () => {
  process.env.ADMIN_USERS = "temp:temppass:superuser";
  assert.deepEqual(checkCredentials("temp", "temppass"), { user: "temp", role: "editor" });
});
