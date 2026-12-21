import { EnquiryForm } from "@/components/enquiry-form";
import { PageIntro, SectionHeading } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Sri Gurukula International Residential School, Davangere: phone, email, social media and campus visit enquiries.",
};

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

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          <div className="space-y-8">
            <div>
              <SectionHeading eyebrow="Reach us" title="Sri Gurukula International Residential School" />
              <address className="mt-5 not-italic text-ink/70 leading-relaxed">
                {school.address}
                <br />
                <span className="text-xs uppercase tracking-widest text-accent-strong">{school.affiliation}</span>
              </address>
            </div>
            <ul className="space-y-3 text-sm">
              {school.phones.map((p) => (
                <li key={p}>
                  <span className="text-ink/50 mr-2">Phone</span>
                  <a className="text-brand hover:text-accent-strong transition-colors" href={`tel:${p.replace(/\s/g, "")}`}>
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <span className="text-ink/50 mr-2">Email</span>
                <a className="text-brand hover:text-accent-strong transition-colors break-all" href={`mailto:${school.email}`}>
                  {school.email}
                </a>
              </li>
              <li>
                <span className="text-ink/50 mr-2">Social</span>
                <a className="text-brand hover:text-accent-strong transition-colors mr-3" href={school.socials.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
                <a className="text-brand hover:text-accent-strong transition-colors" href={school.socials.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
            <div className="bg-mist rounded-sm p-5 text-sm text-ink/60 leading-relaxed">
              <p className="font-medium text-brand-strong">Office hours</p>
              <p className="mt-1">Monday to Saturday, during school hours. Please call ahead for campus visits.</p>
            </div>
          </div>

          <div className="border border-brand/10 rounded-sm p-6 sm:p-8">
            <SectionHeading eyebrow="Write to us" title="Send a message." />
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
