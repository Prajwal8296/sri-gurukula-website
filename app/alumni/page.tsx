import Image from "next/image";
import { CtaBand, PageIntro } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";
import { listCachedMedia } from "@/lib/content/media";

export const metadata = {
  title: "Alumni",
  description:
    "Former students of Sri Gurukula International Residential School, Davangere, and where their journeys have taken them.",
};

export default async function AlumniPage() {
  const [{ content }, media] = await Promise.all([getContent(), listCachedMedia()]);
  const alumni = content.alumni;
  const byId = (id: string) => media.find((m) => m.id === id) ?? null;

  return (
    <>
      <PageIntro
        eyebrow="Alumni"
        title="Once a Gurukula student, always part of the family."
        lede="Where our former students are now, and the paths that began here."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          {alumni.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {alumni.map((a, i) => {
                const photo = byId(a.photoId);
                return (
                  <article key={`${a.name}-${i}`} className="overflow-hidden rounded-sm border border-brand/10 bg-white">
                    {photo ? (
                      <div className="relative aspect-[16/10] bg-mist">
                        <Image
                          src={`/uploads/${photo.file}`}
                          alt={photo.alt || photo.caption || a.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] items-center justify-center bg-brand text-white">
                        <span className="font-display text-5xl text-gold" aria-hidden="true">
                          {a.name.slice(0, 1)}
                        </span>
                      </div>
                    )}
                    <div className="p-5">
                      <h2 className="font-display text-xl text-brand-strong">{a.name}</h2>
                      {a.batch ? (
                        <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-accent-strong">{a.batch}</p>
                      ) : null}
                      {a.note ? <p className="mt-2 text-sm leading-relaxed text-ink/60">{a.note}</p> : null}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-sm border border-dashed border-brand/20 bg-mist p-10 text-center">
              <h2 className="font-display text-2xl text-brand-strong">Alumni stories coming soon</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
                Former students and their journeys will be featured here. If you studied at Gurukula, the office
                would love to hear from you.
              </p>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
