import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/sidebar";
import { listEnquiries } from "@/lib/content/enquiries";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({ children }: LayoutProps<"/admin">) {
  const newEnquiries = (await listEnquiries()).filter((e) => e.status === "new").length;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
      <AdminSidebar newEnquiries={newEnquiries} />
      <div className="mt-8 min-w-0 lg:mt-0">{children}</div>
    </div>
  );
}
