"use client";

import { useState } from "react";
import type { VocabItem } from "@/lib/types";
import { speak } from "@/lib/speech";
import { saveScore } from "@/lib/progress";
import { addCards, vocabCards } from "@/lib/srs";

export default function Vocab({ items, unitId }: { items: VocabItem[]; unitId: string }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const [added, setAdded] = useState<number | null>(null);
  const card = items[i];

  function next(knewIt: boolean) {
    const k = new Set(known);
    if (knewIt) k.add(i); else k.delete(i);
    setKnown(k);
    setFlipped(false);
    if (i + 1 < items.length) setI(i + 1);
    else saveScore(unitId, "vocab", Math.round((k.size / items.length) * 100));
    if (i + 1 >= items.length) setI(0);
  }

  return (
    <div className="space-y-6">
      <div className="text-sm text-muted">Card {i + 1} of {items.length} · {known.size} known</div>
      <button onClick={() => setFlipped(!flipped)} className="flex h-48 w-full flex-col items-center justify-center rounded-2xl border border-line bg-soft p-6 text-center">
        {!flipped ? (
          <span className="text-2xl font-semibold">{card.en}</span>
        ) : (
          <>
            <span lang="es" className="text-2xl font-semibold">{card.es}</span>
            {card.example && <span lang="es" className="mt-2 text-muted">{card.example}</span>}
          </>
        )}
        <span className="mt-4 text-xs text-muted">{flipped ? "" : "Say it in Spanish, then tap to check"}</span>
      </button>
      <div className="flex flex-wrap gap-3">
        <button className="btn-secondary" onClick={() => speak(card.example ?? card.es)}>Listen</button>
        <button className="btn-secondary" onClick={() => next(false)}>Still learning</button>
        <button className="btn-primary" onClick={() => next(true)}>I knew it</button>
      </div>
      <div className="text-sm">
        {added === null ? (
          <button className="underline" onClick={() => setAdded(addCards(vocabCards(unitId, items)))}>Add these {items.length} words to my review deck</button>
        ) : (
          <span className="text-muted">{added ? `Added ${added} words. They'll come up in Review.` : "These words are already in your review deck."}</span>
        )}
      </div>
      <details>
        <summary className="cursor-pointer text-sm font-semibold">Full list</summary>
        <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">{items.map((v) => <li key={v.es}><b lang="es">{v.es}</b>: {v.en}</li>)}</ul>
      </details>
    </div>
  );
}
