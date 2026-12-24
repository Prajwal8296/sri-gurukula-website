import { z } from "zod";

export const POST_CATEGORIES = ["Events", "News", "Notices", "Achievements"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

export const postSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string(),
  category: z.enum(POST_CATEGORIES),
  status: z.enum(["draft", "published"]),
  publishedAt: z.string().min(1),
  body: z.array(z.string()),
  coverId: z.string(),
  galleryIds: z.array(z.string()),
  videoId: z.string(),
  pdfId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Post = z.infer<typeof postSchema>;

export const postInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  excerpt: z.string().max(500).default(""),
  category: z.enum(POST_CATEGORIES),
  status: z.enum(["draft", "published"]).default("draft"),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2026-12-10").default(""),
  body: z.array(z.string()).default([]),
  coverId: z.string().default(""),
  galleryIds: z.array(z.string()).default([]),
  videoId: z.string().default(""),
  pdfId: z.string().default(""),
});

export type PostInput = z.infer<typeof postInputSchema>;

/** Patch schema without defaults: only provided fields change. */
export const postPatchSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200).optional(),
  excerpt: z.string().max(500).optional(),
  category: z.enum(POST_CATEGORIES).optional(),
  status: z.enum(["draft", "published"]).optional(),
  publishedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2026-12-10")
    .optional(),
  body: z.array(z.string()).optional(),
  coverId: z.string().optional(),
  galleryIds: z.array(z.string()).optional(),
  videoId: z.string().optional(),
  pdfId: z.string().optional(),
});
