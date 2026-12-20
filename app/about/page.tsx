import Image from "next/image";
import { CtaBand, PageIntro, SectionHeading } from "@/components/ui";
import { SectionNav } from "@/components/section-nav";
import { VideoPlayer } from "@/components/video-player";
import { school, values } from "@/lib/site";

export const metadata = {
  title: "About Us",
  description:
    "Sri Gurukula International Residential School, Davangere: established 2008, CBSE affiliated, co-educational day and residential school for ages 5 to 18.",
};

const mission = [
  "Deliver a strong CBSE academic foundation with concept-first teaching.",
  "Raise children in Indian values without giving up on modern skills.",
  "Keep class sizes personal: a 1:15 teacher-student ratio.",
  "Balance study, sport, arts and rest in a structured day.",
  "Care for the whole child, in the classroom and in the hostel.",
];

const sections = [
  { id: "vision", label: "Vision & Mission" },
  { id: "chairman", label: "Chairman's Message" },
  { id: "values", label: "Value System" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title="A school that takes the gurukula idea seriously, and the modern world too."
        lede={`Established in ${school.established}, Sri Gurukula International Residential School is a co-educational residential and day school in ${school.city}, Karnataka, for students aged 5 to 18.`}
      />

      {/* Story */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative overflow-hidden rounded-sm aspect-[3/2] order-2 lg:order-1">
            <Image
              src="/images/campus-assembly.png"
              alt="Students and staff assembled on the Sri Gurukula campus"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 lg:order-2 prose-gurukula space-y-4 text-ink/70 leading-relaxed">
            <SectionHeading eyebrow="Our story" title="Seventeen years of growing children, not just results." />
            <p>
              Since {school.established}, the school has grown into a well-developed campus in {school.city} that
              supports both academic and personal growth. Students come from the city and from farther away to
              live and learn here.
            </p>
            <p>
              Academic excellence is the floor, not the ceiling. Leadership, confidence and curiosity are built
              through co-curricular programmes, sport, performance and the daily rhythm of hostel life.
            </p>
          </div>
        </div>
      </section>

      {/* TOC + sections */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:pb-24 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 border-t border-brand/10">
        <div className="pt-10">
          <SectionNav sections={sections} />
        </div>
        <div className="min-w-0">
          {/* Vision & mission */}
          <section id="vision" className="scroll-mt-28 pt-10 sm:pt-16">
            <SectionHeading
              eyebrow="Vision & mission"
              title="Confident individuals, shaped by holistic education and strong values."
            />
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="border-l-2 border-gold pl-6">
                <h3 className="font-display text-xl text-brand-strong">Our vision</h3>
                <p className="mt-2 text-ink/70 leading-relaxed">
                  To shape confident individuals through holistic education and strong values, so that every
                  student leaves ready for life, not just for exams.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl text-brand-strong">Our mission</h3>
                <ul className="mt-3 space-y-3">
                  {mission.map((m) => (
                    <li key={m} className="flex gap-3 text-sm text-ink/70 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-strong shrink-0" aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Chairman */}
          <section id="chairman" className="scroll-mt-28 mt-16 sm:mt-20">
            <div className="bg-forest text-white rounded-sm p-7 sm:p-10 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
              <div>
                <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  Chairman&apos;s message
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight">Mrs. Bhavya Meghraj</h2>
                <p className="mt-2 text-xs uppercase tracking-widest text-white/70">Founder Trustee Chairman</p>
              </div>
              <div className="space-y-4 text-white/75 leading-relaxed text-[15px]">
                <p>
                  Choosing a school is one of the biggest decisions a family makes. The years children spend here
                  shape what comes after, and we treat that responsibility with care.
                </p>
                <p>
                  Gurukula is a busy, happy school where the relationship between staff, students and parents is
                  the real engine of success. We hold high expectations of ourselves as well as of our students,
                  and our results in recent years reflect that.
                </p>
                <p>
                  We want students to leave as happy, confident people with the qualifications and skills to make
                  their own choices. Success does not make us complacent; we are determined to keep getting better.
                </p>
              </div>
            </div>
          </section>

          {/* Values */}
          <section id="values" className="scroll-mt-28 mt-16 sm:mt-20">
            <SectionHeading
              eyebrow="Value system"
              title="VIDYA, SADVIDYA, GANDHARI VIDYA."
              lede="These three ideas drive everything from lesson planning to hostel routine."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {values.map((v) => (
                <article key={v.name} className="border border-brand/10 rounded-sm p-6 flex flex-col">
                  <h3 className="font-display text-2xl text-brand">{v.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-accent-strong">{v.meaning}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{v.summary}</p>
                  <h4 className="mt-5 text-xs font-medium uppercase tracking-wider text-ink/50">In practice</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/70">
                    {v.practice.map((p) => (
                      <li key={p} className="flex gap-2.5 leading-relaxed">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-brand/10 pt-4 text-sm text-brand-strong">
                    <span className="font-medium">Outcome: </span>
                    {v.outcome}
                  </p>
                </article>
              ))}
            </div>
          </section>
          {/* Film */}
          <section className="scroll-mt-28 mt-16 sm:mt-20 border-t border-brand/10 pt-14 sm:pt-16">
            <SectionHeading eyebrow="Film" title="A short film about Sri Gurukula." lede="The admission film, as shown to visiting families." />
            <div className="mt-8 max-w-3xl">
              <VideoPlayer src="/video/admission-film.mp4" poster="/video/admission-film.jpg" caption="Sri Gurukula admission film" />
            </div>
          </section>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
