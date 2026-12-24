"use client";

import { useEffect, useState } from "react";
import { POST_CATEGORIES, type Post } from "@/lib/content/post-schema";
import type { MediaEntry } from "@/lib/content/media";
import { Field, StringListEditor } from "./fields";

type Draft = {
  title: string;
  excerpt: string;
  category: Post["category"];
  status: Post["status"];
  publishedAt: string;
  body: string[];
  coverId: string;
  galleryIds: string[];
  videoId: string;
  pdfId: string;
};

const emptyDraft = (): Draft => ({
  title: "",
  excerpt: "",
  category: "News",
  status: "draft",
  publishedAt: new Date().toISOString().slice(0, 10),
  body: [""],
  coverId: "",
  galleryIds: [],
  videoId: "",
  pdfId: "",
});

const input =
  "w-full rounded-sm border border-brand/15 bg-white px-3 py-2.5 text-sm text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40";

export function PostsManager({ initial }: { initial: Post[] }) {
  const [posts, setPosts] = useState(initial);
  const [media, setMedia] = useState<MediaEntry[]>([]);
  const [editing, setEditing] = useState<string | null>(null); // post id, "new", or null
  const [draft, setDraft] = useState<Draft>(emptyDraft());
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => (r.ok ? r.json() : { media: [] }))
      .then((d) => setMedia(d.media ?? []))
      .catch(() => {});
  }, [posts.length]);

  const images = media.filter((m) => m.mime.startsWith("image/"));
  const videos = media.filter((m) => m.mime.startsWith("video/"));
  const pdfs = media.filter((m) => m.mime === "application/pdf");

  function startNew() {
    setDraft(emptyDraft());
    setEditing("new");
    setErrors([]);
  }

  function startEdit(post: Post) {
    setDraft({
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      status: post.status,
      publishedAt: post.publishedAt,
      body: post.body.length ? post.body : [""],
      coverId: post.coverId,
      galleryIds: post.galleryIds,
      videoId: post.videoId,
      pdfId: post.pdfId,
    });
    setEditing(post.id);
    setErrors([]);
  }

  async function save() {
    setErrors([]);
    setStatus("Saving…");
    const isCreate = editing === "new";
    const res = await fetch(isCreate ? "/api/admin/posts" : `/api/admin/posts/${editing}`, {
      method: isCreate ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setStatus(null);
      setErrors(data.errors ?? [data.error ?? "Save failed"]);
      return;
    }
    const saved: Post = data.post;
    setPosts((list) =>
      isCreate ? [saved, ...list] : list.map((p) => (p.id === saved.id ? saved : p))
    );
    setEditing(null);
    setStatus(isCreate ? "Post created" : "Post saved");
    setTimeout(() => setStatus(null), 2500);
  }

  async function togglePublish(post: Post) {
    const next = post.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/admin/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      const { post: updated } = await res.json();
      setPosts((list) => list.map((p) => (p.id === updated.id ? updated : p)));
    }
  }

  async function remove(id: string) {
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (res.ok) setPosts((list) => list.filter((p) => p.id !== id));
    setConfirmingDelete(null);
  }

  const selectLabel = "block text-[11px] font-medium uppercase tracking-wider text-ink/50";
  const mediaOption = (m: MediaEntry) => m.caption || m.originalName;

  return (
    <div>
      <div aria-live="polite">
        {status ? <p role="status" className="mb-4 rounded-sm bg-forest px-4 py-2.5 text-sm text-white">{status}</p> : null}
      </div>

      {!editing ? (
        <>
          <button type="button" onClick={startNew} className="btn btn-primary">
            + New post
          </button>
          {posts.length ? (
            <ul className="mt-6 divide-y divide-brand/10 rounded-sm border border-brand/10 bg-white">
              {posts.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-brand-strong">{p.title}</p>
                    <p className="text-xs text-ink/45">
                      {p.category} · {p.publishedAt} · {p.status === "published" ? "Published" : "Draft"}
                    </p>
                  </div>
                  <button type="button" onClick={() => togglePublish(p)} className="btn btn-outline min-h-9 px-4 text-xs">
                    {p.status === "published" ? "Unpublish" : "Publish"}
                  </button>
                  <button type="button" onClick={() => startEdit(p)} className="btn btn-outline min-h-9 px-4 text-xs">
                    Edit
                  </button>
                  {confirmingDelete === p.id ? (
                    <>
                      <button type="button" onClick={() => remove(p.id)} className="btn btn-primary min-h-9 px-4 text-xs">
                        Confirm delete
                      </button>
                      <button type="button" onClick={() => setConfirmingDelete(null)} className="btn btn-outline min-h-9 px-4 text-xs">
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button type="button" onClick={() => setConfirmingDelete(p.id)} className="btn btn-outline min-h-9 px-4 text-xs">
                      Delete
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 rounded-sm border border-dashed border-brand/20 p-8 text-center text-sm text-ink/50">
              No posts yet. Create the first news post or event update.
            </p>
          )}
        </>
      ) : (
        <div className="space-y-5 rounded-sm border border-brand/10 bg-white p-5 sm:p-6">
          <h2 className="font-display text-xl text-brand-strong">{editing === "new" ? "New post" : "Edit post"}</h2>

          {errors.length ? (
            <ul role="alert" className="space-y-1 rounded-sm border border-accent-strong/30 bg-accent-strong/5 px-4 py-3 text-sm text-accent-strong">
              {errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          ) : null}

          <Field label="Title" value={draft.title} onChange={(title) => setDraft({ ...draft, title })} />
          <div className="grid gap-4 sm:grid-cols-3">
            <label className={selectLabel}>
              Category
              <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as Post["category"] })} className={`${input} mt-1.5`}>
                {POST_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className={selectLabel}>
              Status
              <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as Post["status"] })} className={`${input} mt-1.5`}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
            <label className={selectLabel}>
              Date
              <input type="date" value={draft.publishedAt} onChange={(e) => setDraft({ ...draft, publishedAt: e.target.value })} className={`${input} mt-1.5`} />
            </label>
          </div>

          <Field label="Short summary" textarea rows={2} value={draft.excerpt} onChange={(excerpt) => setDraft({ ...draft, excerpt })} hint="Shown on the news list card." />
          <StringListEditor label="Paragraphs" items={draft.body} onChange={(body) => setDraft({ ...draft, body })} hint="One box per paragraph of the story." />

          <div className="grid gap-4 sm:grid-cols-3">
            <label className={selectLabel}>
              Cover photo
              <select value={draft.coverId} onChange={(e) => setDraft({ ...draft, coverId: e.target.value })} className={`${input} mt-1.5`}>
                <option value="">None</option>
                {images.map((m) => (
                  <option key={m.id} value={m.id}>{mediaOption(m)}</option>
                ))}
              </select>
            </label>
            <label className={selectLabel}>
              Video
              <select value={draft.videoId} onChange={(e) => setDraft({ ...draft, videoId: e.target.value })} className={`${input} mt-1.5`}>
                <option value="">None</option>
                {videos.map((m) => (
                  <option key={m.id} value={m.id}>{mediaOption(m)}</option>
                ))}
              </select>
            </label>
            <label className={selectLabel}>
              PDF attachment
              <select value={draft.pdfId} onChange={(e) => setDraft({ ...draft, pdfId: e.target.value })} className={`${input} mt-1.5`}>
                <option value="">None</option>
                {pdfs.map((m) => (
                  <option key={m.id} value={m.id}>{mediaOption(m)}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="text-xs text-ink/45">
            Upload photos, videos or PDFs first in the Media library, then pick them here.
          </p>

          <fieldset className="rounded-sm border border-brand/10 p-4">
            <legend className="px-1 text-[11px] font-medium uppercase tracking-wider text-ink/50">Gallery photos</legend>
            {images.length ? (
              <ul className="grid max-h-56 gap-1.5 overflow-y-auto sm:grid-cols-2">
                {images.map((m) => (
                  <li key={m.id}>
                    <label className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-ink/70 hover:bg-mist">
                      <input
                        type="checkbox"
                        checked={draft.galleryIds.includes(m.id)}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            galleryIds: e.target.checked
                              ? [...draft.galleryIds, m.id]
                              : draft.galleryIds.filter((id) => id !== m.id),
                          })
                        }
                      />
                      <span className="truncate">{mediaOption(m)}</span>
                    </label>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink/45">No images in the media library yet.</p>
            )}
          </fieldset>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={save} disabled={status === "Saving…"} className="btn btn-primary">
              {status === "Saving…" ? "Saving…" : "Save post"}
            </button>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
