import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui";
import { VideoPlayer } from "@/components/video-player";
import { formatPostDate, mediaUrl } from "@/components/post-card";
import { getCachedPostBySlug } from "@/lib/content/posts-cache";
import { listCachedMedia, type MediaEntry } from "@/lib/content/media";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getCachedPostBySlug(slug);
  if (!post) return { title: "News & Events" };
  const media = await listCachedMedia();
  const cover = media.find((m) => m.id === post.coverId);
  return {
    title: post.title,
    description: post.excerpt || `${post.category} update from Sri Gurukula International Residential School, Davangere.`,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.publishedAt,
      images: cover ? [{ url: `/uploads/${cover.file}`, alt: cover.alt || cover.caption || post.title }] : undefined,
    },
  };
}

export default function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 animate-pulse" aria-hidden="true">
          <div className="h-4 w-40 rounded bg-mist" />
          <div className="mt-6 h-10 w-2/3 rounded bg-mist" />
          <div className="mt-10 aspect-[16/9] rounded-sm bg-mist" />
        </div>
      }
    >
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getCachedPostBySlug(slug);
  if (!post) notFound();

  const media = await listCachedMedia();
  const byId = (id: string) => media.find((m) => m.id === id) ?? null;
  const cover = byId(post.coverId);
  const gallery = post.galleryIds.map(byId).filter((m): m is MediaEntry => Boolean(m) && m!.mime.startsWith("image/"));
  const video = byId(post.videoId);
  const pdf = byId(post.pdfId);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: "Sri Gurukula International Residential School" },
    ...(cover ? { image: [`https://srigurukulainternationalresidentialschool.com/uploads/${cover.file}`] } : {}),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://srigurukulainternationalresidentialschool.com/" },
      { "@type": "ListItem", position: 2, name: "News & Events", item: "https://srigurukulainternationalresidentialschool.com/news" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://srigurukulainternationalresidentialschool.com/news/${post.slug}` },
    ],
  };

  return (
    <>
      <section className="bg-brand text-white on-dark">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
          <Link href="/news" className="text-sm text-white/70 hover:text-white transition-colors">
            ← All news &amp; events
          </Link>
          <div className="mt-6">
            <Eyebrow tone="dark">
              {post.category} · {formatPostDate(post.publishedAt)}
            </Eyebrow>
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.1]">{post.title}</h1>
          {post.excerpt ? <p className="mt-5 max-w-2xl text-white/75 leading-relaxed text-[1.05rem]">{post.excerpt}</p> : null}
        </div>
      </section>

      <article className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
          {cover ? (
            <figure className="relative aspect-[16/9] overflow-hidden rounded-sm bg-mist">
              <Image
                src={mediaUrl(cover) ?? cover.file}
                alt={cover.alt || cover.caption || post.title}
                fill
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="object-cover"
                priority
              />
            </figure>
          ) : null}

          <div className="prose-gurukula mt-10 space-y-5 text-[1.05rem] leading-[1.8] text-ink/80">
            {post.body.filter(Boolean).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {gallery.length ? (
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((m) => (
                <figure key={m.id} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-mist">
                  <Image
                    src={mediaUrl(m) ?? m.file}
                    alt={m.alt || m.caption || m.originalName}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
          ) : null}

          {video ? (
            <div className="mt-12">
              <VideoPlayer
                src={mediaUrl(video) ?? ""}
                poster={mediaUrl(cover) ?? "/video/campus-film.jpg"}
                caption={video.caption || `${post.title} — video`}
              />
            </div>
          ) : null}

          {pdf ? (
            <div className="mt-12 flex flex-wrap items-center gap-4 rounded-sm border border-brand/10 bg-mist p-5">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-brand-strong">Document</p>
                <p className="truncate text-xs text-ink/50">{pdf.caption || pdf.originalName}</p>
              </div>
              <a href={mediaUrl(pdf) ?? "#"} download={pdf.originalName} className="btn btn-primary shrink-0">
                Download PDF
              </a>
            </div>
          ) : null}

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
          <div className="mt-14 border-t border-brand/10 pt-8">
            <Link href="/news" className="text-sm font-medium text-brand hover:text-accent-strong transition-colors">
              ← Back to all news &amp; events
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
