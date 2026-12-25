#!/usr/bin/env bash
# Publishes a STATIC public snapshot of the site to the gh-pages branch
# (GitHub Pages). The admin dashboard, enquiry backend and uploads do NOT
# work on GitHub Pages — this is for the always-online public pages only.
# Usage: scripts/publish-pages.sh   (run from anywhere; it finds the repo root)
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPO_NAME="$(basename -s .git "$(git -C "$REPO_ROOT" remote get-url origin)")"
BASE_PATH="/$REPO_NAME"
WORK="$(mktemp -d)"
STASH="$WORK/stash"
mkdir -p "$STASH" "$WORK/site"

echo "==> copying sources to $WORK/site"
cd "$REPO_ROOT"
tar --exclude=node_modules --exclude=.next --exclude=data --exclude=public/uploads --exclude=.git --exclude=.env.local -cf - . | tar -xf - -C "$WORK/site"
cp -R node_modules "$WORK/site/node_modules"
mkdir -p "$WORK/site/data"
cp data/*.json "$WORK/site/data/" 2>/dev/null || true

cd "$WORK/site"
echo "==> stripping server-only parts for static export"
mv app/admin app/api proxy.ts "$STASH"/

echo "==> patching scratch copy for export"
python3 - <<PYEOF
import glob, re
base = "$BASE_PATH"

# next.config: static export + subpath, drop cache components
p = "next.config.ts"; s = open(p).read()
s = s.replace("const nextConfig: NextConfig = {",
              f'const nextConfig: NextConfig = {{\n  output: "export",\n  basePath: "{base}",\n  images: {{ unoptimized: true }},')
s = s.replace("  cacheComponents: true,\n  partialPrefetching: true,\n", "")
open(p, "w").write(s)

# uncached readers for export builds
for f in glob.glob("app/**/*.tsx", recursive=True) + glob.glob("components/**/*.tsx", recursive=True):
    s = open(f).read(); o = s
    s = s.replace("getCachedContent as getContent", "getContent")
    s = s.replace("listCachedMedia as listMedia", "listMedia")
    s = s.replace('from "@/lib/content/posts-cache"', 'from "@/lib/content/posts"')
    s = s.replace("listCachedPosts", "listPosts").replace("getCachedPostBySlug", "getPostBySlug")
    if s != o: open(f, "w").write(s)
for f in ["lib/content/store.ts", "lib/content/media.ts", "lib/content/posts-cache.ts"]:
    try: s = open(f).read()
    except FileNotFoundError: continue
    s = re.sub(r'\s*"use cache";', '', s)
    s = re.sub(r'\n\s*cacheTag\([^)]*\);', '', s)
    s = re.sub(r'\n\s*cacheLife\([^)]*\);', '', s)
    s = s.replace('import { cacheTag, cacheLife } from "next/cache";\n', '')
    s = s.replace('import { cacheTag } from "next/cache";\n', '')
    s = s.replace('import { cacheLife, cacheTag } from "next/cache";\n', '')
    open(f, "w").write(s)

# robots/sitemap: force-static for export
for f in ["app/robots.ts", "app/sitemap.ts"]:
    s = open(f).read()
    if "force-static" not in s:
        s = s.rstrip() + '\n\nexport const dynamic = "force-static";\n'
    open(f, "w").write(s)

# news article: fallback param so export always has a page
p = "app/news/[slug]/page.tsx"; s = open(p).read()
if "generateStaticParams" not in s:
    s = s.replace("export default function NewsArticlePage({",
"""export async function generateStaticParams() {
  const { listPosts } = await import("@/lib/content/posts");
  const posts = await listPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "no-posts-yet" }];
}

export default function NewsArticlePage({""", 1)
    open(p, "w").write(s)

# searchParams are unavailable in static export: show "All" on list pages
for f in ["app/news/page.tsx", "app/gallery/page.tsx"]:
    s = open(f).read()
    s = s.replace("const { category } = await searchParams;", "const category: string | undefined = undefined;")
    open(f, "w").write(s)
PYEOF

echo "==> building static export"
NEXT_PUBLIC_STATIC_EXPORT=1 npm run build

echo "==> prefixing public asset paths for the Pages subpath"
python3 - "$BASE_PATH" <<'PYEOF'
import os, sys
base = sys.argv[1]
for dirpath, dirs, files in os.walk("out"):
    for f in files:
        if not f.endswith((".html", ".txt", ".js")): continue
        p = os.path.join(dirpath, f)
        s = open(p, encoding="utf-8", errors="ignore").read()
        o = s.replace('"/images/', f'"{base}/images/').replace("'/images/", f"'{base}/images/")
        o = o.replace('"/uploads/', f'"{base}/uploads/').replace("'/uploads/", f"'{base}/uploads/")
        if o != s: open(p, "w", encoding="utf-8").write(o)
PYEOF

echo "==> publishing to gh-pages branch"
cd "$REPO_ROOT"
git worktree remove --force "$WORK/pages" 2>/dev/null || true
git worktree add -b gh-pages "$WORK/pages" HEAD >/dev/null 2>&1 || git worktree add "$WORK/pages" gh-pages
cd "$WORK/pages"
git rm -rfq .
cp -R "$WORK/site/out/." ./
touch .nojekyll
git add -A
git commit -q -m "Deploy static public site snapshot"
git push origin gh-pages
cd "$REPO_ROOT"
git worktree remove --force "$WORK/pages"
rm -rf "$WORK"
echo "Done. Enable Pages once: repo Settings -> Pages -> Source: Deploy from a branch -> gh-pages / (root)."
echo "Live at: https://prajwal8296.github.io$BASE_PATH/"
