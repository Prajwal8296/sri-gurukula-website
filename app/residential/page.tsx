import Image from "next/image";
import { CtaBand, PageIntro, SectionHeading } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";

export const metadata = {
  title: "Residential Life",
  description:
    "Hostel facilities, daily routine, dining, safety and school transportation at Sri Gurukula International Residential School, Davangere.",
};

const transport = [
  { title: "Well-maintained buses", text: "Clean, comfortable and regularly serviced vehicles." },
  { title: "Experienced drivers", text: "Trained and responsible drivers on every route." },
  { title: "Lady attendant on board", text: "Extra safety and care for younger students." },
  { title: "GPS tracking", text: "Real-time tracking for parents’ peace of mind." },
  { title: "Wide coverage", text: "Transport available across multiple routes." },
];

export default async function ResidentialPage() {
  const { content } = await getContent();
  const { hostelGroups } = content;
  return (
    <>
      <PageIntro
        eyebrow="Residential life"
        title="A hostel that feels like home, run like a clock."
        lede="Safe, comfortable and disciplined boarding for classes IV to X, plus school transport across Davangere."
      />

      {/* Hostel */}
      <section id="hostel" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <SectionHeading
                eyebrow="Hostel facilities"
                title="Room, routine, food, safety: all handled."
                lede="Designed to support both academic focus and personal growth, with wardens who know each child."
              />
              <div className="relative mt-8 overflow-hidden rounded-sm aspect-[4/3]">
                <Image
                  src="/images/gallery/Campus/img-20231223-wa0019.jpg.jpeg.jpg"
                  alt="Students at Sri Gurukula"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid gap-4">
              {hostelGroups.map((g) => (
                <article key={g.title} className="border border-brand/10 rounded-sm p-5">
                  <h3 className="font-display text-lg text-brand-strong">{g.title}</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/65 leading-relaxed">
                    {g.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section id="transport" className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="flex items-center gap-4">
            <Image src="/images/icon-bus.png" alt="" width={48} height={48} className="h-12 w-12 object-contain" />
            <SectionHeading eyebrow="Transportation" title="Safe routes, tracked buses, punctual service." />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {transport.map((t) => (
              <article key={t.title} className="bg-white rounded-sm p-5 border border-brand/10">
                <h3 className="text-sm font-medium text-brand-strong">{t.title}</h3>
                <p className="mt-2 text-xs text-ink/60 leading-relaxed">{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
