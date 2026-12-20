import Image from "next/image";
import Link from "next/link";
import { CtaBand, Eyebrow, SectionHeading } from "@/components/ui";
import { VideoPlayer } from "@/components/video-player";
import { eventPhotos, facilities, programs, school, stats, values } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-[1.02fr_1fr] gap-10 lg:gap-14 items-center">
          <div>
            <Eyebrow>Sri Gurukula International Residential School</Eyebrow>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-brand-strong">
              Rooted in values.
              <br />
              Ready for the world.
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink/70">
              A co-educational day and residential school in {school.city} for children aged 5 to 18,
              blending gurukula tradition with modern CBSE academics since {school.established}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center h-12 px-6 rounded-full bg-accent-strong text-white text-sm font-medium hover:bg-accent-deep transition-colors"
              >
                Admission Enquiry
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center h-12 px-6 rounded-full border border-brand/20 text-brand text-sm font-medium hover:bg-mist transition-colors"
              >
                Discover Sri Gurukula
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-brand/10 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[11px] uppercase tracking-wider text-ink/50">{s.label}</dt>
                  <dd className="font-display text-2xl text-brand tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 sm:-inset-4 rounded-sm border border-gold/60 translate-x-3 translate-y-3" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-sm aspect-[4/3] sm:aspect-[3/2]">
              <Image
                src="/images/hero-campus.png"
                alt="Sri Gurukula International Residential School campus building with students assembled in the grounds"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="absolute bottom-0 left-0 right-0 sm:-bottom-4 sm:left-auto sm:right-6 bg-brand text-white text-xs sm:text-sm px-4 py-2.5 rounded-sm">
              CBSE Affiliation No. 831045 · {school.city}, {school.state}
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-mist">
        <div className="reveal mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">
          <SectionHeading
            eyebrow="Welcome"
            title="A gurukula that keeps the values and loses the dust."
          />
          <div className="prose-gurukula space-y-4 text-ink/70 leading-relaxed">
            <p>
              Sri Gurukula International Residential School was established in {school.established} in {school.city},
              Karnataka. It is a co-educational residential and day school for students aged 5 to 18, with a
              balanced approach to academics and overall development.
            </p>
            <p>
              The campus supports both academic and personal growth: children learn in interactive classrooms,
              play across ten or more sports, perform on real stages, and live in a hostel that runs on routine
              and care. Leadership, confidence and curiosity are treated as part of the syllabus.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-accent-strong transition-colors pt-2">
              Read our vision &amp; mission
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="bg-white">
        <div className="reveal mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Programmes"
            title="One campus, two ways to belong."
            lede="Choose day school life or full residential boarding. Both follow the same CBSE curriculum and the same values."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {programs.map((p) => (
              <article key={p.name} className="group border border-brand/10 rounded-sm bg-white p-7 flex flex-col hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5 transition-[border-color,box-shadow]">
                <div className="h-12 w-12 flex items-center justify-center rounded-full bg-mist">
                  <Image src={p.icon} alt="" width={32} height={32} className="h-7 w-7 object-contain" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-brand-strong">{p.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-accent-strong">{p.grades}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 flex-1">{p.detail}</p>
                <Link href="/academics" className="mt-5 text-sm font-medium text-brand group-hover:text-accent-strong transition-colors">
                  Explore academics →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-forest text-white">
        <div className="reveal mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <SectionHeading
            light
            eyebrow="Our value system"
            title="Three words the whole school lives by."
            lede="VIDYA, SADVIDYA and GANDHARI VIDYA together describe what we want a Sri Gurukula student to be: knowledgeable, good, and strong from within."
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <article key={v.name} className="border-t border-gold/40 pt-6">
                <p className="font-display text-3xl text-gold">{v.name}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/70">{v.meaning}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{v.summary}</p>
                <p className="mt-5 text-xs text-white/70">{String(i + 1).padStart(2, "0")} / 03</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/about#values" className="inline-flex items-center h-11 px-5 rounded-full border border-white/25 text-sm hover:bg-white/10 transition-colors">
              How we practise each value
            </Link>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-white">
        <div className="reveal mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Facilities" title="Everything a growing child needs, on one campus." />
            <Link href="/residential" className="text-sm font-medium text-brand hover:text-accent-strong transition-colors pb-1">
              Residential life →
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
            {facilities.map((f) => (
              <li key={f.name} className="flex items-center gap-4 bg-mist rounded-sm px-5 py-4">
                <Image src={f.icon} alt="" width={40} height={40} className="h-9 w-9 object-contain shrink-0" />
                <span className="text-sm font-medium text-brand-strong">{f.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Life in pictures */}
      <section className="bg-mist">
        <div className="reveal mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Life at Gurukula" title="Stages, fields, classrooms, hostels." />
            <Link href="/gallery" className="text-sm font-medium text-brand hover:text-accent-strong transition-colors pb-1">
              Full gallery →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {eventPhotos.map((p) => (
              <figure key={p.src} className="group relative overflow-hidden rounded-sm aspect-[4/3] bg-brand/10">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs px-4 pt-10 pb-3">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Campus film */}
      <section className="bg-white">
        <div className="reveal mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-center">
          <SectionHeading
            eyebrow="Campus film"
            title="See the school in motion."
            lede="Two minutes inside the classrooms, grounds and stages of Sri Gurukula. Press play; nothing loads until you do."
          />
          <VideoPlayer src="/video/campus-film.mp4" poster="/video/campus-film.jpg" caption="Sri Gurukula campus film" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
