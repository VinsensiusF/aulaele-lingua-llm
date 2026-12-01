"use client";

import { useEffect, useState } from "react";
import { shuffled, vocabPool } from "@/lib/game-pool";
import { speak } from "@/lib/speech";
import GameEnd from "./GameEnd";

const PAIRS = 6;
type Card = { id: number; pair: number; text: string; lang: "es" | "en" };

export default function MemoryMatch({ unitIds, onExit }: { unitIds: string[]; onExit: () => void }) {
  const [round, setRound] = useState(0);
  return <Round key={round} unitIds={unitIds} onAgain={() => setRound(round + 1)} onExit={onExit} />;
}

function Round({ unitIds, onAgain, onExit }: { unitIds: string[]; onAgain: () => void; onExit: () => void }) {
  const [cards] = useState<Card[]>(() => {
    const words = shuffled(vocabPool(unitIds).filter((v) => v.es.length <= 24 && v.en.length <= 28)).slice(0, PAIRS);
    return shuffled(words.flatMap((v, p) => [{ id: p * 2, pair: p, text: v.es, lang: "es" as const }, { id: p * 2 + 1, pair: p, text: v.en, lang: "en" as const }]));
  });
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [start] = useState(() => Date.now());
  const [seconds, setSeconds] = useState(0);
  const done = cards.length > 0 && matched.size === cards.length / 2;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setSeconds(Math.round((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(t);
  }, [done, start]);

  function flip(c: Card) {
    if (open.length === 2 || open.includes(c.id) || matched.has(c.pair)) return;
    if (c.lang === "es") speak(c.text);
    const next = [...open, c.id];
    setOpen(next);
    if (next.length === 2) {
      setMoves(moves + 1);
      const [a, b] = next.map((id) => cards.find((x) => x.id === id)!);
      if (a.pair === b.pair) {
        setMatched(new Set(matched).add(a.pair));
        setOpen([]);
      } else setTimeout(() => setOpen([]), 900);
    }
  }

  if (cards.length < 4) return <p>Not enough vocabulary in the selected units.</p>;
  if (done) {
    const score = Math.max(10, 200 - moves * 8 - seconds);
    return <GameEnd game="memory" score={score} detail={`${moves} moves in ${seconds}s`} xp={Math.round(score / 10)} onAgain={onAgain} onExit={onExit} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-muted"><span>Moves: {moves}</span><span>{seconds}s</span><span>{matched.size}/{cards.length / 2} pairs</span></div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {cards.map((c) => {
          const shown = open.includes(c.id) || matched.has(c.pair);
          return (
            <button key={c.id} onClick={() => flip(c)} aria-label={shown ? c.text : "Hidden card"}
              className={`flex h-24 items-center justify-center rounded-xl border p-2 text-center text-sm transition ${matched.has(c.pair) ? "border-good bg-good/10" : shown ? "border-accent bg-surface" : "border-line bg-soft hover:border-accent"}`}>
              {shown ? <span lang={c.lang} className={c.lang === "es" ? "font-semibold" : ""}>{c.text}</span> : <span className="text-2xl text-muted">?</span>}
            </button>
          );
        })}
      </div>
      <p className="text-center text-xs text-muted">Match each Spanish word with its English meaning. Spanish cards are read aloud.</p>
    </div>
  );
}
