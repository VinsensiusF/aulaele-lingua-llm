"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/lib/types";
import { checkText, type CheckResult } from "@/lib/check";
import { saveScore } from "@/lib/progress";
import { logMistake } from "@/lib/mistakes";

type State = Record<string, { value: string; result?: CheckResult }>;

function shuffle<T>(arr: T[], seed: string) {
  // Deterministic shuffle so server and client render the same order.
  const a = [...arr];
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Exercises({ items, unitId, section }: { items: Exercise[]; unitId: string; section: string }) {
  const [state, setState] = useState<State>({});
  const [checked, setChecked] = useState(false);

  const set = (id: string, value: string) => setState((s) => ({ ...s, [id]: { value } }));

  function check() {
    const next: State = {};
    let points = 0;
    for (const ex of items) {
      const value = state[ex.id]?.value ?? "";
      let result: CheckResult;
      if (ex.kind === "choice") result = value === String(ex.answer) ? "correct" : "wrong";
      else if (ex.kind === "fill") result = checkText(value, ex.answers);
      else result = checkText(value, [ex.answer]);
      if (result !== "wrong") points++;
      else logMistake(mistakeOf(ex, value, unitId, section));
      next[ex.id] = { value, result };
    }
    setState(next);
    setChecked(true);
    saveScore(unitId, section, Math.round((points / items.length) * 100));
  }

  const correct = Object.values(state).filter((s) => s.result && s.result !== "wrong").length;

  return (
    <div className="space-y-4">
      <ol className="space-y-4">
        {items.map((ex, i) => (
          <li key={ex.id} className="rounded-xl border border-line p-4">
            <div className="mb-2 text-sm text-muted">{i + 1}.</div>
            <ExerciseItem ex={ex} value={state[ex.id]?.value ?? ""} onChange={(v) => set(ex.id, v)} disabled={checked} />
            {checked && <Feedback ex={ex} result={state[ex.id]?.result} />}
          </li>
        ))}
      </ol>
      <div className="flex items-center gap-4">
        {!checked ? (
          <button onClick={check} className="btn-primary">Check answers</button>
        ) : (
          <>
            <span className="font-semibold">
              {correct} / {items.length} correct
            </span>
            <button onClick={() => { setState({}); setChecked(false); }} className="btn-secondary">Try again</button>
          </>
        )}
      </div>
    </div>
  );
}

function ExerciseItem({ ex, value, onChange, disabled }: { ex: Exercise; value: string; onChange: (v: string) => void; disabled: boolean }) {
  const words = useMemo(() => (ex.kind === "order" ? shuffle(ex.words, ex.id) : []), [ex]);

  if (ex.kind === "choice")
    return (
      <fieldset>
        <legend className="mb-2">{ex.prompt}</legend>
        <div className="flex flex-wrap gap-2">
          {ex.options.map((o, i) => (
            <label key={i} className={`chip ${value === String(i) ? "chip-on" : ""}`}>
              <input type="radio" className="sr-only" name={ex.id} disabled={disabled} checked={value === String(i)} onChange={() => onChange(String(i))} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
    );

  if (ex.kind === "fill") {
    const [before, after] = ex.prompt.split("___");
    return (
      <label className="block leading-9">
        {before}
        <input className="input mx-1 w-40" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} autoCapitalize="off" autoComplete="off" spellCheck={false} aria-label="Answer" />
        {after}
        {ex.hint && <span className="ml-2 text-sm text-muted">({ex.hint})</span>}
      </label>
    );
  }

  const used = value ? value.split(" ") : [];
  const remaining = [...words];
  for (const w of used) {
    const k = remaining.indexOf(w);
    if (k >= 0) remaining.splice(k, 1);
  }
  return (
    <div>
      <div className="mb-2">{ex.prompt}</div>
      <div className="mb-2 min-h-11 rounded-lg bg-soft p-2">{value || <span className="text-muted">Tap the words in order</span>}</div>
      <div className="flex flex-wrap gap-2">
        {remaining.map((w, i) => (
          <button key={i} type="button" disabled={disabled} className="chip" onClick={() => onChange(used.concat(w).join(" "))}>{w}</button>
        ))}
        {used.length > 0 && !disabled && (
          <button type="button" className="text-sm underline" onClick={() => onChange(used.slice(0, -1).join(" "))}>Undo</button>
        )}
      </div>
    </div>
  );
}

function Feedback({ ex, result }: { ex: Exercise; result?: CheckResult }) {
  const answer = ex.kind === "choice" ? ex.options[ex.answer] : ex.kind === "fill" ? ex.answers[0] : ex.answer;
  return (
    <div className={`mt-3 text-sm ${result === "wrong" ? "text-bad" : "text-good"}`}>
      {result === "correct" && "Correct."}
      {result === "accent" && <>Correct, but check the accents: <b>{answer}</b></>}
      {result === "wrong" && <>Answer: <b>{answer}</b></>}
      {ex.explain && <span className="ml-1 text-muted">{ex.explain}</span>}
    </div>
  );
}

/** Turns a wrong answer into a notebook entry: a prompt that makes sense on its own, the answer and what was given. */
function mistakeOf(ex: Exercise, value: string, unitId: string, section: string) {
  const id = `${unitId}:${section}:${ex.id}`;
  const source = `${unitId}:${section}`;
  if (ex.kind === "choice") return { id, prompt: `${ex.prompt} (${ex.options.join(" / ")})`, answer: ex.options[ex.answer], given: ex.options[Number(value)] ?? "", source };
  if (ex.kind === "fill") return { id, prompt: ex.prompt, answer: ex.answers[0], given: value.trim(), source };
  return { id, prompt: `Put in order: ${ex.words.join(" / ")}`, answer: ex.answer, given: value.trim(), source };
}
