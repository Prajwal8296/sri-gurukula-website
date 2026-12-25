import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const SESSION_HOURS = 12;
export const SESSION_COOKIE = "gurukula_admin";

const secret = () => process.env.SESSION_SECRET ?? "";

/** Signed session token: "<expiry epoch ms>.<hmac>". */
export function signSession(now = Date.now()): string {
  const exp = String(now + SESSION_HOURS * 3600 * 1000);
  const sig = createHmac("sha256", secret()).update(exp).digest("hex");
  return `${exp}.${sig}`;
}

export function verifySession(token: string | undefined, now = Date.now()): boolean {
  if (!token || !secret()) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = createHmac("sha256", secret()).update(payload).digest("hex");
  const a = Buffer.from(sig, "hex");
  const b = Buffer.from(expected, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return Number(payload) > now;
}

/** Constant-time password comparison against ADMIN_PASSWORD. */
export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || !input) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}
