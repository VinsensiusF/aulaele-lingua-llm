"use client";

import { useState } from "react";
import { checkText } from "@/lib/check";
import { shuffled, vocabPool } from "@/lib/game-pool";
import { speak } from "@/lib/speech";
import GameEnd from "./GameEnd";

const ROUNDS = 8;

export default function Dictation({ unitIds, onExit }: { unitIds: string[]; onExit: () => void }) {
  const [round, setRound] = useState(0);
  return <Round key={round} unitIds={unitIds} onAgain={() => setRound(round + 1)} onExit={onExit} />;
}

function Round({ unitIds, onAgain, onExit }: { unitIds: string[]; onAgain: () => void; onExit: () => void }) {
  // Prefer full example sentences; fall back to single-meaning words.
  const [items] = useState(() =>
    shuffled(
      vocabPool(unitIds)
        .map((v) => v.example ?? (v.es.includes("/") || v.es.includes("...") ? null : v.es))
        .filter((t): t is string => !!t && t.length <= 60),
    ).slice(0, ROUNDS),
  );
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<null | "correct" | "accent" | "wrong">(null);
  const [slow, setSlow] = useState(false);

  if (items.length < 3) return <p>Not enough material in the selected units.</p>;
  if (i >= items.length) return <GameEnd game="dictation" score={score} detail={`${items.length} items`} xp={Math.round(score / 5)} skill={{ name: "listening", pct: (score / (items.length * 10)) * 100 }} onAgain={onAgain} onExit={onExit} />;

  const target = items[i];
  function check(e: React.FormEvent) {
    e.preventDefault();
    if (result) return;
    const r = checkText(typed, [target]);
    setResult(r);
    setScore(score + (r === "correct" ? 10 : r === "accent" ? 7 : 0));
  }
  function next() {
    setI(i + 1);
    setTyped("");
    setResult(null);
    setSlow(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm text-muted"><span>{i + 1} of {items.length}</span><span>{score} pts</span></div>
      <div className="flex justify-center gap-3">
        <button className="btn-primary text-lg" onClick={() => speak(target, 0.9)}>🔊 Listen</button>
        <button className="btn-secondary" onClick={() => { setSlow(true); speak(target, 0.6); }}>🐢 Slower</button>
      </div>
      <form onSubmit={check} className="space-y-3">
        <input lang="es" className="input w-full text-lg" value={typed} onChange={(e) => setTyped(e.target.value)} disabled={!!result} autoCapitalize="off" autoComplete="off" spellCheck={false} placeholder="Type what you hear" aria-label="What you hear" />
        {!result && <button className="btn-primary" disabled={!typed.trim()}>Check</button>}
      </form>
      {result && (
        <div className="space-y-2">
          <p className={result === "wrong" ? "text-bad" : "text-good"}>
            {result === "correct" && "Perfect!"}
            {result === "accent" && "Right, but check the accents:"}
            {result === "wrong" && "Not quite. It was:"}
          </p>
          {result !== "correct" && <p lang="es" className="rounded-lg bg-soft p-3 text-lg">{target}</p>}
          <button className="btn-primary" onClick={next}>Next</button>
        </div>
      )}
      {slow && !result && <p className="text-center text-xs text-muted">Punctuation doesn&apos;t count.</p>}
    </div>
  );
}
