import { CtaBand, PageIntro, SectionHeading } from "@/components/ui";
import { RouteMap } from "@/components/route-map";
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
              <div className="mt-8 space-y-6">
                {routes.map((r, i) => (
                  <RouteMap key={`${r.route}-${i}`} route={r} />
                ))}
                <p className="text-xs text-ink/45">
                  Schematic route map. Tap a bus (or “Run the route”) to travel from the first stop to the school —
                  the ★ marks the destination.
                </p>
              </div>
            ) : (
              <p className="mt-8 rounded-sm border border-dashed border-brand/20 bg-mist p-8 text-center text-sm text-ink/55">
                Route maps will be published here by the office. For your nearest pickup point, please contact the office.
              </p>
            )}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
