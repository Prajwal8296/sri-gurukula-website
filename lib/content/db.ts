import { promises as fs } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/**
 * Tiny document store on SQLite (Node built-in). One row per collection:
 * site, media, posts, enquiries, analytics. JSON files in DATA_DIR are kept
 * as readable mirrors/backups by the store layer.
 */
let db: DatabaseSync | null = null;
let dbPath: string | null = null;

const dataDir = () => process.env.DATA_DIR ?? path.join(process.cwd(), "data");
const dbFile = () => path.join(dataDir(), "app.db");

async function openDb(): Promise<DatabaseSync> {
  const file = dbFile();
  if (db && dbPath === file) return db;
  if (db) {
    try { db.close(); } catch { /* already closed */ }
    db = null;
  }
  await fs.mkdir(dataDir(), { recursive: true });
  db = new DatabaseSync(file);
  dbPath = file;
  db.prepare(
    "CREATE TABLE IF NOT EXISTS docs (name TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT (datetime('now')))"
  ).run();
  return db;
}

export async function readDoc(name: string): Promise<string | null> {
  const conn = await openDb();
  const row = conn.prepare("SELECT value FROM docs WHERE name = ?").get(name) as { value: string } | undefined;
  return row?.value ?? null;
}

export async function writeDoc(name: string, value: unknown): Promise<void> {
  const conn = await openDb();
  conn
    .prepare("INSERT INTO docs (name, value) VALUES (?, ?) ON CONFLICT(name) DO UPDATE SET value = excluded.value, updated_at = datetime('now')")
    .run(name, JSON.stringify(value));
}

/** Raw JSON for backups: DB first, then the mirrored file. */
export async function readDocRawOrFile(name: string, file: string): Promise<string | null> {
  const fromDb = await readDoc(name);
  if (fromDb) return fromDb;
  try {
    return await fs.readFile(file, "utf8");
  } catch {
    return null;
  }
}
