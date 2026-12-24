import { connection } from "next/server";
import { listEnquiries } from "@/lib/content/enquiries";
import { EnquiriesManager } from "@/components/admin/enquiries-manager";

// Admin pages render per request; blocking prerender is fine here.
export const instant = false;

export default async function AdminEnquiriesPage() {
  await connection();
  const enquiries = await listEnquiries();
  const newCount = enquiries.filter((e) => e.status === "new").length;
  return (
    <div>
      <h1 className="font-display text-3xl text-brand-strong">Enquiries</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Admission enquiries from the website form. {newCount} new.
      </p>
      <div className="mt-8">
        <EnquiriesManager initial={enquiries} />
      </div>
    </div>
  );
}
