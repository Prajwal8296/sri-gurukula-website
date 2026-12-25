import { promises as fs } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { writeJsonAtomic } from "./store";
import { readDoc, writeDoc } from "./db";

const eventSchema = z.object({ path: z.string(), at: z.string() });
export type AnalyticsEvent = z.infer<typeof eventSchema>;

const analyticsFile = () =>
  path.join(process.env.DATA_DIR ?? path.join(process.cwd(), "data"), "analytics.json");

const MAX_EVENTS = 5000;

async function readAll(): Promise<AnalyticsEvent[]> {
  const fromDb = await readDoc("analytics").catch(() => null);
  if (fromDb !== null) {
    const parsed = z.array(eventSchema).safeParse(JSON.parse(fromDb));
    return parsed.success ? parsed.data : [];
  }
  try {
    const parsed = z.array(eventSchema).safeParse(JSON.parse(await fs.readFile(analyticsFile(), "utf8")));
    if (parsed.success) await writeDoc("analytics", parsed.data).catch(() => {});
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export async function recordPageview(pagePath: string): Promise<void> {
  if (!pagePath.startsWith("/") || pagePath.length > 200) return;
  const all = await readAll();
  all.push({ path: pagePath, at: new Date().toISOString() });
  const trimmed = all.slice(-MAX_EVENTS);
  await writeDoc("analytics", trimmed).catch(() => {});
  await writeJsonAtomic(analyticsFile(), trimmed);
}

export async function getAnalyticsSummary() {
  const events = await readAll();
  const today = new Date().toISOString().slice(0, 10);
  const byPath = new Map<string, number>();
  for (const e of events) byPath.set(e.path, (byPath.get(e.path) ?? 0) + 1);
  return {
    total: events.length,
    today: events.filter((e) => e.at.startsWith(today)).length,
    topPages: [...byPath.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10),
  };
}
