"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SCOPES, scopeIds } from "@/lib/scopes";
import { shuffled } from "@/lib/game-pool";
import { practiceSentences, scoreSpeech } from "@/lib/pronounce";
import { createRecognizer, recognitionSupported, speak } from "@/lib/speech";
import { logSkill } from "@/lib/skills";
import { addXp } from "@/lib/xp";

const PER_ROUND = 8;
type Rec = ReturnType<typeof createRecognizer>;
const noop = () => () => {};

export default function Pronunciation() {
  // The server can't know the browser, so it renders "supported" and the client corrects it.
  const supported = useSyncExternalStore(noop, recognitionSupported, () => true);
  const [scope, setScope] = useState("A2");
  const [round, setRound] = useState<string[] | null>(null);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Pronunciation check</h1>
        <p className="text-muted">Listen, then read the sentence aloud. Your browser&apos;s speech recogniser writes down what it heard and each word turns green if it came through clearly. It runs in your browser, so it&apos;s free.</p>
      </div>
      {!supported && <p className="rounded-xl bg-soft p-3 text-sm">Speech recognition isn&apos;t available in this browser. Try Chrome, Edge or Safari, and allow the microphone.</p>}
      {!round ? (
        <div className="max-w-sm space-y-3">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Sentences from</span>
            <select className="input w-full py-2" value={scope} onChange={(e) => setScope(e.target.value)}>
              {SCOPES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
          <button className="btn-primary w-full" onClick={() => setRound(shuffled(practiceSentences(scopeIds(scope))).slice(0, PER_ROUND))}>Start {PER_ROUND} sentences</button>
        </div>
      ) : (
        <Round key={round.join("|")} sentences={round} supported={supported} onDone={() => setRound(null)} />
      )}
    </div>
  );
}

function Round({ sentences, supported, onDone }: { sentences: string[]; supported: boolean; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [heard, setHeard] = useState("");
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [best, setBest] = useState<number[]>([]);
  const rec = useRef<Rec | null>(null);
  const finished = i >= sentences.length;
  const avg = best.length ? Math.round(best.reduce((a, b) => a + b, 0) / best.length) : 0;

  useEffect(() => () => rec.current?.stop(), []);
  const logged = useRef(false);
  useEffect(() => {
    if (!finished || logged.current || !best.length) return;
    logged.current = true;
    logSkill("speaking", avg);
    addXp(Math.round(avg / 10));
  }, [finished, avg, best.length]);

  if (finished) {
    return (
      <div className="space-y-4 rounded-2xl border border-line p-6 text-center">
        <div className="text-4xl font-bold">{avg}%</div>
        <p className="text-muted">Average clarity over {best.length} sentences</p>
        <button className="btn-primary" onClick={onDone}>New round</button>
      </div>
    );
  }

  const target = sentences[i];
  const result = heard ? scoreSpeech(target, heard) : null;

  function record() {
    setError("");
    setHeard("");
    const r = createRecognizer(
      (text) => setHeard(text),
      () => setListening(false),
      (e) => setError(e === "not-allowed" ? "Microphone blocked. Allow it in the address bar and try again." : e === "no-speech" ? "I didn't hear anything. Try again a little louder." : `Recognition error: ${e}`),
    );
    rec.current = r;
    setListening(true);
    r.start();
  }

  function next() {
    // Skipped sentences don't count towards the average.
    if (result) setBest([...best, result.score]);
    setHeard("");
    setI(i + 1);
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted">Sentence {i + 1} of {sentences.length}</div>
      <div className="rounded-2xl border border-line p-6 text-center text-xl" lang="es" data-testid="pron-target">
        {result ? result.words.map((w, k) => <span key={k} className={w.ok ? "text-good" : "text-bad underline decoration-wavy"}>{w.word} </span>) : target}
      </div>
      {result && (
        <div className="text-center">
          <div className="text-3xl font-bold" data-testid="pron-score">{result.score}%</div>
          <div className="text-sm text-muted">Heard: “{heard}”</div>
        </div>
      )}
      {error && <p className="text-center text-sm text-bad">{error}</p>}
      <div className="flex flex-wrap justify-center gap-2">
        <button className="btn-secondary" onClick={() => speak(target)}>🔊 Listen</button>
        <button className="btn-secondary" onClick={() => speak(target, 0.7)}>🐢 Slowly</button>
        {supported && (listening ? (
          <button className="btn-primary" onClick={() => rec.current?.stop()}>■ Stop</button>
        ) : (
          <button className="btn-primary" onClick={record}>🎤 {result ? "Try again" : "Read aloud"}</button>
        ))}
        <button className="btn-secondary" onClick={next}>{result ? "Next" : "Skip"}</button>
      </div>
    </div>
  );
}
