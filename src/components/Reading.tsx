"use client";

import type { Reading as R } from "@/lib/types";
import { speak, stopSpeaking } from "@/lib/speech";
import Exercises from "./Exercises";

export default function Reading({ readings, unitId }: { readings: R[]; unitId: string }) {
  return (
    <div className="space-y-12">
      {readings.map((r) => (
        <section key={r.id}>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold">{r.title}</h3>
            <button className="btn-secondary" onClick={() => speak(r.text, 0.9)}>Listen</button>
            <button className="btn-secondary" onClick={stopSpeaking}>Stop</button>
          </div>
          <article lang="es" className="mb-4 space-y-3 rounded-xl bg-soft p-5 leading-relaxed">
            {r.text.split("\n\n").map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
          </article>
          <details className="mb-6">
            <summary className="cursor-pointer text-sm font-semibold">Glossary</summary>
            <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
              {r.glossary.map((g) => <li key={g.es}><b lang="es">{g.es}</b>: {g.en}</li>)}
            </ul>
          </details>
          <h4 className="mb-3 font-semibold">Comprehension</h4>
          <Exercises items={r.questions} unitId={unitId} section={`reading-${r.id}`} />
        </section>
      ))}
    </div>
  );
}
