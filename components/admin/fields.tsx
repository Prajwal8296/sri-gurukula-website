"use client";

const input =
  "w-full rounded-sm border border-brand/15 bg-white px-3 py-2.5 text-sm text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40";

export function Field({
  label,
  value,
  onChange,
  hint,
  type = "text",
  textarea = false,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  type?: string;
  textarea?: boolean;
  rows?: number;
}) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <label htmlFor={id} className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">
      {label}
      {textarea ? (
        <textarea id={id} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={`${input} mt-1.5 normal-case tracking-normal`} />
      ) : (
        <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} className={`${input} mt-1.5 normal-case tracking-normal`} />
      )}
      {hint ? <span className="mt-1 block text-[11px] normal-case tracking-normal text-ink/40">{hint}</span> : null}
    </label>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  hint,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  hint?: string;
}) {
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <fieldset className="rounded-sm border border-brand/10 p-4">
      <legend className="px-1 text-[11px] font-medium uppercase tracking-wider text-ink/50">{label}</legend>
      {hint ? <p className="mb-2 text-xs text-ink/40">{hint}</p> : null}
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <input
              value={item}
              aria-label={`${label} item ${i + 1}`}
              onChange={(e) => onChange(items.map((it, k) => (k === i ? e.target.value : it)))}
              className={input}
            />
            <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${label} item ${i + 1} up`} className="h-8 w-8 shrink-0 rounded-sm border border-brand/15 text-xs text-brand disabled:opacity-30 hover:bg-mist">
              ↑
            </button>
            <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${label} item ${i + 1} down`} className="h-8 w-8 shrink-0 rounded-sm border border-brand/15 text-xs text-brand disabled:opacity-30 hover:bg-mist">
              ↓
            </button>
            <button type="button" onClick={() => onChange(items.filter((_, k) => k !== i))} aria-label={`Remove ${label} item ${i + 1}`} className="h-8 shrink-0 rounded-sm border border-brand/15 px-2.5 text-xs text-ink/50 hover:border-accent-strong/40 hover:text-accent-strong">
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => onChange([...items, ""])} className="mt-3 inline-flex h-9 items-center rounded-full border border-brand/15 px-4 text-xs text-brand hover:bg-mist">
        + Add item
      </button>
    </fieldset>
  );
}
