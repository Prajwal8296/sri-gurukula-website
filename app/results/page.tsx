import Image from "next/image";
import { CtaBand, PageIntro } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";
import { listCachedMedia } from "@/lib/content/media";

export const metadata = {
  title: "Results & Toppers",
  description:
    "Academic results and achievers from Sri Gurukula International Residential School, Davangere.",
};

export default async function ResultsPage() {
  const [{ content }, media] = await Promise.all([getContent(), listCachedMedia()]);
  const results = content.results;
  const byId = (id: string) => media.find((m) => m.id === id) ?? null;

  const grouped = new Map<string, typeof results>();
  for (const r of results) {
    const year = r.year || "Achievements";
    grouped.set(year, [...(grouped.get(year) ?? []), r]);
  }

  return (
    <>
      <PageIntro
        eyebrow="Results & toppers"
        title="Hard work, recognised."
        lede="Academic achievers and examination highlights from Sri Gurukula, updated by the school office."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          {results.length ? (
            <div className="space-y-12">
              {[...grouped.entries()].map(([year, items]) => (
                <div key={year}>
                  <h2 className="font-display text-2xl text-brand-strong">{year}</h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((r, i) => {
                      const photo = byId(r.photoId);
                      return (
                        <article key={`${r.student}-${i}`} className="overflow-hidden rounded-sm border border-brand/10 bg-white">
                          {photo ? (
                            <div className="relative aspect-[16/10] bg-mist">
                              <Image
                                src={`/uploads/${photo.file}`}
                                alt={photo.alt || photo.caption || r.student}
                                fill
                                sizes="(min-width: 1024px) 33vw, 100vw"
                                className="object-cover"
                              />
                            </div>
                          ) : null}
                          <div className="p-5">
                            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent-strong">{r.achievement}</p>
                            <h3 className="mt-1.5 font-display text-xl text-brand-strong">{r.student}</h3>
                            {r.detail ? <p className="mt-1 text-sm text-ink/60">{r.detail}</p> : null}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-dashed border-brand/20 bg-mist p-10 text-center">
              <h2 className="font-display text-2xl text-brand-strong">Results will be published here</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
                Toppers and examination highlights appear here as the office adds them.
              </p>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
