"use client";

import { useEffect, useState } from "react";
import { getUnitContent } from "@/data/units";
import { shuffled } from "@/lib/game-pool";
import { speak } from "@/lib/speech";
import { addXp } from "@/lib/xp";

const COLORS = ["#c2410c", "#2563eb", "#16a34a", "#ca8a04", "#9333ea", "#0891b2", "#e11d48", "#4d7c0f"];
const SLICES = 8;
const ANSWER_SECONDS = 45;
// Called only from the click handler; kept outside the component so the linter sees it is not render code.
const randomTurn = () => 360 * 5 + Math.random() * 360;
type Prompt = { title: string; goal: string; opener: string };

function promptsFor(unitIds: string[]): Prompt[] {
  return unitIds.flatMap((id) => (getUnitContent(id)?.speaking ?? []).map((s) => ({ title: s.title, goal: s.goal, opener: s.opener })));
}

function slicePath(i: number, n: number) {
  // Angles measured clockwise from 12 o'clock.
  const a0 = ((i / n) * 2 - 0.5) * Math.PI;
  const a1 = (((i + 1) / n) * 2 - 0.5) * Math.PI;
  const p = (a: number) => `${100 + 100 * Math.cos(a)} ${100 + 100 * Math.sin(a)}`;
  return `M100 100 L${p(a0)} A100 100 0 ${n === 1 ? 1 : 0} 1 ${p(a1)} Z`;
}

export default function SpinWheel({ unitIds }: { unitIds: string[] }) {
  const [deck, setDeck] = useState(() => shuffled(promptsFor(unitIds)));
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const slices = deck.slice(0, SLICES);
  const n = slices.length;

  useEffect(() => {
    if (left === null || left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  if (!n) {
    return (
      <div className="space-y-3 text-center">
        <p>{done ? `You answered ${done} prompts. ¡Muy bien!` : "No speaking prompts in the selected units."}</p>
        {done > 0 && <button className="btn-primary" onClick={() => { setDeck(shuffled(promptsFor(unitIds))); setDone(0); }}>Start over</button>}
      </div>
    );
  }

  function spin() {
    setSpinning(true);
    setPicked(null);
    setLeft(null);
    const extra = randomTurn();
    const end = rotation + extra;
    setRotation(end);
    setTimeout(() => {
      // The pointer is at 12 o'clock; after turning the wheel by `end` degrees it points at this angle of the wheel.
      const at = (360 - (end % 360)) % 360;
      const i = Math.floor(at / (360 / n));
      setPicked(i);
      setSpinning(false);
      speak(slices[i].opener);
    }, 3200);
  }

  function finish() {
    if (picked === null) return;
    addXp(2);
    setDone(done + 1);
    // Like taking a ball out of the bingo drum: answered prompts leave the wheel.
    setDeck(deck.filter((_, k) => k !== picked));
    setPicked(null);
    setLeft(null);
  }

  const p = picked !== null ? slices[picked] : null;
  return (
    <div className="space-y-5">
      <p className="text-center text-muted">Spin, listen to the question and answer out loud in Spanish. Answered prompts leave the wheel.</p>
      <div className="relative mx-auto w-72 max-w-full">
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1 text-3xl text-foreground" aria-hidden>▼</div>
        <svg viewBox="0 0 200 200" className="w-full" style={{ transform: `rotate(${rotation}deg)`, transition: spinning ? "transform 3.2s cubic-bezier(0.15, 0.6, 0.2, 1)" : "none" }} data-testid="wheel">
          {slices.map((s, i) => {
            const mid = ((i + 0.5) / n) * 360;
            return (
              <g key={s.opener}>
                <path d={slicePath(i, n)} fill={COLORS[i % COLORS.length]} stroke="white" strokeWidth="1" />
                <text x="100" y="100" transform={`rotate(${mid - 90} 100 100) translate(28 0)`} fill="white" fontSize="7" fontWeight="600" dominantBaseline="middle">
                  {s.title.length > 18 ? s.title.slice(0, 17) + "…" : s.title}
                </text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="10" fill="white" />
        </svg>
      </div>
      <div className="text-center">
        <button className="btn-primary px-10" onClick={spin} disabled={spinning}>{spinning ? "Spinning…" : picked === null ? "Spin" : "Spin again"}</button>
      </div>
      {p && (
        <div className="space-y-3 rounded-2xl border border-line p-5" data-testid="wheel-prompt">
          <div className="font-semibold">{p.title}</div>
          <p className="text-sm text-muted">{p.goal}</p>
          <p lang="es" className="text-lg">“{p.opener}”</p>
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-secondary" onClick={() => speak(p.opener)}>🔊 Listen</button>
            {left === null ? (
              <button className="btn-secondary" onClick={() => setLeft(ANSWER_SECONDS)}>⏱ Time my answer</button>
            ) : (
              <span className={`font-mono ${left <= 5 ? "text-bad" : ""}`}>{left > 0 ? `${left}s` : "Time!"}</span>
            )}
            <button className="btn-primary ml-auto" onClick={finish}>I answered +2 XP</button>
          </div>
        </div>
      )}
      {done > 0 && <p className="text-center text-sm text-muted">{done} answered · {deck.length} left</p>}
    </div>
  );
}
