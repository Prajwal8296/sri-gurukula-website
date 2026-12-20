"use client";

import { useMemo, useState } from "react";
import { school } from "@/lib/site";

const inputClass =
  "w-full rounded-sm border border-brand/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand/40 transition";

const emptyForm = {
  parent: "",
  student: "",
  grade: "",
  phone: "",
  email: "",
  mode: "Day school",
  message: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const { mailto, plain } = useMemo(() => {
    const subject = `Admission enquiry${form.student ? ` for ${form.student}` : ""}${form.grade ? ` (Class ${form.grade})` : ""}`;
    const body = [
      `Parent / guardian: ${form.parent}`,
      `Student name: ${form.student}`,
      `Class applied for: ${form.grade}`,
      `Preferred mode: ${form.mode}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      "",
      form.message,
    ].join("\n");
    return {
      mailto: `mailto:${school.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      plain: `To: ${school.email}\nSubject: ${subject}\n\n${body}`,
    };
  }, [form]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const area = document.getElementById("enquiry-copy") as HTMLTextAreaElement | null;
      area?.select();
    }
  };

  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        // Try to hand off to the visitor's mail app; the panel below covers the case where none exists.
        window.location.href = mailto;
      }}
    >
      <div>
        <label htmlFor="f-parent" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Parent / guardian name
        </label>
        <input id="f-parent" required value={form.parent} onChange={set("parent")} className={inputClass} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="f-student" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Student name
        </label>
        <input id="f-student" required value={form.student} onChange={set("student")} className={inputClass} />
      </div>
      <div>
        <label htmlFor="f-grade" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Class applying for
        </label>
        <select id="f-grade" required value={form.grade} onChange={set("grade")} className={inputClass}>
          <option value="" disabled>
            Select a class
          </option>
          {["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"].map((g) => (
            <option key={g} value={g}>
              Class {g}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-mode" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Day or residential
        </label>
        <select id="f-mode" value={form.mode} onChange={set("mode")} className={inputClass}>
          <option>Day school</option>
          <option>Residential (hostel)</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="f-phone" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Phone
        </label>
        <input id="f-phone" type="tel" required value={form.phone} onChange={set("phone")} className={inputClass} autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="f-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Email
        </label>
        <input id="f-email" type="email" value={form.email} onChange={set("email")} className={inputClass} autoComplete="email" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-msg" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
          Anything we should know?
        </label>
        <textarea id="f-msg" rows={4} value={form.message} onChange={set("message")} className={inputClass} />
      </div>

      {sent ? (
        <div role="status" aria-live="polite" className="sm:col-span-2 rounded-sm border border-brand/15 bg-white p-5">
          <p className="font-medium text-brand-strong">Your enquiry is ready to send.</p>
          <p className="mt-1 text-sm text-ink/65 leading-relaxed">
            We tried to open your email app with the details filled in. If nothing happened, use one of these:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={mailto}
              className="inline-flex h-11 items-center rounded-full bg-accent-strong px-5 text-sm font-medium text-white hover:bg-accent-deep transition-colors"
            >
              Open email app
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-11 items-center rounded-full border border-brand/20 px-5 text-sm font-medium text-brand hover:bg-mist transition-colors"
            >
              {copied ? "Copied ✓" : "Copy enquiry text"}
            </button>
            <a
              href={`tel:${school.phones[0].replace(/\s/g, "")}`}
              className="inline-flex h-11 items-center rounded-full border border-brand/20 px-5 text-sm font-medium text-brand hover:bg-mist transition-colors"
            >
              Call {school.phones[0]}
            </a>
          </div>
          <label htmlFor="enquiry-copy" className="mt-4 block text-xs font-medium uppercase tracking-wider text-ink/50">
            Your message
          </label>
          <textarea id="enquiry-copy" readOnly value={plain} rows={6} className={`${inputClass} mt-1.5 font-mono text-xs`} />
        </div>
      ) : (
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center rounded-full bg-accent-strong px-7 text-sm font-medium text-white hover:bg-accent-deep transition-colors"
          >
            Send enquiry
          </button>
          <p className="text-xs text-ink/50 max-w-sm">
            Sends to {school.email}. Prefer to talk? Call {school.phones[0]}.
          </p>
        </div>
      )}
    </form>
  );
}
