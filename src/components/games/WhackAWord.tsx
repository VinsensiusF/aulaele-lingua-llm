"use client";

import { useEffect, useRef, useState } from "react";
import type { SortSet } from "@/data/sorts";
import GameEnd from "./GameEnd";
import SetPicker from "./SetPicker";

const SECONDS = 45;
const HOLES = 9;
// Used from the click handler only (outside the component so the linter knows it is not render code).
const soon = (ms: number) => Date.now() + ms;
type Mole = { id: number; text: string; good: boolean; until: number; hit?: "good" | "bad" };

export default function WhackAWord({ level, onExit }: { level: "A1" | "all"; onExit: () => void }) {
  const [set, setSet] = useState<SortSet | null>(null);
  const [round, setRound] = useState(0);
  if (!set) return <SetPicker level={level} onPick={setSet} hint="Words pop up: hit only the ones that match the target before they hide." />;
  return <Round key={round} set={set} onAgain={() => setRound(round + 1)} onExit={onExit} />;
}

function Round({ set, onAgain, onExit }: { set: SortSet; onAgain: () => void; onExit: () => void }) {
  const [target] = useState(() => Math.floor(Math.random() * set.groups.length));
  const [holes, setHoles] = useState<(Mole | null)[]>(() => Array(HOLES).fill(null));
  const live = useRef(holes);
  const [left, setLeft] = useState(SECONDS);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const over = left <= 0 || lives <= 0;

  useEffect(() => {
    if (over) return;
    const start = Date.now();
    let nextSpawn = 0;
    let id = 0;
    const words = set.groups.flatMap((g, gi) => g.items.map((text) => ({ text, good: gi === target })));
    const good = words.filter((w) => w.good);
    const bad = words.filter((w) => !w.good);
    const t = setInterval(() => {
      const now = Date.now();
      const elapsed = (now - start) / 1000;
      setLeft(SECONDS - Math.floor(elapsed));
      // Words disappear after their time is up, or shortly after being hit.
      let next = live.current.map((m) => (m && m.until > now ? m : null));
      if (now >= nextSpawn) {
        // It speeds up: spawns every 1.1 s at the start, every 0.55 s near the end; words stay less long too.
        const pace = Math.min(1, elapsed / SECONDS);
        nextSpawn = now + 1100 - 550 * pace;
        const free = next.flatMap((m, i) => (m ? [] : [i]));
        const onScreen = new Set(next.flatMap((m) => (m ? [m.text] : [])));
        const pickFrom = (Math.random() < 0.45 ? good : bad).filter((w) => !onScreen.has(w.text));
        if (free.length && pickFrom.length) {
          const w = pickFrom[Math.floor(Math.random() * pickFrom.length)];
          next = [...next];
          next[free[Math.floor(Math.random() * free.length)]] = { id: ++id, ...w, until: now + 1800 - 800 * pace };
        }
      }
      live.current = next;
      setHoles(next);
    }, 100);
    return () => clearInterval(t);
  }, [over, set, target]);

  function whack(i: number) {
    const m = live.current[i];
    if (!m || m.hit || over) return;
    const next = [...live.current];
    next[i] = { ...m, hit: m.good ? "good" : "bad", until: soon(300) };
    live.current = next;
    setHoles(next);
    if (m.good) {
      setScore((s) => s + 10);
      setHits((h) => h + 1);
    } else {
      setScore((s) => Math.max(0, s - 5));
      setLives((l) => l - 1);
    }
  }

  if (over) return <GameEnd game={`whack-${set.id}`} score={score} detail={`${hits} hits on “${set.groups[target].name}”`} xp={Math.round(score / 10)} onAgain={onAgain} onExit={onExit} />;

  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-sm text-muted">Hit only:</span>{" "}
        <span lang="es" className="rounded-lg bg-accent px-3 py-1 text-lg font-bold text-on-accent" data-testid="whack-target">{set.groups[target].name}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className={`font-mono text-lg ${left <= 10 ? "text-bad" : ""}`}>⏱ {left}s</span>
        <span aria-label={`${lives} lives`}>{"❤️".repeat(Math.max(0, lives))}{"🤍".repeat(3 - Math.max(0, lives))}</span>
        <span className="font-semibold">{score} pts</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {holes.map((m, i) => (
          <button
            key={i}
            onClick={() => whack(i)}
            aria-label={m ? m.text : "empty"}
            className={`flex aspect-[4/3] items-center justify-center rounded-2xl border-2 p-2 text-center font-semibold transition-all ${
              m?.hit === "good" ? "scale-95 border-good bg-good/20" : m?.hit === "bad" ? "scale-95 border-bad bg-bad/20" : m ? "border-accent bg-surface shadow-md" : "border-line bg-soft"
            }`}
          >
            {m && <span lang="es" data-testid="mole">{m.text}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
