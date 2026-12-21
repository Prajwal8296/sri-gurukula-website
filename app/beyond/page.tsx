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

export default async function BeyondPage() {
  const { content } = await getContent();
  const { eventPhotos, sports } = content;
  return (
    <>
      <PageIntro
        eyebrow="Beyond academics"
        title="Sport, stage and skills: the other half of the timetable."
        lede="Physical fitness, teamwork, creative expression and future-ready skills are part of student life, not an add-on."
      />

      {/* Sports */}
      <section id="sports" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <SectionHeading
            eyebrow="10+ sports options"
            title="Every child finds a game."
            lede="Daily practice and fitness routines, professional coaching, and equal opportunity across indoor and outdoor games."
          />
          <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {sports.map((s) => (
              <li key={s} className="flex items-center gap-3 bg-mist rounded-sm px-4 py-3 text-sm font-medium text-brand-strong">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <figure className="relative overflow-hidden rounded-sm aspect-[3/2]">
              <Image src={eventPhotos[2].src} alt={eventPhotos[2].alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs px-4 pt-10 pb-3">
                {eventPhotos[2].caption}
              </figcaption>
            </figure>
            <div className="bg-forest text-white rounded-sm p-7">
              <h3 className="font-display text-xl text-gold">What sport gives students</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {["Physical health and stamina", "Teamwork and leadership", "Discipline and sportsmanship", "Stress relief and sharper focus", "Confidence and a competitive spirit"].map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-gold shrink-0" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Arts */}
      <section id="arts" className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeading
              eyebrow="Arts, music & performance"
              title="Creativity is as important as academics."
              lede="Skilled instructors, regular practice and real stage exposure, across Indian culture and modern art forms."
            />
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {arts.map((a) => (
                <li key={a} className="bg-white border border-brand/10 rounded-sm px-4 py-3 text-sm text-ink/70">{a}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5">
            {eventPhotos.slice(0, 2).map((p) => (
              <figure key={p.src} className="relative overflow-hidden rounded-sm aspect-[3/2]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs px-4 pt-10 pb-3">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Skill club */}
      <section id="skills" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">
          <SectionHeading
            eyebrow="21st century skill club"
            title="Preparing students for the future, not just the exam."
            lede="Robotics, debate, public speaking, innovation projects and leadership training develop the four C’s and more."
          />
          <ul className="grid sm:grid-cols-2 gap-3 content-start">
            {skills.map((s) => (
              <li key={s} className="flex items-center gap-3 border border-brand/10 rounded-sm px-4 py-3 text-sm text-ink/70">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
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
