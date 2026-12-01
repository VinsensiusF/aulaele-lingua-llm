"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { checkText } from "@/lib/check";
import { dailyQuestions, DAILY_KEY, DAILY_SIZE, todayKey, unitsReached, type DailyQ } from "@/lib/daily";
import { logMistake } from "@/lib/mistakes";
import { logSkill } from "@/lib/skills";
import { speak } from "@/lib/speech";
import { useStored, write, read } from "@/lib/store";
import { addXp } from "@/lib/xp";

const noop = () => () => {};
const BONUS = 10; // extra XP for finishing the day's set

export default function DailyChallenge() {
  // The date comes from the browser so "today" is the learner's own day.
  const today = useSyncExternalStore(noop, () => todayKey(), () => "");
  const progress = useStored<Record<string, number>>("st-progress-v1", {});
  const history = useStored<Record<string, number>>(DAILY_KEY, {});
  const started = Object.keys(progress).map((k) => k.split(":")[0]);
  const unitKey = unitsReached(started).join(",");
  const qs = useMemo(() => (today ? dailyQuestions(today, unitKey.split(",")) : []), [today, unitKey]);
  const [playing, setPlaying] = useState(false);

  if (!today) return null;
  const done = history[today];
  const noon = new Date(`${today}T12:00:00`);
  const days = Array.from({ length: 14 }, (_, i) => todayKey(new Date(noon.getTime() - (13 - i) * 864e5)));

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Daily challenge</h1>
        <p className="text-muted">{DAILY_SIZE} mixed questions from the units you&apos;ve reached, about 5 minutes. Everyone at your stage gets the same set today, and finishing it keeps your streak alive.</p>
      </div>
      <div className="flex gap-1" aria-label="Last 14 days">
        {days.map((d) => (
          <div key={d} title={`${d}: ${history[d] !== undefined ? `${history[d]}/${DAILY_SIZE}` : "not played"}`} className={`h-6 flex-1 rounded ${history[d] === undefined ? "bg-soft" : history[d] >= 6 ? "bg-good" : "bg-accent/70"} ${d === today ? "ring-2 ring-foreground/30" : ""}`} />
        ))}
      </div>
      {playing ? (
        <Run qs={qs} today={today} onDone={() => setPlaying(false)} />
      ) : done !== undefined ? (
        <div className="space-y-3 rounded-2xl bg-soft p-6 text-center" data-testid="daily-done">
          <div className="text-3xl">✅</div>
          <p className="font-semibold">Done for today: {done} / {DAILY_SIZE}</p>
          <p className="text-sm text-muted">A new set unlocks tomorrow. Meanwhile, <Link href="/review" className="underline">review your cards</Link>.</p>
        </div>
      ) : (
        <button className="btn-primary w-full py-3 text-lg" onClick={() => setPlaying(true)}>Start today&apos;s challenge</button>
      )}
    </div>
  );
}

function Run({ qs, today, onDone }: { qs: DailyQ[]; today: string; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const [right, setRight] = useState(0);
  const q = qs[i];

  function submit(given: string, ok: boolean, answer: string) {
    setResult(ok);
    if (ok) setRight(right + 1);
    else logMistake({ id: `daily:${q.id}`, prompt: q.kind === "choice" ? `${q.prompt} (${q.options.join(" / ")})` : q.listen ? `Listening: ${q.listen}` : q.prompt, answer, given, source: "Daily challenge" });
  }

  function next() {
    if (i + 1 < qs.length) {
      setI(i + 1);
      setValue("");
      setResult(null);
      return;
    }
    write(DAILY_KEY, { ...read<Record<string, number>>(DAILY_KEY, {}), [today]: right });
    addXp(right * 3 + BONUS);
    logSkill("grammar", (right / qs.length) * 100);
    onDone();
  }

  const answerText = q.kind === "choice" ? q.options[q.answer] : q.answers[0];
  return (
    <div className="space-y-4 rounded-2xl border border-line p-6" data-testid="daily-question">
      <div className="flex justify-between text-sm text-muted">
        <span>{i + 1} / {qs.length} · {q.skill}</span>
        <span>{right} right</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-soft"><div className="h-full bg-accent" style={{ width: `${(i / qs.length) * 100}%` }} /></div>
      <p lang="es" className="text-lg">{q.prompt}</p>
      {q.kind === "choice" ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((o, k) => (
            <button key={k} lang="es" disabled={result !== null} onClick={() => submit(o, k === q.answer, answerText)}
              className={`chip justify-center py-3 ${result !== null && k === q.answer ? "border-good bg-good/10" : ""}`}>{o}</button>
          ))}
        </div>
      ) : (
        <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (result === null) submit(value.trim(), checkText(value, q.answers) !== "wrong", answerText); else next(); }}>
          {q.listen && <button type="button" className="btn-secondary" onClick={() => speak(q.listen!)}>🔊 Play</button>}
          <input className="input w-full" value={value} onChange={(e) => setValue(e.target.value)} disabled={result !== null} autoFocus autoCapitalize="off" autoComplete="off" spellCheck={false} aria-label="Your answer" />
        </form>
      )}
      {result !== null && (
        <div className="flex items-center justify-between gap-3">
          <p className={result ? "text-good" : "text-bad"} role="status">{result ? "¡Correcto!" : <>Answer: <b lang="es">{answerText}</b></>}</p>
          <button className="btn-primary" onClick={next}>{i + 1 < qs.length ? "Next" : "Finish"}</button>
        </div>
      )}
    </div>
  );
}
