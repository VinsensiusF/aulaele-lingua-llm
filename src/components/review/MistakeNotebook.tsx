"use client";

import Link from "next/link";
import { getUnit } from "@/data/curriculum";
import { MISTAKES_KEY, removeMistake, type Mistake } from "@/lib/mistakes";
import { removeCard, SRS_KEY, type Card } from "@/lib/srs";
import { useStored } from "@/lib/store";

function sourceLabel(source: string) {
  const [unitId] = source.split(":");
  const u = getUnit(unitId);
  return u ? { text: `${u.level} · ${u.number}. ${u.title}`, href: `/unit/${unitId}` } : { text: source, href: source === "Conjugator" ? "/conjugate" : "/games" };
}

export default function MistakeNotebook() {
  const mistakes = Object.values(useStored<Record<string, Mistake>>(MISTAKES_KEY, {})).sort((a, b) => b.count - a.count || b.at - a.at);
  const cards = useStored<Record<string, Card>>(SRS_KEY, {});
  if (!mistakes.length) return <p className="text-muted">No mistakes yet. Wrong answers from exercises, the speed quiz and the conjugator drill land here automatically.</p>;
  return (
    <div className="space-y-4">
      <p className="text-muted">{mistakes.length} things to fix. Each one is also a review card; it counts as fixed once you&apos;ve got it right a few times in a row.</p>
      <ul className="space-y-3">
        {mistakes.map((m) => {
          const box = cards[`m:${m.id}`]?.box ?? 0;
          const src = sourceLabel(m.source);
          return (
            <li key={m.id} className="rounded-xl border border-line p-4" data-testid="mistake">
              <div className="flex items-start justify-between gap-3">
                <p lang="es">{m.prompt}</p>
                {box >= 4 ? <span className="shrink-0 rounded-full bg-good/15 px-2 py-0.5 text-xs text-good">fixed</span> : m.count > 1 && <span className="shrink-0 rounded-full bg-bad/15 px-2 py-0.5 text-xs text-bad">×{m.count}</span>}
              </div>
              <p className="mt-1 text-sm">
                <span className="text-good">✓ <b lang="es">{m.answer}</b></span>
                {m.given && <span className="ml-3 text-bad line-through" lang="es">{m.given}</span>}
              </p>
              <div className="mt-2 flex gap-3 text-xs text-muted">
                <Link href={src.href} className="underline">{src.text}</Link>
                <button className="underline" onClick={() => { removeMistake(m.id); removeCard(`m:${m.id}`); }}>Remove</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
