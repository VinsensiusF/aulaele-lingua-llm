"use client";

import { useState } from "react";
import { STORIES, type Story } from "@/data/stories";
import { tokenize } from "@/lib/story-tokens";
import { speak, stopSpeaking } from "@/lib/speech";
import { addCards } from "@/lib/srs";
import { logSkill } from "@/lib/skills";
import { useStored, read, write } from "@/lib/store";
import { addXp } from "@/lib/xp";

const READ_KEY = "st-stories-v1"; // { storyId: best quiz score 0..100 }

export default function Stories() {
  const [level, setLevel] = useState<"all" | "A1" | "A2">("all");
  const [open, setOpen] = useState<Story | null>(null);
  const done = useStored<Record<string, number>>(READ_KEY, {});
  if (open) return <Reader story={open} onBack={() => { stopSpeaking(); setOpen(null); }} />;
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Stories</h1>
        <p className="text-muted">Short graded stories. Tap any underlined word for its meaning, listen to the story read aloud, then answer three questions.</p>
      </div>
      <div className="flex gap-2" role="group" aria-label="Level">
        {(["all", "A1", "A2"] as const).map((l) => (
          <button key={l} className={`chip ${level === l ? "chip-on" : ""}`} aria-pressed={level === l} onClick={() => setLevel(l)}>{l === "all" ? "All levels" : l}</button>
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {STORIES.filter((s) => level === "all" || s.level === level).map((s) => (
          <li key={s.id}>
            <button onClick={() => setOpen(s)} className="h-full w-full rounded-2xl border border-line p-5 text-left hover:border-accent" data-testid="story">
              <div className="flex items-start justify-between">
                <span className="text-3xl">{s.emoji}</span>
                <span className="rounded-full bg-soft px-2 py-0.5 text-xs">{s.level} · {s.minutes} min</span>
              </div>
              <div lang="es" className="mt-2 font-semibold">{s.title}</div>
              <div className="text-sm text-muted">{done[s.id] !== undefined ? `✓ Read · quiz ${done[s.id]}%` : "Not read yet"}</div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Reader({ story, onBack }: { story: Story; onBack: () => void }) {
  const [word, setWord] = useState<string | null>(null);
  const [looked, setLooked] = useState<string[]>([]);
  const [saved, setSaved] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  function tap(key: string) {
    setWord(key);
    setLooked((l) => (l.includes(key) ? l : [...l, key]));
  }

  function check() {
    const right = story.questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = Math.round((right / story.questions.length) * 100);
    setChecked(true);
    logSkill("reading", pct);
    addXp(5 + right * 3);
    const prev = read<Record<string, number>>(READ_KEY, {});
    write(READ_KEY, { ...prev, [story.id]: Math.max(prev[story.id] ?? 0, pct) });
  }

  const right = story.questions.filter((q, i) => answers[i] === q.answer).length;
  return (
    <article className="mx-auto max-w-2xl space-y-6 pb-24">
      <button className="text-sm underline" onClick={onBack}>← All stories</button>
      <header>
        <div className="text-4xl">{story.emoji}</div>
        <h1 lang="es" className="text-3xl font-bold">{story.title}</h1>
        <p className="text-sm text-muted">{story.level} · about {story.minutes} minutes</p>
      </header>
      <div className="flex gap-2">
        <button className="btn-secondary" onClick={() => speak(story.paragraphs.join(" "), 0.85)}>🔊 Read it to me</button>
        <button className="btn-secondary" onClick={() => stopSpeaking()}>■ Stop</button>
      </div>
      <div lang="es" className="space-y-4 text-lg leading-relaxed" data-testid="story-text">
        {story.paragraphs.map((p, i) => (
          <p key={i}>
            {tokenize(p, story.glossary).map((piece, k) =>
              piece.key ? (
                <button key={k} onClick={() => tap(piece.key!)} className={`underline decoration-dotted decoration-accent/70 underline-offset-4 hover:bg-soft ${word === piece.key ? "bg-accent/15" : ""}`}>{piece.text}</button>
              ) : (
                <span key={k}>{piece.text}</span>
              ),
            )}
          </p>
        ))}
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">¿Lo has entendido?</h2>
        {story.questions.map((q, i) => (
          <fieldset key={i} className="rounded-xl border border-line p-4">
            <legend lang="es" className="mb-2">{q.prompt}</legend>
            <div className="flex flex-wrap gap-2">
              {q.options.map((o, k) => (
                <label key={k} lang="es" className={`chip ${answers[i] === k ? "chip-on" : ""} ${checked && k === q.answer ? "border-good" : ""}`}>
                  <input type="radio" className="sr-only" name={`q${i}`} disabled={checked} checked={answers[i] === k} onChange={() => setAnswers({ ...answers, [i]: k })} />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        {checked ? <p className="font-semibold" data-testid="story-score">{right} / {story.questions.length} correct</p> : (
          <button className="btn-primary" disabled={Object.keys(answers).length < story.questions.length} onClick={check}>Check answers</button>
        )}
      </section>

      {looked.length > 0 && (
        <section className="space-y-2 rounded-2xl bg-soft p-4">
          <h2 className="font-semibold">Words you looked up</h2>
          <ul className="text-sm">{looked.map((k) => <li key={k}><b lang="es">{k}</b>: {story.glossary[k]}</li>)}</ul>
          {saved === null ? (
            <button className="text-sm underline" onClick={() => setSaved(addCards(looked.map((k) => ({ id: `w:${k}`, front: story.glossary[k], back: k, kind: "vocab" as const, source: story.title }))))}>Add them to my review deck</button>
          ) : <p className="text-sm text-muted">{saved ? `Added ${saved} cards to Review.` : "Already in your review deck."}</p>}
        </section>
      )}

      {word && (
        <div role="status" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface p-4 shadow-lg" data-testid="word-card">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <button className="text-xl" onClick={() => speak(word)} aria-label={`Listen to ${word}`}>🔊</button>
            <div className="min-w-0 flex-1"><b lang="es">{word}</b> <span className="text-muted">= {story.glossary[word]}</span></div>
            <button className="btn-secondary !py-1" onClick={() => setWord(null)} aria-label="Close">✕</button>
          </div>
        </div>
      )}
    </article>
  );
}
