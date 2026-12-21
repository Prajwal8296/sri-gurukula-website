import { Suspense } from "react";
import Link from "next/link";
import { CtaBand, PageIntro } from "@/components/ui";
import { GalleryGrid } from "@/components/gallery-grid";
import { listCachedMedia as listMedia } from "@/lib/content/media";
import { galleryPhotos } from "@/lib/gallery";

export const metadata = {
  title: "Gallery",
  description: "Photographs of campus life, performances and sports at Sri Gurukula International Residential School, Davangere.",
};

async function GalleryContent({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const uploaded = (await listMedia())
    .filter((m) => m.mime.startsWith("image/"))
    .map((m) => ({
      src: `/uploads/${m.file}`,
      alt: m.alt || m.caption || m.originalName,
      category: m.category,
    }));
  const all: { src: string; alt: string; category: string }[] = [...galleryPhotos, ...uploaded];
  const categories = [...new Set(all.map((p) => p.category))].sort();
  const active = category && categories.includes(category) ? category : null;
  const photos = active ? all.filter((p) => p.category === active) : all;

  return (
    <>
      <nav className="flex flex-wrap items-center gap-2" aria-label="Filter photos by category">
        <Link
          href="/gallery"
          aria-current={active === null ? "page" : undefined}
          className={`inline-flex h-10 items-center rounded-full px-5 text-sm transition-colors ${
            active === null ? "bg-brand text-white" : "border border-brand/15 text-brand hover:bg-mist"
          }`}
        >
          All <span className="ml-2 text-xs opacity-70" aria-hidden="true">{all.length}</span>
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={`/gallery?category=${encodeURIComponent(c)}`}
            aria-current={active === c ? "page" : undefined}
            className={`inline-flex h-10 items-center rounded-full px-5 text-sm transition-colors ${
              active === c ? "bg-brand text-white" : "border border-brand/15 text-brand hover:bg-mist"
            }`}
          >
            {c} <span className="ml-2 text-xs opacity-70" aria-hidden="true">{all.filter((p) => p.category === c).length}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-10">
        <GalleryGrid photos={photos} />
      </div>
    </>
  );
}

export default function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <>
      <PageIntro
        eyebrow="Gallery"
        title="Real days, real children, real campus."
        lede="A selection from the school’s own photographs: performances, sports, classrooms and everyday campus life."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          <Suspense
            fallback={
              <div aria-hidden="true" className="animate-pulse">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} className="h-10 w-24 rounded-full bg-mist" />
                  ))}
                </div>
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <div key={n} className="aspect-[3/2] rounded-sm bg-mist" />
                  ))}
                </div>
              </div>
            }
          >
            <GalleryContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
