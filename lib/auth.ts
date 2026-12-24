import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export type Role = "admin" | "editor" | "viewer";
const ROLE_RANK: Record<Role, number> = { viewer: 1, editor: 2, admin: 3 };

const SESSION_HOURS = 12;
export const SESSION_COOKIE = "gurukula_admin";

type Account = { user: string; pass: string; role: Role };

const secret = () => process.env.SESSION_SECRET ?? "";

function parseAccounts(): Account[] {
  const accounts: Account[] = [];
  const raw = process.env.ADMIN_USERS ?? "";
  for (const part of raw.split(",").map((s) => s.trim()).filter(Boolean)) {
    const [user, pass, role] = part.split(":");
    if (!user || !pass) continue;
    accounts.push({
      user: user.trim(),
      pass: pass.trim(),
      role: role === "admin" || role === "viewer" ? role : "editor",
    });
  }
  const legacy = process.env.ADMIN_PASSWORD ?? "";
  if (legacy && !accounts.some((a) => a.user === "admin")) {
    accounts.unshift({ user: "admin", pass: legacy, role: "admin" });
  }
  return accounts;
}

/** Usernames and roles only — safe to show in the admin UI. */
export function listAccountsSafe(): { user: string; role: Role }[] {
  return parseAccounts().map(({ user, role }) => ({ user, role }));
}

function equalSecret(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkCredentials(username: string, password: string): { user: string; role: Role } | null {
  if (!password) return null;
  const user = username.trim() || "admin";
  for (const account of parseAccounts()) {
    if (equalSecret(user, account.user) && equalSecret(password, account.pass)) {
      return { user: account.user, role: account.role };
    }
  }
  return null;
}

/** Backwards-compatible helper: single-password check (legacy ADMIN_PASSWORD only). */
export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || !input) return false;
  return equalSecret(input, expected);
}

export function signSession(identity: { user: string; role: Role } = { user: "admin", role: "admin" }, now = Date.now()): string {
  const payload = `${now + SESSION_HOURS * 3600 * 1000}.${identity.role}.${identity.user}`;
  const sig = createHmac("sha256", secret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function parseSession(token: string | undefined, now = Date.now()): { user: string; role: Role } | null {
  if (!token || !secret()) return null;
  const parts = token.split(".");
  if (parts.length < 4) return null;
  const sig = parts[parts.length - 1];
  const payload = parts.slice(0, -1).join(".");
  const [expRaw, role] = payload.split(".");
  const user = parts.slice(2, -1).join(".");
  if (!expRaw || !user || (role !== "admin" && role !== "editor" && role !== "viewer")) return null;
  const expected = createHmac("sha256", secret()).update(payload).digest("hex");
  const a = Buffer.from(sig, "hex");
  const b = Buffer.from(expected, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  if (Number(expRaw) <= now) return null;
  return { user, role };
}

export function verifySession(token: string | undefined, now = Date.now()): boolean {
  return parseSession(token, now) !== null;
}

function sessionFromRequest(request: Request): { user: string; role: Role } | null {
  const cookie = request.headers.get("cookie") ?? "";
  for (const part of cookie.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === SESSION_COOKIE) return parseSession(decodeURIComponent(rest.join("=")));
  }
  return null;
}

/** True when the caller is signed in with at least the required role. */
export function hasRole(request: Request, minimum: Role): boolean {
  const session = sessionFromRequest(request);
  return session !== null && ROLE_RANK[session.role] >= ROLE_RANK[minimum];
}
