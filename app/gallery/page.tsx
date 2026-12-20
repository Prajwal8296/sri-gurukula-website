import Image from "next/image";
import { CtaBand, PageIntro } from "@/components/ui";
import { eventPhotos } from "@/lib/site";
import { galleryPhotos } from "@/lib/gallery";

export const metadata = {
  title: "Gallery",
  description: "Photographs of campus life, performances and sports at Sri Gurukula International Residential School, Davangere.",
};

export default function GalleryPage() {
  const shots = [...eventPhotos.map((p) => ({ src: p.src, alt: p.alt })), ...galleryPhotos];
  return (
    <>
      <PageIntro
        eyebrow="Gallery"
        title="Real days, real children, real campus."
        lede="A selection from the school's own photographs: performances, sports, classrooms and everyday campus life."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
            {shots.map((g, i) => (
              <figure key={g.src} className="relative overflow-hidden rounded-sm break-inside-avoid group">
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={800}
                  height={533}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  priority={i < 4}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
