"use client";

import Link from "next/link";
import { useState } from "react";
import { PLACEMENT, recommendStart } from "@/data/placement";
import { getUnit } from "@/data/curriculum";
import { savePlacement } from "@/lib/placement-store";

export default function Placement() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = answers.length === PLACEMENT.length || (answers.length >= 3 && answers.slice(-3).every((a) => !a));

  function answer(choice: number | null) {
    const next = [...answers, choice === PLACEMENT[i].answer];
    setAnswers(next);
    setI(i + 1);
    const finished = next.length === PLACEMENT.length || (next.length >= 3 && next.slice(-3).every((a) => !a));
    if (finished) savePlacement(recommendStart(next) ?? null);
  }

  if (done) {
    const start = recommendStart(answers);
    const unit = start ? getUnit(start) : null;
    const score = answers.filter(Boolean).length;
    return (
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-3xl font-bold">Your result</h1>
        <p className="text-muted">{score} of {answers.length} correct.</p>
        {unit ? (
          <div className="rounded-xl border border-accent p-5">
            <div className="text-sm text-muted">Recommended start</div>
            <div className="text-xl font-semibold">Level {unit.level} · Unit {unit.number}: <span lang="es">{unit.title}</span></div>
            <p className="mt-2 text-sm">Focus: {unit.grammar.join(", ")}.</p>
            <Link href={`/unit/${unit.id}`} className="btn-primary mt-4">Start this unit</Link>
          </div>
        ) : (
          <div className="rounded-xl border border-accent p-5">
            <div className="text-xl font-semibold">You know the A2 grammar well.</div>
            <p className="mt-2 text-sm">Practise writing and speaking in the A2 units, then try a full DELE A2 mock exam.</p>
            <Link href="/dele" className="btn-primary mt-4">Try a DELE A2 mock exam</Link>
          </div>
        )}
        <button className="btn-secondary" onClick={() => { setAnswers([]); setI(0); }}>Retake the test</button>
      </div>
    );
  }

  const q = PLACEMENT[i];
  const [before, after] = q.prompt.split("___");
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Placement test</h1>
        <p className="text-muted">{"About 5 minutes. Questions get harder. Don't guess: choose \"I don't know\" if you're not sure."}</p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-soft" role="progressbar" aria-label="Level test progress" aria-valuemin={0} aria-valuemax={PLACEMENT.length} aria-valuenow={i}>
        <div className="h-full bg-accent transition-all" style={{ width: `${(i / PLACEMENT.length) * 100}%` }} />
      </div>
      <div className="rounded-xl border border-line p-6">
        <div className="mb-1 text-sm text-muted">Question {i + 1} of {PLACEMENT.length}</div>
        <p lang="es" className="mb-5 text-xl">{before}<span className="mx-1 inline-block w-16 border-b-2 border-accent" />{after}</p>
        <div className="flex flex-wrap gap-2">
          {q.options.map((o, k) => (
            <button key={k} lang="es" className="chip text-base" onClick={() => answer(k)}>{o}</button>
          ))}
          <button className="chip text-base text-muted" onClick={() => answer(null)}>I don&apos;t know</button>
        </div>
      </div>
    </div>
  );
}
