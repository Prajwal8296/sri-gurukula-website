import { NextResponse } from "next/server";
import { listEnquiries } from "@/lib/content/enquiries";

export async function GET() {
  return NextResponse.json({ enquiries: await listEnquiries() });
}
