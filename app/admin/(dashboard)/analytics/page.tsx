import { connection } from "next/server";
import { getAnalyticsSummary } from "@/lib/content/analytics";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;

export default async function AdminAnalyticsPage() {
  await connection();
  const summary = await getAnalyticsSummary();
  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">Analytics</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Cookieless page views counted on this server. No visitor tracking, no third parties.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-sm border border-brand/10 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-ink/50">Page views (today)</p>
          <p className="mt-2 font-display text-3xl text-brand tabular-nums">{summary.today}</p>
        </div>
        <div className="rounded-sm border border-brand/10 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-ink/50">Page views (all recorded)</p>
          <p className="mt-2 font-display text-3xl text-brand tabular-nums">{summary.total}</p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-xl text-brand-strong">Most visited pages</h2>
        {summary.topPages.length ? (
          <ol className="mt-4 divide-y divide-brand/10 rounded-sm border border-brand/10 bg-white">
            {summary.topPages.map(([path, count]) => (
              <li key={path} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <span className="truncate text-ink/80">{path}</span>
                <span className="shrink-0 tabular-nums text-ink/50">{count}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 rounded-sm border border-dashed border-brand/20 bg-mist p-6 text-sm text-ink/55">
            No visits recorded yet. Page views start counting as soon as the site is visited.
          </p>
        )}
      </section>
    </div>
  );
}
