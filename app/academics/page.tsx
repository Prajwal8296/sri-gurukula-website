import Image from "next/image";
import { CtaBand, PageIntro, SectionHeading } from "@/components/ui";
import { school } from "@/lib/site";

export const metadata = {
  title: "Academics",
  description:
    "CBSE curriculum, interactive classrooms, mentoring, education care and competitive readiness at Sri Gurukula International Residential School, Davangere.",
};

const curriculumFeatures = [
  {
    title: "Smart & interactive classrooms",
    points: ["Digital boards and visual learning tools", "Teaching designed to be understood, not memorised", "Real-time doubt solving and discussion"],
  },
  {
    title: "Experienced faculty",
    points: ["Qualified, dedicated teachers", "Individual mentoring and guidance", "Progress tracked for every student"],
  },
  {
    title: "Practical learning",
    points: ["Science labs and hands-on experiments", "Project-based activities", "Concepts applied to real life"],
  },
  {
    title: "Regular assessments",
    points: ["Weekly and monthly tests", "Performance analysis and feedback", "Continuous improvement tracking"],
  },
  {
    title: "Competitive readiness",
    points: ["Foundation for future competitive exams", "Logical reasoning and problem solving", "Confidence built through practice"],
  },
];

const carePillars = [
  { title: "Personal attention", text: "Individual focus on each student's learning needs, small-group guidance and regular teacher-student interaction." },
  { title: "Academic support", text: "Extra classes for concept clarity, doubt-solving sessions and continuous progress monitoring." },
  { title: "Emotional care", text: "Approachable teachers, stress-management guidance and a safe, supportive environment." },
  { title: "Residential care", text: "For hostel students: supervised study hours, caring wardens and a structured daily routine." },
];

export default function AcademicsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Academics"
        title="A strong academic base, built on understanding."
        lede="Conceptual clarity, structured learning and continuous guidance: so students score well and actually understand what they learn."
      />

      {/* Curriculum */}
      <section id="curriculum" className="bg-white scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Curriculum"
            title="Key academic features."
            lede={`CBSE curriculum (${school.affiliation}) for classes I to X, with a 1:15 teacher-student ratio.`}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {curriculumFeatures.map((f, i) => (
              <article key={f.title} className="border border-brand/10 rounded-sm p-6">
                <span className="font-display text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-xl text-brand-strong">{f.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-ink/65 leading-relaxed">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <article className="rounded-sm bg-brand text-white p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl">Study hours & weekly exams</h3>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">
                  Structured study hours, weekly exams and IIT/NEET foundation preparation keep ambitious students stretched without burning them out.
                </p>
              </div>
              <a href="/admissions" className="mt-6 inline-flex text-sm text-gold hover:text-white transition-colors">
                Ask about the programme →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Learning system */}
      <section id="learning" className="bg-mist scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow="Learning system"
              title="Every day has a shape: study, practice, play, rest."
            />
            <div className="mt-5 space-y-4 text-ink/70 leading-relaxed">
              <p>
                Learning is organised around short, clear lessons, immediate practice and regular feedback, with supervised study hours in the hostel.
                Weekly and monthly tests feed back into what the teacher covers next.
              </p>
              <ul className="grid sm:grid-cols-2 gap-3 pt-2 text-sm">
                {["Concept-based teaching", "Student-centred methods", "Regular assessment", "Personal mentoring"].map((x) => (
                  <li key={x} className="bg-white border border-brand/10 rounded-sm px-4 py-3">{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-sm aspect-[4/3]">
            <Image src="/images/hero-campus.png" alt="Sri Gurukula campus" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Education care */}
      <section id="care" className="bg-white scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Education care"
            title="Education that looks after the whole child."
            lede="Academic, emotional and personal well-being, guided by people who actually know each student."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {carePillars.map((c) => (
              <article key={c.title} className="bg-mist rounded-sm p-6">
                <h3 className="font-display text-lg text-brand-strong">{c.title}</h3>
                <p className="mt-2 text-sm text-ink/65 leading-relaxed">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher relation */}
      <section id="teachers" className="bg-forest text-white scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">
          <SectionHeading light eyebrow="Student-teacher relation" title="Teachers who mentor, not just instruct." />
          <div className="space-y-4 text-white/75 leading-relaxed">
            <p>
              A strong student-teacher bond is the foundation of effective learning. Our teachers are guides who support students in academics and in life:
              one-on-one interaction, open questions, honest feedback.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
              {[
                "Mentorship-based learning",
                "One-on-one attention",
                "Open, fear-free communication",
                "Respect with discipline",
                "Daily doubt-clearing",
                "Progress discussions",
              ].map((x) => (
                <li key={x} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive classrooms */}
      <section id="classrooms" className="bg-white scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16">
          <SectionHeading
            eyebrow="Interactive classrooms"
            title="Learning by doing, discussing and presenting."
            lede="Smart boards, activity-based tasks and group work replace passive lecturing."
          />
          <ul className="grid sm:grid-cols-2 gap-3 content-start">
            {["Group discussions & brainstorming", "Live quizzes", "Student presentations", "Science experiments & demonstrations", "Peer learning", "Concept clarity over rote learning"].map((x) => (
              <li key={x} className="border border-brand/10 rounded-sm px-4 py-3 text-sm text-ink/70">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Project work + value curriculum + skill club */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid gap-6 lg:grid-cols-3">
          <article id="projects" className="bg-white rounded-sm p-7 scroll-mt-28">
            <h2 className="font-display text-2xl text-brand-strong">Project work</h2>
            <p className="mt-3 text-sm text-ink/65 leading-relaxed">
              Hands-on projects tie subjects together: students research, build, present and defend their work, which builds independence and real understanding.
            </p>
          </article>
          <article className="bg-white rounded-sm p-7">
            <h2 className="font-display text-2xl text-brand-strong">Value-based curriculum</h2>
            <p className="mt-3 text-sm text-ink/65 leading-relaxed">
              Respect and discipline, honesty and integrity, responsibility, empathy, cultural awareness and self-confidence, taught through assembly, yoga, storytelling, service and festivals.
            </p>
          </article>
          <article id="skills" className="bg-white rounded-sm p-7 scroll-mt-28">
            <h2 className="font-display text-2xl text-brand-strong">21st century skill club</h2>
            <p className="mt-3 text-sm text-ink/65 leading-relaxed">
              Critical thinking, creativity, communication, collaboration, digital literacy and leadership, practised through robotics, debate, public speaking and innovation projects.
            </p>
          </article>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
