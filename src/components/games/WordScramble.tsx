"use client";

import { useState } from "react";
import { shuffled, singleWords, vocabPool } from "@/lib/game-pool";
import { speak } from "@/lib/speech";
import GameEnd from "./GameEnd";

const ROUNDS = 8;
const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

export default function WordScramble({ unitIds, onExit }: { unitIds: string[]; onExit: () => void }) {
  const [round, setRound] = useState(0);
  return <Round key={round} unitIds={unitIds} onAgain={() => setRound(round + 1)} onExit={onExit} />;
}

function scramble(word: string) {
  for (let k = 0; k < 10; k++) {
    const s = shuffled(word.split(""));
    if (s.join("") !== word) return s;
  }
  return word.split("").reverse();
}

function Round({ unitIds, onAgain, onExit }: { unitIds: string[]; onAgain: () => void; onExit: () => void }) {
  const [words] = useState(() => shuffled(singleWords(vocabPool(unitIds))).slice(0, ROUNDS));
  const [i, setI] = useState(0);
  const [letters, setLetters] = useState(() => (words[0] ? scramble(words[0].word) : []));
  const [picked, setPicked] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [result, setResult] = useState<null | boolean>(null);

  if (words.length < 3) return <p>Not enough single words in the selected units. Pick more units.</p>;
  if (i >= words.length) return <GameEnd game="scramble" score={score} detail={`${words.length} words`} xp={Math.round(score / 5)} onAgain={onAgain} onExit={onExit} />;

  const w = words[i];
  const guess = picked.map((k) => letters[k]).join("");

  function pick(k: number) {
    if (result !== null || picked.includes(k)) return;
    const next = [...picked, k];
    setPicked(next);
    if (next.length === letters.length) {
      const ok = strip(next.map((x) => letters[x]).join("")) === strip(w.word);
      setResult(ok);
      if (ok) setScore(score + (hinted ? 5 : 10));
      speak(w.word);
    }
  }

  function next() {
    const n = i + 1;
    setI(n);
    setPicked([]);
    setHinted(false);
    setResult(null);
    if (words[n]) setLetters(scramble(words[n].word));
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm text-muted"><span>Word {i + 1} of {words.length}</span><span>{score} pts</span></div>
      <p className="text-center">Meaning: <b>{w.en}</b></p>
      <div lang="es" className="flex min-h-14 flex-wrap justify-center gap-1 rounded-xl bg-soft p-3 text-2xl font-semibold tracking-widest" aria-live="polite">
        {guess || <span className="text-base font-normal tracking-normal text-muted">Tap the letters</span>}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {letters.map((l, k) => (
          <button key={k} disabled={picked.includes(k) || result !== null} onClick={() => pick(k)} className="chip h-12 w-12 justify-center text-xl font-semibold uppercase">{l}</button>
        ))}
      </div>
      <div className="flex justify-center gap-3">
        {result === null ? (
          <>
            <button className="btn-secondary" onClick={() => setPicked(picked.slice(0, -1))} disabled={!picked.length}>Undo</button>
            <button className="btn-secondary" onClick={() => { setHinted(true); speak(w.word); }}>Hint: hear it</button>
          </>
        ) : (
          <>
            <span className={result ? "text-good" : "text-bad"}>{result ? "¡Correcto!" : <>It was <b lang="es">{w.word}</b></>}</span>
            <button className="btn-primary" onClick={next}>Next</button>
          </>
        )}
      </div>
    </div>
  );
}
