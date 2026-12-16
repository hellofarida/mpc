"use client";

import { useState } from "react";

export type MonthCount = { label: string; count: number };

/** Sightings per month. Hover, focus or tap a bar to see its count. */
export function MonthBars({ months }: { months: MonthCount[] }) {
  const [sel, setSel] = useState<number | null>(null);
  const max = Math.max(1, ...months.map((m) => m.count));
  return (
    <div onMouseLeave={() => setSel(null)}>
      <div className="mt-6 flex h-16 items-end gap-1" role="group" aria-label="Sightings per month over the last 12 months">
        {months.map((m, i) => (
          <button
            key={m.label}
            type="button"
            aria-label={`${m.label}: ${m.count} sightings`}
            onMouseEnter={() => setSel(i)}
            onFocus={() => setSel(i)}
            onBlur={() => setSel(null)}
            onClick={() => setSel((s) => (s === i ? null : i))}
            className="relative flex h-full flex-1 flex-col items-center justify-end outline-none"
          >
            {sel === i && (
              <span className="pointer-events-none absolute -top-6 z-10 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 text-[10px] font-medium text-background">
                {m.label}: {m.count}
              </span>
            )}
            <span
              className={`w-full rounded-t transition-opacity ${sel === null || sel === i ? "bg-primary" : "bg-primary/40"}`}
              style={{ height: `${(100 * m.count) / max}%`, minHeight: m.count ? 2 : 0 }}
            />
          </button>
        ))}
      </div>
      <div className="flex gap-1 text-[10px] text-muted-foreground" aria-hidden="true">
        {months.map((m) => (
          <span key={m.label} className="flex-1 text-center">
            {m.label[0]}
          </span>
        ))}
      </div>
    </div>
  );
}
