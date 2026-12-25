"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Content } from "@/lib/content/schema";
import type { MediaEntry } from "@/lib/content/media";
import { Field, StringListEditor } from "./fields";
import { Repeatable } from "./repeatable";

type SectionKey = keyof Content;

export function ContentEditor({ initial }: { initial: Content }) {
  const [content, setContent] = useState(initial);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [media, setMedia] = useState<MediaEntry[]>([]);

  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => (r.ok ? r.json() : { media: [] }))
      .then((d) => setMedia(d.media ?? []))
      .catch(() => {});
  }, []);

  const set = <K extends SectionKey>(key: K, value: Content[K]) =>
    setContent((c) => ({ ...c, [key]: value }));

  async function save(section: SectionKey) {
    setErrors([]);
    setStatus("Saving…");
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [section]: content[section] }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setContent(data.content);
      setStatus(`${section} saved and the website updated`);
      setTimeout(() => setStatus(null), 3000);
    } else {
      setStatus(null);
      setErrors(data.errors ?? [data.error ?? "Save failed"]);
    }
  }

  const videoOptions = media.filter((m) => m.mime.startsWith("video/"));
  const photoSelect = (value: string, onChange: (v: string) => void, label: string) => (
    <label className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-sm border border-brand/15 bg-white px-3 py-2.5 text-sm normal-case tracking-normal text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
      >
        <option value="">No photo</option>
        {media.filter((m) => m.mime.startsWith("image/")).map((m) => (
          <option key={m.id} value={m.id}>{m.caption || m.originalName}</option>
        ))}
      </select>
    </label>
  );


  const section = (id: SectionKey, title: string, children: ReactNode) => (
    <details key={id} className="group rounded-sm border border-brand/10 bg-white" open={id === "school"}>
      <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display text-xl text-brand-strong marker:content-none [&::-webkit-details-marker]:hidden">
        {title}
        <span className="text-xs font-sans font-normal text-ink/40 group-open:hidden">Expand</span>
        <span className="hidden text-xs font-sans font-normal text-ink/40 group-open:inline">Collapse</span>
      </summary>
      <div className="space-y-4 border-t border-brand/10 p-5">
        {children}
        <button
          type="button"
          onClick={() => save(id)}
          className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-medium text-white transition-colors hover:bg-brand-strong"
        >
          Save this section
        </button>
      </div>
    </details>
  );

  return (
    <div className="space-y-4">
      <div aria-live="polite">
        {status ? <p role="status" className="rounded-sm bg-forest px-4 py-2.5 text-sm text-white">{status}</p> : null}
        {errors.length ? (
          <ul role="alert" className="space-y-1 rounded-sm border border-accent-strong/30 bg-accent-strong/5 px-4 py-3 text-sm text-accent-strong">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        ) : null}
      </div>

      {section("school", "Contact & address", (
        <>
          <Field label="Address" value={content.school.address} onChange={(v) => set("school", { ...content.school, address: v })} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City" value={content.school.city} onChange={(v) => set("school", { ...content.school, city: v })} />
            <Field label="State" value={content.school.state} onChange={(v) => set("school", { ...content.school, state: v })} />
          </div>
          <Field label="Email" type="email" value={content.school.email} onChange={(v) => set("school", { ...content.school, email: v })} />
          <StringListEditor label="Phone numbers" items={content.school.phones} onChange={(phones) => set("school", { ...content.school, phones })} />
          <Field label="WhatsApp number" value={content.school.whatsapp ?? ""} onChange={(whatsapp) => set("school", { ...content.school, whatsapp })} hint="Used by the floating WhatsApp button. Leave blank to hide it." />
        </>
      ))}

      {section("hero", "Home hero", (
        <>
          <Field label="Headline" value={content.hero.headline} onChange={(v) => set("hero", { ...content.hero, headline: v })} />
          <Field label="Intro text" textarea value={content.hero.lede} onChange={(v) => set("hero", { ...content.hero, lede: v })} />
        </>
      ))}

      {section("films", "Films", (
        <div className="grid gap-4 sm:grid-cols-2">
          {(["campus", "admission"] as const).map((slot) => (
            <label key={slot} className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">
              {slot === "campus" ? "Campus film (Home)" : "Admission film (About)"}
              <select
                value={content.films[slot]}
                onChange={(e) => set("films", { ...content.films, [slot]: e.target.value })}
                className="mt-1.5 w-full rounded-sm border border-brand/15 bg-white px-3 py-2.5 text-sm normal-case tracking-normal text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
              >
                <option value="">Built-in film</option>
                {videoOptions.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.caption || m.originalName}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      ))}

      {section("about", "About page", (
        <>
          <Field label="Story title" value={content.about.storyTitle} onChange={(v) => set("about", { ...content.about, storyTitle: v })} />
          <StringListEditor label="Story paragraphs" items={content.about.storyBody} onChange={(storyBody) => set("about", { ...content.about, storyBody })} />
          <Field label="Vision" textarea value={content.about.vision} onChange={(v) => set("about", { ...content.about, vision: v })} />
          <StringListEditor label="Mission points" items={content.about.mission} onChange={(mission) => set("about", { ...content.about, mission })} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Chairman name" value={content.about.chairmanName} onChange={(v) => set("about", { ...content.about, chairmanName: v })} />
            <Field label="Chairman role" value={content.about.chairmanRole} onChange={(v) => set("about", { ...content.about, chairmanRole: v })} />
          </div>
          <StringListEditor label="Chairman message paragraphs" items={content.about.chairmanMessage} onChange={(chairmanMessage) => set("about", { ...content.about, chairmanMessage })} />
        </>
      ))}

      {section("values", "Value system", (
        <Repeatable
          label="Values"
          items={content.values}
          onChange={(values) => set("values", values)}
          makeItem={() => ({ name: "NEW VALUE", meaning: "", summary: "", practice: [""], outcome: "" })}
          renderItem={(v, update) => (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Name" value={v.name} onChange={(name) => update({ name })} />
                <Field label="Meaning" value={v.meaning} onChange={(meaning) => update({ meaning })} />
              </div>
              <Field label="Summary" textarea value={v.summary} onChange={(summary) => update({ summary })} />
              <StringListEditor label="In practice" items={v.practice} onChange={(practice) => update({ practice })} />
              <Field label="Outcome" textarea rows={2} value={v.outcome} onChange={(outcome) => update({ outcome })} />
            </div>
          )}
        />
      ))}

      {section("programs", "Programmes", (
        <Repeatable
          label="Programmes"
          items={content.programs}
          onChange={(programs) => set("programs", programs)}
          makeItem={() => ({ name: "New programme", grades: "", detail: "", icon: "/images/icon-course.png", href: "" })}
          renderItem={(p, update) => (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Name" value={p.name} onChange={(name) => update({ name })} />
                <Field label="Grades / subtitle" value={p.grades} onChange={(grades) => update({ grades })} />
              </div>
              <Field label="Detail" textarea value={p.detail} onChange={(detail) => update({ detail })} />
              <Field label="Icon path" value={p.icon} onChange={(icon) => update({ icon })} hint="e.g. /images/icon-course.png" />
              <Field label="Link" value={p.href ?? ""} onChange={(href) => update({ href })} hint="Where “Explore” goes, e.g. /academics#curriculum" />
            </div>
          )}
        />
      ))}

      {section("sports", "Sports", (
        <StringListEditor label="Sports offered" items={content.sports} onChange={(sports) => set("sports", sports)} />
      ))}

      {section("facilities", "Facilities", (
        <Repeatable
          label="Facilities"
          items={content.facilities}
          onChange={(facilities) => set("facilities", facilities)}
          makeItem={() => ({ name: "New facility", icon: "/images/icon-learning.png" })}
          renderItem={(f, update) => (
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" value={f.name} onChange={(name) => update({ name })} />
              <Field label="Icon path" value={f.icon} onChange={(icon) => update({ icon })} />
            </div>
          )}
        />
      ))}

      {section("hostelGroups", "Hostel facilities", (
        <Repeatable
          label="Hostel groups"
          items={content.hostelGroups}
          onChange={(hostelGroups) => set("hostelGroups", hostelGroups)}
          makeItem={() => ({ title: "New group", points: [""] })}
          renderItem={(g, update) => (
            <div className="space-y-3">
              <Field label="Title" value={g.title} onChange={(title) => update({ title })} />
              <StringListEditor label="Points" items={g.points} onChange={(points) => update({ points })} />
            </div>
          )}
        />
      ))}

      {section("results", "Results & toppers", (
        <Repeatable
          label="Results"
          items={content.results}
          onChange={(results) => set("results", results)}
          makeItem={() => ({ student: "", achievement: "", detail: "", year: "", photoId: "" })}
          renderItem={(r, update) => (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Student name" value={r.student} onChange={(student) => update({ student })} />
                <Field label="Achievement" value={r.achievement} onChange={(achievement) => update({ achievement })} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Detail (exam / score)" value={r.detail} onChange={(detail) => update({ detail })} />
                <Field label="Year" value={r.year} onChange={(year) => update({ year })} />
              </div>
              {photoSelect(r.photoId, (photoId) => update({ photoId }), "Photo")}
            </div>
          )}
        />
      ))}

      {section("alumni", "Alumni", (
        <Repeatable
          label="Alumni"
          items={content.alumni}
          onChange={(alumni) => set("alumni", alumni)}
          makeItem={() => ({ name: "", batch: "", note: "", photoId: "" })}
          renderItem={(a, update) => (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Name" value={a.name} onChange={(name) => update({ name })} />
                <Field label="Batch / year" value={a.batch} onChange={(batch) => update({ batch })} />
              </div>
              <Field label="Note" textarea rows={2} value={a.note} onChange={(note) => update({ note })} />
              {photoSelect(a.photoId, (photoId) => update({ photoId }), "Photo")}
            </div>
          )}
        />
      ))}

      {section("transportRoutes", "Transport routes", (
        <Repeatable
          label="Transport routes"
          items={content.transportRoutes}
          onChange={(transportRoutes) => set("transportRoutes", transportRoutes)}
          makeItem={() => ({ route: "", busNumber: "", timing: "", stops: [""] })}
          renderItem={(r, update) => (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Route name" value={r.route} onChange={(route) => update({ route })} />
                <Field label="Bus number" value={r.busNumber ?? ""} onChange={(busNumber) => update({ busNumber })} />
                <Field label="Timing" value={r.timing} onChange={(timing) => update({ timing })} />
              </div>
              <StringListEditor label="Pickup stops" items={r.stops} onChange={(stops) => update({ stops })} />
            </div>
          )}
        />
      ))}
    </div>
  );
}
