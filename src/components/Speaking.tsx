"use client";

import { useEffect, useRef, useState } from "react";
import type { SpeakingScenario } from "@/lib/types";
import type { ChatTurn, SpeakingReview } from "@/lib/ai";
import { createRecognizer, recognitionSupported, speak, stopSpeaking } from "@/lib/speech";
import { saveScore } from "@/lib/progress";
import AiNotice from "./AiNotice";
import { Corrections } from "./Writing";

export default function Speaking({ scenarios, unitId }: { scenarios: SpeakingScenario[]; unitId: string }) {
  const [active, setActive] = useState<SpeakingScenario | null>(null);
  if (active) return <Conversation key={active.id} scenario={active} unitId={unitId} onExit={() => setActive(null)} />;
  return (
    <div className="space-y-4">
      <p>Have a spoken conversation with an AI tutor. Press the mic, speak Spanish, and the tutor answers out loud. At the end you get corrections.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {scenarios.map((s) => (
          <button key={s.id} onClick={() => setActive(s)} className="rounded-xl border border-line p-4 text-left hover:border-accent">
            <div className="font-semibold">{s.title}</div>
            <div className="mt-1 text-sm text-muted">{s.goal}</div>
            <div className="mt-2 text-xs text-muted">Practise: {s.targets.join(", ")}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Conversation({ scenario, unitId, onExit }: { scenario: SpeakingScenario; unitId: string; onExit: () => void }) {
  const [turns, setTurns] = useState<ChatTurn[]>([{ role: "tutor", text: scenario.opener }]);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [error, setError] = useState("");
  const [review, setReview] = useState<SpeakingReview | null>(null);
  // Only mounted after a click, never server-rendered, so reading window here is safe.
  const [canListen] = useState(recognitionSupported);
  const recRef = useRef<ReturnType<typeof createRecognizer> | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Voices load asynchronously in some browsers.
    const t = setTimeout(() => voiceOn && speak(scenario.opener), 300);
    return () => { clearTimeout(t); stopSpeaking(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [turns, review]);

  async function call(mode: "reply" | "review", t: ChatTurn[]) {
    const res = await fetch("/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ unitId, scenarioId: scenario.id, turns: t, mode }) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  }

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || busy) return;
    const next = [...turns, { role: "user" as const, text: clean }];
    setTurns(next);
    setDraft("");
    setBusy(true);
    setError("");
    try {
      const { reply } = await call("reply", next);
      setTurns([...next, { role: "tutor", text: reply }]);
      if (voiceOn) speak(reply);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function toggleMic() {
    if (listening) { recRef.current?.stop(); return; }
    stopSpeaking();
    const rec = createRecognizer(
      (text, final) => { setDraft(text); if (final) send(text); },
      () => setListening(false),
      (err) => { setListening(false); if (err !== "no-speech" && err !== "aborted") setError(`Microphone: ${err}`); },
    );
    recRef.current = rec;
    setListening(true);
    rec.start();
  }

  async function finish() {
    stopSpeaking();
    setBusy(true);
    setError("");
    try {
      const { review } = await call("review", turns);
      setReview(review);
      saveScore(unitId, `speaking-${scenario.id}`, review.overall);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const learnerTurns = turns.filter((t) => t.role === "user").length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold">{scenario.title}</h3>
          <p className="text-sm text-muted">{scenario.goal}</p>
        </div>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={voiceOn} onChange={(e) => { setVoiceOn(e.target.checked); if (!e.target.checked) stopSpeaking(); }} /> Tutor voice</label>
          <button className="btn-secondary" onClick={onExit}>Back</button>
        </div>
      </div>

      <div className="max-h-[50vh] space-y-3 overflow-y-auto rounded-xl bg-soft p-4" aria-live="polite">
        {turns.map((t, i) => (
          <div key={i} className={`flex ${t.role === "user" ? "justify-end" : "justify-start"}`}>
            <div lang="es" className={`max-w-[80%] rounded-2xl px-4 py-2 ${t.role === "user" ? "bg-accent text-on-accent" : "bg-surface"}`}>
              {t.text}
              {t.role === "tutor" && <button className="ml-2 text-xs underline opacity-70" onClick={() => speak(t.text)} aria-label="Replay">▶</button>}
            </div>
          </div>
        ))}
        {busy && !review && <div className="text-sm text-muted">...</div>}
        <div ref={endRef} />
      </div>

      {!review && (
        <div className="flex flex-wrap items-center gap-2">
          {canListen && (
            <button onClick={toggleMic} disabled={busy} className={`btn-primary ${listening ? "animate-pulse" : ""}`} aria-pressed={listening}>
              {listening ? "Listening... tap to stop" : "🎤 Speak"}
            </button>
          )}
          <form className="flex min-w-0 flex-1 gap-2" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
            <input lang="es" className="input min-w-0 flex-1" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={canListen ? "...or type here" : "Type your answer (voice needs Chrome, Edge or Safari)"} aria-label="Your message" />
            <button className="btn-secondary" disabled={busy || !draft.trim()}>Send</button>
          </form>
          <button className="btn-secondary" disabled={busy || learnerTurns < 2} onClick={finish} title="Available after 2 replies">Finish and get feedback</button>
        </div>
      )}
      {!review && <AiNotice />}
      {error && <p className="text-bad">{error}</p>}

      {review && (
        <div className="space-y-4 rounded-xl border border-line p-5">
          <div className="text-lg font-semibold">Score: {review.overall}/100</div>
          <p>{review.comment}</p>
          {review.strengths.length > 0 && (
            <div>
              <h4 className="mb-1 font-semibold">What went well</h4>
              <ul className="list-disc pl-6 text-sm">{review.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          )}
          {review.corrections.length > 0 && <Corrections items={review.corrections} />}
          <p className="text-sm"><b>Next time:</b> {review.nextTip}</p>
          <button className="btn-primary" onClick={onExit}>Done</button>
        </div>
      )}
    </div>
  );
}
