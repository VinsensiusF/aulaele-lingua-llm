"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { UNITS } from "@/data/curriculum";
import { getProgress, type ProgressMap } from "@/lib/progress";
import { getPlacement } from "@/lib/placement-store";

export default function CourseMap({ available }: { available: string[] }) {
  const [progress, setProgress] = useState<ProgressMap>({});
  const [start, setStart] = useState<string | null>(null);

  useEffect(() => {
    const load = () => {
      setProgress(getProgress());
      setStart(getPlacement()?.unitId ?? null);
    };
    load();
    window.addEventListener("st-progress", load);
    return () => window.removeEventListener("st-progress", load);
  }, []);

  function pct(unitId: string) {
    const scores = Object.entries(progress).filter(([k]) => k.startsWith(`${unitId}:`)).map(([, v]) => v);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  }

  return (
    <div className="space-y-10">
      {(["A1", "A2"] as const).map((level) => (
        <section key={level}>
          <h3 className="mb-3 text-lg font-semibold">Level {level}</h3>
          <ol className="grid gap-3 sm:grid-cols-2">
            {UNITS.filter((u) => u.level === level).map((u) => {
              const open = available.includes(u.id);
              const p = pct(u.id);
              const inner = (
                <>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs text-muted">Unit {u.number}</span>
                    <span className="flex gap-2">
                      {start === u.id && <span className="rounded-full bg-accent px-2 text-xs font-semibold text-on-accent">Start here</span>}
                      {open ? (p !== null && <span className="text-xs font-semibold text-good">{p}%</span>) : <span className="text-xs text-muted">Coming soon</span>}
                    </span>
                  </div>
                  <div lang="es" className="font-semibold">{u.title}</div>
                  <div className="text-sm text-muted">{u.canDo.join(" · ")}</div>
                </>
              );
              return (
                <li key={u.id}>
                  {open ? (
                    <Link href={`/unit/${u.id}`} className="block h-full rounded-xl border border-line p-4 hover:border-accent">{inner}</Link>
                  ) : (
                    <div className="h-full rounded-xl border border-dashed border-line p-4 opacity-60">{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
