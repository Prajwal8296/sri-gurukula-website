import { cacheLife, cacheTag } from "next/cache";
import { getPostBySlug, listPosts, type Post } from "./posts";

/** Cached public readers (invalidated by revalidateTag("site-posts")). */
export async function listCachedPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("site-posts");
  return listPosts();
}

export async function getCachedPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("site-posts");
  return getPostBySlug(slug);
}
