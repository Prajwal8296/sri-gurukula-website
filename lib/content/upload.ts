import path from "node:path";

export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024; // 200 MB

/** Extension -> accepted content types. Anything absent is refused. */
const ALLOWED: Record<string, string[]> = {
  jpg: ["image/jpeg"],
  jpeg: ["image/jpeg"],
  png: ["image/png"],
  webp: ["image/webp"],
  avif: ["image/avif"],
  gif: ["image/gif"],
  mp4: ["video/mp4"],
  webm: ["video/webm"],
  mov: ["video/quicktime"],
  pdf: ["application/pdf"],
};

// Never allowed, even as a middle segment (evil.php.jpg, page.html.jpg).
const DANGEROUS =
  /\.(html?|xhtml|svg|js|mjs|cjs|jsx|ts|tsx|php\d?|phtml|exe|dll|sh|bash|zsh|bat|cmd|ps1|jar|msi|dmg|py|rb|pl|asp|aspx|jsp|cgi)(\.|$)/i;

export type UploadValidation = { ok: true; ext: string } | { ok: false; error: string };

export function validateUpload(name: string, mime: string, size: number): UploadValidation {
  const base = path.basename(name).toLowerCase();

  if (DANGEROUS.test(base)) return { ok: false, error: "File type is not allowed" };

  const ext = base.includes(".") ? base.split(".").pop() ?? "" : "";
  const allowedMimes = ALLOWED[ext];
  if (!allowedMimes) return { ok: false, error: ext ? `Unsupported file type ".${ext}"` : "File has no extension" };

  if (mime && !allowedMimes.includes(mime.toLowerCase())) {
    return { ok: false, error: `Content type "${mime}" does not match ".${ext}"` };
  }
  if (size <= 0) return { ok: false, error: "File is empty" };
  if (size > MAX_UPLOAD_BYTES) return { ok: false, error: "File is larger than 200 MB" };

  return { ok: true, ext };
}
