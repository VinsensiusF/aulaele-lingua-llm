"use client";

import { useState } from "react";
import type { WritingTask } from "@/lib/types";
import type { WritingFeedback } from "@/lib/ai";
import { countWords } from "@/lib/check";
import { saveScore } from "@/lib/progress";
import AiNotice from "./AiNotice";

export default function Writing({ tasks, unitId }: { tasks: WritingTask[]; unitId: string }) {
  return <div className="space-y-12">{tasks.map((t) => <Task key={t.id} task={t} unitId={unitId} />)}</div>;
}

function Task({ task, unitId }: { task: WritingTask; unitId: string }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fb, setFb] = useState<WritingFeedback | null>(null);
  const words = countWords(text);

  async function submit() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ unitId, taskId: task.id, text }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setFb(data.feedback);
      saveScore(unitId, `writing-${task.id}`, data.feedback.overall);
    } catch (e) {
      setError((e as Error).message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h3 className="mb-2 text-xl font-semibold">{task.title}</h3>
      <p className="mb-2">{task.instructions}</p>
      <ul className="mb-4 list-disc pl-6">{task.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <textarea lang="es" className="input h-56 w-full p-3 leading-relaxed" value={text} onChange={(e) => setText(e.target.value)} placeholder="Querida Lucía: ..." aria-label="Your text" />
      <AiNotice />
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <span className={`text-sm ${words < task.minWords || words > task.maxWords ? "text-muted" : "text-good"}`}>
          {words} words (aim for {task.minWords} to {task.maxWords})
        </span>
        <button className="btn-primary" disabled={loading || words < 10} onClick={submit}>{loading ? "Marking..." : "Get feedback"}</button>
      </div>
      {error && <p className="mt-3 text-bad">{error}</p>}
      {fb && (
        <div className="mt-6 space-y-4 rounded-xl border border-line p-5">
          <div className="flex flex-wrap gap-4">
            <Score label="Overall" value={`${fb.overall}/100`} />
            <Score label="Task" value={`${fb.scores.task}/5`} />
            <Score label="Grammar" value={`${fb.scores.grammar}/5`} />
            <Score label="Vocabulary" value={`${fb.scores.vocabulary}/5`} />
            <Score label="Coherence" value={`${fb.scores.coherence}/5`} />
          </div>
          <p>{fb.comment}</p>
          {fb.corrections.length > 0 && <Corrections items={fb.corrections} />}
          <details>
            <summary className="cursor-pointer font-semibold">Improved version</summary>
            <p lang="es" className="mt-2 whitespace-pre-line rounded-lg bg-soft p-3">{fb.improvedText}</p>
          </details>
        </div>
      )}
    </section>
  );
}

function Score({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-soft px-3 py-2">
      <div className="text-xs text-muted">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

export function Corrections({ items }: { items: { original: string; corrected: string; explanation: string }[] }) {
  return (
    <div>
      <h4 className="mb-2 font-semibold">Corrections</h4>
      <ul className="space-y-2">
        {items.map((c, i) => (
          <li key={i} className="text-sm">
            <span lang="es" className="text-bad line-through">{c.original}</span> → <span lang="es" className="font-semibold text-good">{c.corrected}</span>
            <div className="text-muted">{c.explanation}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
