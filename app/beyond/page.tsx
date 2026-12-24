import Image from "next/image";
import { CtaBand, PageIntro, SectionHeading } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";

export const metadata = {
  title: "Beyond Academics",
  description:
    "10+ sports, arts and music, and the 21st century skill club at Sri Gurukula International Residential School, Davangere.",
};

const arts = [
  "Drawing & painting",
  "Classical & contemporary dance",
  "Vocal & instrumental music",
  "Drama & theatre",
  "Craft & creative workshops",
  "Cultural programmes & stage performances",
];

const skills = [
  "Critical thinking & problem solving",
  "Creativity & innovation",
  "Communication",
  "Collaboration & teamwork",
  "Digital literacy",
  "Leadership",
];

const sportBenefits = [
  "Physical health and stamina",
  "Teamwork and leadership",
  "Discipline and sportsmanship",
  "Stress relief and sharper focus",
  "Confidence and competitive spirit",
];

export default async function BeyondPage() {
  const { content } = await getContent();
  const { eventPhotos, sports } = content;
  return (
    <>
      <PageIntro
        compact
        eyebrow="Beyond academics"
        title="Sport, stage and skills: the other half of the timetable."
        lede="Physical fitness, teamwork, creative expression and future-ready skills are part of student life, not an add-on."
      />

      {/* Sports */}
      <section id="sports" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
          <SectionHeading
            eyebrow="10+ sports options"
            title="Every child finds a game."
            lede="Daily practice and fitness routines, professional coaching, and equal opportunity across indoor and outdoor games."
          />
          <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {sports.map((s) => (
              <li key={s} className="flex items-center gap-2.5 rounded-sm bg-mist px-3.5 py-2.5 text-sm font-medium text-brand-strong">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>

          <figure className="relative mt-6 aspect-[21/9] overflow-hidden rounded-sm sm:aspect-[21/7]">
            <Image
              src={eventPhotos[2].src}
              alt={eventPhotos[2].alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-xs text-white">
              {eventPhotos[2].caption}
            </figcaption>
          </figure>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-sm bg-forest px-5 py-4 text-white">
            <span className="font-display text-base text-gold">What sport gives students</span>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/80">
              {sportBenefits.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Arts */}
      <section id="arts" className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-10 sm:py-14 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Arts, music & performance"
              title="Creativity is as important as academics."
              lede="Skilled instructors, regular practice and real stage exposure, across Indian culture and modern art forms."
            />
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {arts.map((a) => (
                <li key={a} className="rounded-sm border border-brand/10 bg-white px-3.5 py-2.5 text-sm text-ink/70">{a}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {eventPhotos.slice(0, 2).map((p) => (
              <figure key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 text-[11px] text-white">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Skill club */}
      <section id="skills" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <SectionHeading
            eyebrow="21st century skill club"
            title="Preparing students for the future, not just the exam."
            lede="Robotics, debate, public speaking, innovation projects and leadership training develop the four C’s and more."
          />
          <ul className="grid content-start gap-2.5 sm:grid-cols-2">
            {skills.map((s) => (
              <li key={s} className="flex items-center gap-2.5 rounded-sm border border-brand/10 px-3.5 py-2.5 text-sm text-ink/70">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
