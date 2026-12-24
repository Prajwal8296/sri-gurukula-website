import { Suspense } from "react";
import Link from "next/link";
import { CtaBand, PageIntro } from "@/components/ui";
import { PostCard } from "@/components/post-card";
import { listCachedPosts } from "@/lib/content/posts-cache";
import { POST_CATEGORIES, type PostCategory } from "@/lib/content/post-schema";
import { listCachedMedia } from "@/lib/content/media";

export const metadata = {
  title: "News & Events",
  description:
    "Events, announcements and achievements from Sri Gurukula International Residential School, Davangere.",
};

async function NewsContent({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [posts, media] = await Promise.all([listCachedPosts(), listCachedMedia()]);
  const { category } = await searchParams;
  const active =
    category && (POST_CATEGORIES as readonly string[]).includes(category)
      ? (category as PostCategory)
      : null;
  const shown = active ? posts.filter((p) => p.category === active) : posts;

  return (
    <>
      <nav className="flex flex-wrap items-center gap-2" aria-label="Filter posts by category">
        <Link
          href="/news"
          aria-current={active === null ? "page" : undefined}
          className={`inline-flex h-10 items-center rounded-full px-5 text-sm transition-colors ${
            active === null ? "bg-brand text-white" : "border border-brand/15 text-brand hover:bg-mist"
          }`}
        >
          All <span className="ml-2 text-xs opacity-70" aria-hidden="true">{posts.length}</span>
        </Link>
        {POST_CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/news?category=${encodeURIComponent(c)}`}
            aria-current={active === c ? "page" : undefined}
            className={`inline-flex h-10 items-center rounded-full px-5 text-sm transition-colors ${
              active === c ? "bg-brand text-white" : "border border-brand/15 text-brand hover:bg-mist"
            }`}
          >
            {c} <span className="ml-2 text-xs opacity-70" aria-hidden="true">{posts.filter((p) => p.category === c).length}</span>
          </Link>
        ))}
      </nav>

      {shown.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((post) => (
            <PostCard key={post.id} post={post} media={media} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-sm border border-dashed border-brand/20 bg-mist p-10 text-center">
          <h2 className="font-display text-2xl text-brand-strong">No posts here yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
            New events and announcements will appear here as the school publishes them. Meanwhile, explore the
            campus through the gallery or book a visit.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/gallery" className="btn btn-outline">View gallery</Link>
            <Link href="/admissions" className="btn btn-primary">Admission enquiry</Link>
          </div>
        </div>
      )}
    </>
  );
}

export default function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return (
    <>
      <PageIntro
        eyebrow="News & events"
        title="Life at Gurukula, as it happens."
        lede="Annual days, sports meets, celebrations and announcements, with photos and videos from the campus."
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
          <Suspense
            fallback={
              <div aria-hidden="true" className="animate-pulse">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} className="h-10 w-24 rounded-full bg-mist" />
                  ))}
                </div>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="aspect-[4/5] rounded-sm bg-mist" />
                  ))}
                </div>
              </div>
            }
          >
            <NewsContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
