import { EnquiryForm } from "@/components/enquiry-form";
import { PageIntro, SectionHeading } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";

export const metadata = {
  title: "Admissions",
  description:
    "Admission enquiry for Sri Gurukula International Residential School, Davangere: day school classes I to X, residential classes IV to X.",
};

const faqs = [
  {
    q: "Which classes is admission open for?",
    a: "Day school admission is open for Classes I to X, and residential (hostel) admission for Classes IV to X.",
  },
  {
    q: "Is the school affiliated to CBSE?",
    a: "Yes. Sri Gurukula International Residential School is affiliated to CBSE, Affiliation No. 831045.",
  },
  {
    q: "What is the teacher–student ratio?",
    a: "Classes follow a 1:15 teacher–student ratio, with individual mentoring for every student.",
  },
  {
    q: "Where is the school located?",
    a: "Lokikere Main Road, Thurchaghatta Village, Davangere – 577 002, Karnataka.",
  },
  {
    q: "Is hostel (boarding) facility available?",
    a: "Yes, for Classes IV to X — separate accommodation for boys and girls, caring wardens, supervised study hours and 24/7 supervision.",
  },
  {
    q: "Is school transport available?",
    a: "Yes. Well-maintained buses with experienced drivers, a lady attendant on board and GPS tracking run across multiple routes.",
  },
  {
    q: "How can I book a campus visit?",
    a: "Call the office on +91 73386 04512 or +91 73386 04513 during school hours, or send an enquiry using the form above and the office will arrange a time.",
  },
  {
    q: "How do I apply for admission?",
    a: "Send an enquiry using the form on this page or call the office, then visit the campus. The office will walk you through the paperwork and joining formalities.",
  },
];

const steps = [
  { n: "01", title: "Send an enquiry", text: "Use the form below or call the office. Tell us the class and whether you want day school or hostel." },
  { n: "02", title: "Visit the campus", text: "Walk the classrooms, hostel, dining hall and grounds, and meet the team that would teach your child." },
  { n: "03", title: "Meet the school", text: "A short interaction for the student and a conversation with parents about the programme." },
  { n: "04", title: "Complete admission", text: "The office walks you through the paperwork and joining date. Hostel places are confirmed with the warden." },
];

export default async function AdmissionsPage() {
  const { content } = await getContent();
  const { school } = content;
  return (
    <>
      <PageIntro
        eyebrow="Admissions"
        title="Admissions are open."
        lede="Day school classes I to X, residential classes IV to X. Enquire below and our team will get back to you."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          <div>
            <SectionHeading eyebrow="How it works" title="Four steps from enquiry to first day." />
            <ol className="mt-8 space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-5">
                  <span className="font-display text-lg text-accent-strong shrink-0 w-8">{s.n}</span>
                  <div>
                    <h3 className="font-medium text-brand-strong">{s.title}</h3>
                    <p className="mt-1 text-sm text-ink/65 leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 border border-brand/10 rounded-sm p-5 text-sm text-ink/70">
              <p className="font-medium text-brand-strong">Talk to the office</p>
              <p className="mt-2">
                {school.phones.join(" · ")}
                <br />
                <a href={`mailto:${school.email}`} className="text-brand hover:text-accent-strong transition-colors">
                  {school.email}
                </a>
              </p>
            </div>
          </div>

          <div id="enquiry" className="block">
            <div className="border border-brand/10 rounded-sm p-6 sm:p-8 bg-mist">
              <SectionHeading eyebrow="Admission enquiry" title="Tell us about your child." />
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:py-16">
          <SectionHeading
            eyebrow="Common questions"
            title="Admissions FAQ"
            lede="Answers to the questions parents ask us most. Anything else, please call the office."
          />
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-sm border border-brand/10 bg-white px-5 py-4">
                <summary className="cursor-pointer list-none font-medium text-brand-strong marker:content-none [&::-webkit-details-marker]:hidden">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
