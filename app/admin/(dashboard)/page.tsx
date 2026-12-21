import Link from "next/link";
import { connection } from "next/server";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;
import { getContent } from "@/lib/content/store";
import { listMedia } from "@/lib/content/media";

export default async function AdminOverviewPage() {
  await connection();

  const [read, media] = await Promise.all([getContent(), listMedia()]);
  const bytes = media.reduce((n, m) => n + m.size, 0);
  const totalMB = (bytes / 1048576).toFixed(1);
  const recent = media.slice(0, 5);

  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">Overview</h1>
      <p className="mt-2 text-sm text-ink/60">Everything you change here updates the live website.</p>

      {!read.ok ? (
        <div role="alert" className="mt-6 rounded-sm border border-accent-strong/30 bg-accent-strong/5 p-4 text-sm text-accent-strong">
          Saved site details could not be read ({read.reason}). The website is showing built-in defaults. Fix or
          replace <code className="font-mono">data/site.json</code> to recover your edits.
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-brand/10 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-ink/50">Media items</p>
          <p className="mt-2 font-display text-3xl text-brand tabular-nums">{media.length}</p>
        </div>
        <div className="rounded-sm border border-brand/10 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-ink/50">Storage used</p>
          <p className="mt-2 font-display text-3xl text-brand tabular-nums">{totalMB} MB</p>
        </div>
        <div className="rounded-sm border border-brand/10 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-ink/50">Saved details</p>
          <p className="mt-2 font-display text-3xl text-brand">{read.ok ? "Healthy" : "Needs attention"}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-brand-strong">Recent uploads</h2>
            <Link href="/admin/media" className="text-sm text-brand hover:text-accent-strong transition-colors">
              Manage media →
            </Link>
          </div>
          {recent.length ? (
            <ul className="mt-4 divide-y divide-brand/10 rounded-sm border border-brand/10 bg-white">
              {recent.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <span className="truncate text-ink/80">{m.originalName}</span>
                  <span className="shrink-0 text-xs text-ink/40">{(m.size / 1048576).toFixed(1)} MB</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-sm border border-dashed border-brand/20 p-6 text-sm text-ink/50">
              No media yet. Upload photos or videos from the Media page.
            </p>
          )}
        </section>

        <section>
          <h2 className="font-display text-xl text-brand-strong">Quick actions</h2>
          <ul className="mt-4 grid gap-3">
            <li><Link href="/admin/media" className="block rounded-sm border border-brand/10 bg-white px-4 py-3 text-sm text-brand hover:bg-mist transition-colors">Upload photos, videos or PDFs</Link></li>
            <li><Link href="/admin/content" className="block rounded-sm border border-brand/10 bg-white px-4 py-3 text-sm text-brand hover:bg-mist transition-colors">Edit school details, values and programmes</Link></li>
            <li><Link href="/admin/settings" className="block rounded-sm border border-brand/10 bg-white px-4 py-3 text-sm text-brand hover:bg-mist transition-colors">Back up content</Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
