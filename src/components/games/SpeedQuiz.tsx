"use client";

import { useEffect, useRef, useState } from "react";
import { checkText } from "@/lib/check";
import { quizPool, shuffled, type QuizItem } from "@/lib/game-pool";
import GameEnd from "./GameEnd";
import { logMistake } from "@/lib/mistakes";

const SECONDS = 60;

export default function SpeedQuiz({ unitIds, onExit }: { unitIds: string[]; onExit: () => void }) {
  const [round, setRound] = useState(0);
  return <Round key={round} unitIds={unitIds} onAgain={() => setRound(round + 1)} onExit={onExit} />;
}

function Round({ unitIds, onAgain, onExit }: { unitIds: string[]; onAgain: () => void; onExit: () => void }) {
  const [items] = useState(() => shuffled(quizPool(unitIds)));
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [right, setRight] = useState(0);
  const [flash, setFlash] = useState<null | { ok: boolean; answer: string }>(null);
  const [typed, setTyped] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const over = left <= 0 || lives <= 0 || i >= items.length;

  useEffect(() => {
    if (over) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [over]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [i]);

  if (!items.length) return <p>No questions in the selected units.</p>;
  if (over) return <GameEnd game="speed" score={score} detail={`${right} correct answers`} xp={Math.round(score / 10)} onAgain={onAgain} onExit={onExit} />;

  const q: QuizItem = items[i];
  function answer(ok: boolean, shown: string, given: string) {
    if (!ok) logMistake({ id: q.id, prompt: q.kind === "choice" ? `${q.prompt} (${q.options.join(" / ")})` : q.prompt, answer: shown, given, source: "Speed quiz" });
    if (ok) {
      const c = combo + 1;
      setCombo(c);
      setRight(right + 1);
      setScore(score + 10 * Math.min(c, 5));
    } else {
      setCombo(0);
      setLives(lives - 1);
    }
    setFlash({ ok, answer: shown });
    setTyped("");
    setTimeout(() => setFlash(null), ok ? 350 : 1200);
    setI(i + 1);
  }

  const [before, after] = q.prompt.split("___");
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm">
        <span className={`font-mono text-lg ${left <= 10 ? "text-bad" : ""}`}>⏱ {left}s</span>
        <span aria-label={`${lives} lives`}>{"❤️".repeat(lives)}{"🤍".repeat(3 - lives)}</span>
        <span className="font-semibold">{score} pts {combo > 1 && <span className="text-accent">×{Math.min(combo, 5)}</span>}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-soft"><div className="h-full bg-accent transition-all" style={{ width: `${(left / SECONDS) * 100}%` }} /></div>
      <div className="min-h-6 text-center text-sm" aria-live="polite">
        {flash && (flash.ok ? <span className="text-good">¡Bien!</span> : <span className="text-bad">Answer: <b>{flash.answer}</b></span>)}
      </div>
      <div className="rounded-2xl border border-line p-6">
        {q.kind === "choice" ? (
          <>
            <p lang="es" className="mb-4 text-lg">{q.prompt}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((o, k) => (
                <button key={k} lang="es" className="chip justify-center py-3 text-base" onClick={() => answer(k === q.answer, q.options[q.answer], o)}>{o}</button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); answer(checkText(typed, q.answers) !== "wrong", q.answers[0], typed.trim()); }}>
            <p lang="es" className="mb-4 text-lg leading-10">
              {before}
              <input ref={inputRef} className="input mx-1 w-40" value={typed} onChange={(e) => setTyped(e.target.value)} autoCapitalize="off" autoComplete="off" spellCheck={false} aria-label="Answer" />
              {after}
            </p>
            <button className="btn-primary">Enter ↵</button>
          </form>
        )}
      </div>
      <p className="text-center text-xs text-muted">Combos multiply points up to ×5. Three mistakes and the game ends.</p>
    </div>
  );
}
