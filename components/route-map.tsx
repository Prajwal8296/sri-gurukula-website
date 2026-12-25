"use client";

import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export type RouteData = {
  route: string;
  busNumber: string;
  timing: string;
  stops: string[];
};

function buildPath(stops: string[]): { d: string; points: { x: number; y: number }[] } {
  const all = [
    { x: 50, y: 300 },
    ...stops.filter(Boolean).map((_, i) => ({
      x: 50 + ((660 - 50) / Math.max(stops.filter(Boolean).length, 1)) * (i + 1),
      y: 300 - ((i + 1) % 2 === 0 ? 120 : 60) - i * 18,
    })),
    { x: 745, y: 62 },
  ];
  const d =
    `M ${all[0].x} ${all[0].y} ` +
    all
      .slice(1)
      .map((p, i) => {
        const prev = all[i];
        const mx = (prev.x + p.x) / 2;
        return `Q ${mx} ${prev.y} ${p.x} ${p.y}`;
      })
      .join(" ");
  return { d, points: all };
}

export function RouteMap({ route }: { route: RouteData }) {
  const [playing, setPlaying] = useState(false);
  const [runId, setRunId] = useState(0);
  const reduce = useReducedMotion();
  const pathId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const busRef = useRef<SVGGElement>(null);

  const stops = route.stops.filter(Boolean);
  const { d, points } = buildPath(stops);
  const schoolPoint = points[points.length - 1];
  const duration = Math.max(4, stops.length * 2);

  function play() {
    if (playing) return;
    setRunId((n) => n + 1);
    setPlaying(true);
  }

  return (
    <article className="overflow-hidden rounded-sm border border-brand/10 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-brand/10 px-5 py-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 16v4M4 16h16M4 16l1.5-6A2 2 0 0 1 7.4 8.5h9.2a2 2 0 0 1 1.9 1.5L20 16" />
            <circle cx="7.5" cy="17.5" r="1.6" fill="currentColor" stroke="none" />
            <circle cx="16.5" cy="17.5" r="1.6" fill="currentColor" stroke="none" />
            <path d="M3 16v3M21 16v3" />
          </svg>
          {route.busNumber || "Bus"}
        </span>
        <h3 className="font-display text-xl text-brand-strong">{route.route}</h3>
        {route.timing ? <span className="ml-auto text-xs uppercase tracking-wider text-accent-strong">{route.timing}</span> : null}
      </div>

      <svg viewBox="0 0 800 360" className="block w-full bg-mist/60" role="img" aria-label={`Schematic map of ${route.route}: ${stops.join(", ")} to the school`}>
        <path id={pathId} d={d} fill="none" stroke="#e9b44c" strokeWidth="7" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="10 14" strokeLinecap="round" opacity="0.85" />

        {/* start label */}
        <text x={points[0].x} y={points[0].y + 30} textAnchor="middle" fontSize="13" fontWeight="600" fill="#4c1220">
          Start
        </text>

        {/* stops */}
        {points.slice(1, -1).map((p, i) => (
          <g key={`${stops[i]}-${i}`}>
            <circle cx={p.x} cy={p.y} r="9" fill="#6e1d2e" stroke="#ffffff" strokeWidth="3" />
            <text
              x={p.x}
              y={i % 2 === 0 ? p.y - 20 : p.y + 32}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill="#1a1512"
            >
              {stops[i]}
            </text>
          </g>
        ))}

        {/* school destination */}
        <g>
          <circle cx={schoolPoint.x} cy={schoolPoint.y} r="13" fill="#e8541d" stroke="#ffffff" strokeWidth="3" />
          <text x={schoolPoint.x} y={schoolPoint.y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
            ★
          </text>
          <text x={schoolPoint.x} y={schoolPoint.y - 24} textAnchor="middle" fontSize="14" fontWeight="700" fill="#4c1220">
            School
          </text>
        </g>

        {/* bus */}
        <g
          ref={busRef}
          onClick={play}
          style={{ cursor: "pointer" }}
          transform={playing && reduce ? `translate(${schoolPoint.x} ${schoolPoint.y})` : undefined}
        >
          {playing && !reduce ? (
            <animateMotion key={`m-${runId}`} dur={`${duration}s`} repeatCount="indefinite" rotate="auto">
              <mpath href={`#${pathId}`} />
            </animateMotion>
          ) : null}
          <title>{route.busNumber ? `${route.busNumber} — click to run the route` : "School bus — click to run the route"}</title>
          <rect x="-19" y="-11" width="38" height="22" rx="6" fill="#e8541d" stroke="#9a3412" strokeWidth="1.5" />
          <rect x="-13" y="-6" width="8" height="6" rx="1" fill="#ffffff" opacity="0.9" />
          <rect x="-2" y="-6" width="8" height="6" rx="1" fill="#ffffff" opacity="0.9" />
          <rect x="9" y="-6" width="6" height="6" rx="1" fill="#ffffff" opacity="0.9" />
          <circle cx="-10" cy="11" r="4" fill="#1a1512" />
          <circle cx="10" cy="11" r="4" fill="#1a1512" />
          <text x="0" y="-16" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4c1220">
            {route.busNumber || "BUS"}
          </text>
        </g>
      </svg>

      <div className="flex flex-wrap items-center gap-3 px-5 py-4">
        <motion.button
          type="button"
          onClick={play}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          className="btn btn-primary min-h-11 px-5 text-sm"
          aria-label={`Run ${route.busNumber || "the bus"} along ${route.route}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          {playing ? "Restart journey" : "Run the route"}
        </motion.button>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/55" aria-label="Stops in order">
          <li className="font-medium text-ink/70">Start</li>
          {stops.map((s, i) => (
            <li key={`${s}-${i}`} className="flex items-center gap-2">
              <span aria-hidden="true">→</span> {s}
            </li>
          ))}
          <li className="flex items-center gap-2 font-medium text-brand-strong">
            <span aria-hidden="true">→</span> School ★
          </li>
        </ol>
      </div>
    </article>
  );
}
