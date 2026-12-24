import { CtaBand, PageIntro, SectionHeading } from "@/components/ui";
import { getCachedContent as getContent } from "@/lib/content/store";

export const metadata = {
  title: "Transport Routes",
  description:
    "School bus routes, pickup stops and timings for Sri Gurukula International Residential School, Davangere.",
};

// From the school's transportation information (original website).
const features = [
  { title: "Well-maintained buses", text: "Clean, comfortable and regularly serviced vehicles." },
  { title: "Experienced drivers", text: "Trained and responsible drivers on every route." },
  { title: "Lady attendant on board", text: "Extra safety and care for younger students." },
  { title: "GPS tracking", text: "Real-time tracking for parents' peace of mind." },
];

export default async function TransportPage() {
  const { content } = await getContent();
  const routes = content.transportRoutes;

  return (
    <>
      <PageIntro
        eyebrow="Transportation"
        title="Safe routes, tracked buses, punctual service."
        lede="School transport across Davangere with trained drivers, an attendant on board and GPS tracking."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <article key={f.title} className="rounded-sm border border-brand/10 bg-mist p-5">
                <h2 className="text-sm font-medium text-brand-strong">{f.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-ink/60">{f.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <SectionHeading eyebrow="Routes" title="Bus routes & pickup stops" lede="Route timings are indicative; the office confirms your nearest pickup point on admission." />
            {routes.length ? (
              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                {routes.map((r, i) => (
                  <article key={`${r.route}-${i}`} className="rounded-sm border border-brand/10 bg-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl text-brand-strong">{r.route}</h3>
                      {r.timing ? <span className="text-xs uppercase tracking-wider text-accent-strong">{r.timing}</span> : null}
                    </div>
                    {r.stops.filter(Boolean).length ? (
                      <ol className="mt-4 flex flex-wrap gap-2">
                        {r.stops.filter(Boolean).map((stop) => (
                          <li key={stop} className="rounded-full bg-mist px-3 py-1.5 text-xs text-ink/70">
                            {stop}
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-8 rounded-sm border border-dashed border-brand/20 bg-mist p-8 text-center text-sm text-ink/55">
                Route lists will be published here by the office. For your nearest pickup point, please contact the office.
              </p>
            )}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
