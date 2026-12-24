import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import { hasRole } from "@/lib/auth";
import path from "node:path";

const FILES: Record<string, string> = {
  site: "site.json",
  media: "media.json",
};

export async function GET(request: Request) {
  if (!hasRole(request, "admin")) return NextResponse.json({ error: "Backup needs an admin account." }, { status: 403 });
  const key = new URL(request.url).searchParams.get("file") ?? "";
  const name = FILES[key];
  if (!name) return NextResponse.json({ error: "Unknown file" }, { status: 400 });

  const dir = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
  try {
    const data = await fs.readFile(path.join(dir, name), "utf8");
    return new NextResponse(data, {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="gurukula-${name}"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: `${name} does not exist yet. Nothing has been saved.` },
      { status: 404 }
    );
  }
}
