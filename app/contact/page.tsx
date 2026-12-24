import { EnquiryForm } from "@/components/enquiry-form";
import { PageIntro, SectionHeading } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Sri Gurukula International Residential School, Davangere: phone, email, social media and campus visit enquiries.",
};

const card =
  "rounded-sm border border-brand/10 bg-white p-5 sm:p-6 transition-colors hover:border-brand/25";
const label = "text-[11px] font-medium uppercase tracking-[0.18em] text-ink/45";
const arrow = (
  <span aria-hidden="true" className="ml-auto shrink-0 text-brand/40">
    →
  </span>
);

export default async function ContactPage() {
  const { content } = await getContent();
  const { school } = content;
  return (
    <>
      <PageIntro
        eyebrow="Contact us"
        title="Come and see the campus."
        lede="Campus visits are welcome by appointment. Call the office or send a message and we will arrange a time."
      />

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 items-start">
          <div className="space-y-5">
            <SectionHeading eyebrow="Reach us" title="Thurchaghatta Village, Davangere" />

            <div className={card}>
              <p className={label}>Visit</p>
              <address className="mt-2 text-[15px] leading-relaxed text-ink/75 not-italic">
                Sri Gurukula International Residential School
                <br />
                {school.address}
              </address>
              <p className="mt-2 text-xs uppercase tracking-widest text-accent-strong">{school.affiliation}</p>
            </div>

            <div className="space-y-3">
              <p className={label}>Call the office</p>
              {school.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 rounded-sm border border-brand/10 bg-white px-5 py-4 text-[15px] font-medium text-brand transition-colors hover:border-brand/30 hover:bg-mist"
                >
                  {p}
                  {arrow}
                </a>
              ))}
            </div>

            <div className="space-y-3">
              <p className={label}>Write to us</p>
              <a
                href={`mailto:${school.email}`}
                className="flex items-center gap-3 rounded-sm border border-brand/10 bg-white px-5 py-4 text-[15px] font-medium text-brand transition-colors hover:border-brand/30 hover:bg-mist break-all"
              >
                {school.email}
                {arrow}
              </a>
              <div className="flex flex-wrap gap-2 pt-1">
                {school.socials.facebook ? (
                  <a
                    href={school.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline min-h-11"
                  >
                    Facebook
                  </a>
                ) : null}
                {school.socials.instagram ? (
                  <a
                    href={school.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline min-h-11"
                  >
                    Instagram
                  </a>
                ) : null}
              </div>
            </div>

            <div className="rounded-sm bg-forest p-5 sm:p-6 text-white">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">Office hours</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Monday to Saturday, during school hours. Please call ahead to book a campus visit so the office
                can arrange a walk-through at a convenient time.
              </p>
            </div>
          </div>

          <div className="rounded-sm border border-brand/10 bg-white p-6 shadow-sm sm:p-9">
            <SectionHeading eyebrow="Write to us" title="Send a message." />
            <p className="mt-3 text-sm text-ink/60">
              Questions about admissions, hostel life or a campus visit? Fill this in and the office will get
              back to you during school hours.
            </p>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
