import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes, randomUUID } from "node:crypto";
import { z } from "zod";
import { writeJsonAtomic } from "./store";
import { readDoc, writeDoc } from "./db";
import { phoneSchema } from "./schema";

export const GRADES = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"] as const;
export const ENQUIRY_MODES = ["Day school", "Residential (hostel)", "Not sure yet"] as const;

export const enquiryInputSchema = z.object({
  parent: z.string().trim().min(1, "Parent name is required").max(120),
  student: z.string().trim().min(1, "Student name is required").max(120),
  grade: z.enum(GRADES),
  mode: z.enum(ENQUIRY_MODES).default("Day school"),
  phone: phoneSchema,
  email: z.union([z.string().email(), z.literal("")]).default(""),
  message: z.string().max(2000).default(""),
});

export type EnquiryInput = z.infer<typeof enquiryInputSchema>;

export const enquirySchema = enquiryInputSchema.extend({
  id: z.string().uuid(),
  reference: z.string().length(6),
  status: z.enum(["new", "read"]),
  receivedAt: z.string(),
});

export type Enquiry = z.infer<typeof enquirySchema>;

const enquiriesFile = () =>
  path.join(process.env.DATA_DIR ?? path.join(process.cwd(), "data"), "enquiries.json");

async function persist(all: Enquiry[]): Promise<void> {
  await writeDoc("enquiries", all).catch(() => {});
  await writeJsonAtomic(enquiriesFile(), all);
}

async function readAll(): Promise<Enquiry[]> {
  const fromDb = await readDoc("enquiries").catch(() => null);
  if (fromDb !== null) {
    const parsed = z.array(enquirySchema).safeParse(JSON.parse(fromDb));
    return parsed.success ? parsed.data : [];
  }
  try {
    const parsed = z.array(enquirySchema).safeParse(JSON.parse(await fs.readFile(enquiriesFile(), "utf8")));
    if (parsed.success) await writeDoc("enquiries", parsed.data).catch(() => {});
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

function makeReference(): string {
  return randomBytes(3).toString("hex").toUpperCase();
}

export async function addEnquiry(input: EnquiryInput): Promise<Enquiry> {
  const parsed = enquiryInputSchema.parse(input);
  const all = await readAll();
  let reference = makeReference();
  while (all.some((e) => e.reference === reference)) reference = makeReference();
  const entry: Enquiry = {
    ...parsed,
    id: randomUUID(),
    reference,
    status: "new",
    receivedAt: new Date().toISOString(),
  };
  all.push(entry);
  await persist(all);
  return entry;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const all = await readAll();
  return all
    .map((entry, index) => ({ entry, index }))
    .sort((a, b) => b.entry.receivedAt.localeCompare(a.entry.receivedAt) || b.index - a.index)
    .map(({ entry }) => entry);
}

export async function setEnquiryStatus(id: string, status: "new" | "read"): Promise<Enquiry | null> {
  const all = await readAll();
  const entry = all.find((e) => e.id === id);
  if (!entry) return null;
  entry.status = status;
  await persist(all);
  return entry;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const all = await readAll();
  const next = all.filter((e) => e.id !== id);
  if (next.length === all.length) return false;
  await persist(next);
  return true;
}
