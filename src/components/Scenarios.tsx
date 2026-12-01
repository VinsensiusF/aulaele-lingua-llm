"use client";

import Link from "next/link";
import { useState } from "react";
import { SCENARIOS, type Scenario } from "@/data/scenarios";
import { getUnit } from "@/data/curriculum";
import { speak } from "@/lib/speech";
import { Conversation } from "./Speaking";

export default function Scenarios() {
  const [level, setLevel] = useState<"all" | "A1" | "A2">("all");
  const [picked, setPicked] = useState<Scenario | null>(null);
  const [started, setStarted] = useState(false);

  if (picked && started) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{picked.emoji} {picked.title}</h1>
        <Conversation scenario={picked} unitId={picked.unitId} onExit={() => { setStarted(false); setPicked(null); }} />
      </div>
    );
  }

  if (picked) {
    const unit = getUnit(picked.unitId);
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <button className="text-sm underline" onClick={() => setPicked(null)}>← All situations</button>
        <div>
          <div className="text-4xl">{picked.emoji}</div>
          <h1 className="text-3xl font-bold">{picked.title}</h1>
          <p className="text-muted">{picked.place} · {picked.level}{unit && <> · builds on <Link href={`/unit/${unit.id}`} className="underline">{unit.level} unit {unit.number}</Link></>}</p>
        </div>
        <section className="rounded-2xl bg-soft p-4">
          <h2 className="font-semibold">Your mission</h2>
          <p>{picked.goal}</p>
        </section>
        <section className="space-y-2">
          <h2 className="font-semibold">Useful phrases</h2>
          <ul className="space-y-1">
            {picked.phrases.map((p) => (
              <li key={p}>
                <button lang="es" className="text-left hover:underline" onClick={() => speak(p)}>🔊 {p}</button>
              </li>
            ))}
          </ul>
        </section>
        <p className="text-sm text-muted">Speak or type in Spanish. The AI stays in character, and when you finish you get corrections and a score.</p>
        <button className="btn-primary" onClick={() => setStarted(true)}>Start the conversation</button>
      </div>
    );
  }

  const shown = SCENARIOS.filter((s) => level === "all" || s.level === level);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Real-life situations</h1>
        <p className="text-muted">Role-play everyday moments in Spain with an AI character who only speaks Spanish. Get corrections at the end.</p>
      </div>
      <div className="flex gap-2" role="group" aria-label="Level">
        {(["all", "A1", "A2"] as const).map((l) => (
          <button key={l} className={`chip ${level === l ? "chip-on" : ""}`} aria-pressed={level === l} onClick={() => setLevel(l)}>{l === "all" ? "All levels" : l}</button>
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {shown.map((s) => (
          <li key={s.id}>
            <button onClick={() => setPicked(s)} className="h-full w-full rounded-2xl border border-line p-5 text-left hover:border-accent" data-testid="scenario">
              <div className="flex items-start justify-between">
                <span className="text-3xl">{s.emoji}</span>
                <span className="rounded-full bg-soft px-2 py-0.5 text-xs">{s.level}</span>
              </div>
              <div className="mt-2 font-semibold">{s.title}</div>
              <div className="text-sm text-muted">{s.place}</div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
