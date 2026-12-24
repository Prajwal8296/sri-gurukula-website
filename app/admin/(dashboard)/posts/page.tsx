import { connection } from "next/server";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;
import { listPosts } from "@/lib/content/posts";
import { PostsManager } from "@/components/admin/posts-manager";

export default async function AdminPostsPage() {
  await connection();
  const posts = await listPosts({ includeDrafts: true });
  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">News &amp; Events</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Posts appear on the public News page when published. Add photos, a video and a PDF to any post from the
        media library.
      </p>
      <div className="mt-8">
        <PostsManager initial={posts} />
      </div>
    </div>
  );
}
