import { connection } from "next/server";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;
import { getContent } from "@/lib/content/store";
import { listMedia } from "@/lib/content/media";
import { listAccountsSafe } from "@/lib/auth";

export default async function AdminSettingsPage() {
  await connection();
  const [read, media] = await Promise.all([getContent(), listMedia()]);
  const accounts = listAccountsSafe();
  const bytes = media.reduce((n, m) => n + m.size, 0);

  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">Settings</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Read-only information about this installation. Changing the password is done in the server environment.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-brand/10 bg-white p-5">
          <h2 className="font-display text-xl text-brand-strong">Backup</h2>
          <p className="mt-2 text-sm text-ink/60">
            Download the saved content and media index. Uploaded files live in <code className="font-mono text-xs">public/uploads/</code>;
            copy that folder together with these files to keep a full backup.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="/api/admin/backup?file=site" className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm text-white transition-colors hover:bg-brand-strong">
              Download site.json
            </a>
            <a href="/api/admin/backup?file=media" className="inline-flex h-10 items-center rounded-full border border-brand/15 px-5 text-sm text-brand transition-colors hover:bg-mist">
              Download media.json
            </a>
          </div>
        </section>

        <section className="rounded-sm border border-brand/10 bg-white p-5">
          <h2 className="font-display text-xl text-brand-strong">Data health</h2>
          <ul className="mt-2 space-y-2 text-sm text-ink/60">
            <li>
              Site details:{" "}
              <span className={read.ok ? "text-forest font-medium" : "text-accent-strong font-medium"}>
                {read.ok ? "Healthy" : read.reason}
              </span>
            </li>
            <li>
              Media index: <span className="font-medium text-forest">{media.length} items</span>, {(bytes / 1048576).toFixed(1)} MB
            </li>
          </ul>
        </section>

        <section className="rounded-sm border border-brand/10 bg-white p-5 lg:col-span-2">
          <h2 className="font-display text-xl text-brand-strong">Password</h2>
          <p className="mt-2 text-sm text-ink/60 leading-relaxed">
            The admin password is set with the <code className="font-mono text-xs">ADMIN_PASSWORD</code> environment variable on the
            computer that runs the website (in <code className="font-mono text-xs">.env.local</code> or the server settings). Change it there and
            restart the site. Keep <code className="font-mono text-xs">SESSION_SECRET</code> secret too; changing it signs everyone out.
          </p>
        </section>

        <section className="rounded-sm border border-brand/10 bg-white p-5 lg:col-span-2">
          <h2 className="font-display text-xl text-brand-strong">Admin accounts</h2>
          <p className="mt-2 text-sm text-ink/60 leading-relaxed">
            Accounts come from the server environment (<code className="font-mono text-xs">ADMIN_USERS=user:password:role,…</code>),
            plus the legacy <code className="font-mono text-xs">ADMIN_PASSWORD</code> as the <strong>admin</strong> account.
            Roles: <strong>admin</strong> (everything incl. backup), <strong>editor</strong> (media, content, posts, enquiries), <strong>viewer</strong> (view only).
          </p>
          <ul className="mt-3 divide-y divide-brand/10">
            {accounts.map((a) => (
              <li key={a.user} className="flex items-center justify-between py-2 text-sm">
                <span className="text-ink/80">{a.user}</span>
                <span className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-brand">{a.role}</span>
              </li>
            ))}
            {!accounts.length ? <li className="py-2 text-sm text-accent-strong">No accounts configured — set ADMIN_PASSWORD or ADMIN_USERS.</li> : null}
          </ul>
        </section>

        <section className="rounded-sm border border-brand/10 bg-white p-5 lg:col-span-2">
          <h2 className="font-display text-xl text-brand-strong">Notes</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-ink/60">
            <li>Two people editing at once: the last save wins for that section.</li>
            <li>Every save keeps a <code className="font-mono text-xs">.bak</code> copy of the previous version.</li>
            <li>Deleting media removes the file and its entry; photos in the original gallery folder are never touched.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
