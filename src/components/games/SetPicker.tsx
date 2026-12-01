"use client";

import { sortsFor, type SortSet } from "@/data/sorts";

export default function SetPicker({ level, onPick, hint }: { level: "A1" | "all"; onPick: (s: SortSet) => void; hint: string }) {
  return (
    <div className="space-y-4">
      <p className="text-muted">{hint} Choose a topic:</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {sortsFor(level).map((s) => (
          <li key={s.id}>
            <button onClick={() => onPick(s)} className="w-full rounded-xl border border-line p-4 text-left hover:border-accent">
              <div className="font-semibold">{s.title}</div>
              <div lang="es" className="text-sm text-muted">{s.groups.map((g) => g.name).join(" · ")} <span className="text-xs text-accent">{s.level}</span></div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
