import { connection } from "next/server";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;
import { listMedia } from "@/lib/content/media";
import { MediaManager } from "@/components/admin/media-manager";

export default async function AdminMediaPage() {
  await connection();
  const media = await listMedia();
  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">Media library</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Photos, videos and documents used across the website. Files you upload here become available to the
        gallery and to page sections.
      </p>
      <div className="mt-8">
        <MediaManager initial={media} />
      </div>
    </div>
  );
}
