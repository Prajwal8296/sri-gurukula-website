import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/content/posts";

const BASE = "https://srigurukulainternationalresidentialschool.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "/",
    "/about",
    "/academics",
    "/residential",
    "/beyond",
    "/transport",
    "/results",
    "/alumni",
    "/gallery",
    "/news",
    "/downloads",
    "/admissions",
    "/contact",
  ];
  const posts = await listPosts().catch(() => []);
  return [
    ...staticRoutes.map((path) => ({
      url: `${BASE}${path === "/" ? "" : path}`,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.7,
    })),
    ...posts.map((p) => ({
      url: `${BASE}/news/${p.slug}`,
      lastModified: new Date(`${p.publishedAt}T00:00:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
