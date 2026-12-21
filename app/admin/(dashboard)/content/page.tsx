import { connection } from "next/server";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;
import { getContent } from "@/lib/content/store";
import { ContentEditor } from "@/components/admin/content-editor";

export default async function AdminContentPage() {
  await connection();
  const read = await getContent();
  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">Site details</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Every section saves on its own. Saved changes appear on the public website immediately.
      </p>
      {!read.ok ? (
        <div role="alert" className="mt-6 rounded-sm border border-accent-strong/30 bg-accent-strong/5 p-4 text-sm text-accent-strong">
          {read.reason} The editor below shows built-in defaults; saving will overwrite the broken file (a .bak copy is kept).
        </div>
      ) : null}
      <div className="mt-8">
        <ContentEditor initial={read.content} />
      </div>
    </div>
  );
}
