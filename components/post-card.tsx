import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/content/posts";
import type { MediaEntry } from "@/lib/content/media";

export function formatPostDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(d);
}

export function coverFor(post: Post, media: MediaEntry[]): MediaEntry | null {
  return media.find((m) => m.id === post.coverId) ?? null;
}

export function mediaUrl(entry: MediaEntry | null | undefined): string | null {
  return entry ? `/uploads/${entry.file}` : null;
}

export function PostCard({ post, media }: { post: Post; media: MediaEntry[] }) {
  const cover = coverFor(post, media);
  const url = mediaUrl(cover);
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-brand/10 bg-white transition-colors hover:border-brand/30">
      <Link href={`/news/${post.slug}`} className="block" aria-label={`Read: ${post.title}`}>
        <div className="relative aspect-[16/9] bg-mist">
          {url ? (
            <Image
              src={url}
              alt={cover?.alt || cover?.caption || post.title}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-brand text-white">
              <span className="font-display text-4xl text-gold" aria-hidden="true">
                {post.category.slice(0, 1)}
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent-strong">
            {post.category} · {formatPostDate(post.publishedAt)}
          </p>
          <h3 className="mt-2 font-display text-xl leading-snug text-brand-strong group-hover:text-brand transition-colors">
            {post.title}
          </h3>
          {post.excerpt ? <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/60">{post.excerpt}</p> : null}
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand group-hover:text-accent-strong transition-colors">
            Read more <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
