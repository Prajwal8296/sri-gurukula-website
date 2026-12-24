import Link from "next/link";
import { CtaBand, PageIntro } from "@/components/ui";
import { listCachedMedia } from "@/lib/content/media";

export const metadata = {
  title: "Downloads",
  description:
    "Prospectus, admission forms and school documents from Sri Gurukula International Residential School, Davangere.",
};

export default async function DownloadsPage() {
  const media = await listCachedMedia();
  const pdfs = media.filter((m) => m.mime === "application/pdf");

  return (
    <>
      <PageIntro
        eyebrow="Downloads"
        title="Documents & forms."
        lede="Prospectus, admission forms and other school documents. New files appear here as the office uploads them."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          {pdfs.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pdfs.map((pdf) => (
                <li
                  key={pdf.id}
                  className="flex flex-col rounded-sm border border-brand/10 bg-white p-5 transition-colors hover:border-brand/30"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent-strong">
                    PDF · {(pdf.size / 1048576).toFixed(1)} MB
                  </p>
                  <h2 className="mt-2 font-display text-lg leading-snug text-brand-strong">
                    {pdf.caption || pdf.originalName.replace(/\.pdf$/i, "")}
                  </h2>
                  <p className="mt-1 truncate text-xs text-ink/45">{pdf.originalName}</p>
                  <a
                    href={`/uploads/${pdf.file}`}
                    download={pdf.originalName}
                    className="btn btn-primary mt-5 self-start"
                  >
                    Download PDF
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-sm border border-dashed border-brand/20 bg-mist p-10 text-center">
              <h2 className="font-display text-2xl text-brand-strong">No documents yet</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
                The prospectus and admission forms will be listed here once the office uploads them. For fee
                details and admission forms right away, contact the office.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn btn-outline">
                  Contact the office
                </Link>
                <Link href="/admissions" className="btn btn-primary">
                  Admission enquiry
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
