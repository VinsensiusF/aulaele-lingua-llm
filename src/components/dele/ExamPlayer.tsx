"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ExamQuestion, MockExam } from "@/lib/types";
import type { DeleGrade } from "@/lib/ai";
import { deleResult, toPoints } from "@/data/dele";
import { countWords } from "@/lib/check";
import { createRecognizer, recognitionSupported, speak, speakDialogue, stopSpeaking } from "@/lib/speech";
import { saveAttempt } from "@/lib/dele-store";
import { Corrections } from "../Writing";
import AiNotice from "../AiNotice";

type Paper = "reading" | "listening" | "writing" | "speaking";
const PAPERS: { key: Paper; name: string }[] = [
  { key: "reading", name: "Comprensión de lectura" },
  { key: "listening", name: "Comprensión auditiva" },
  { key: "writing", name: "Expresión e interacción escritas" },
  { key: "speaking", name: "Expresión e interacción orales" },
];

type Scores = Partial<Record<Paper, number>>;
type Grades = Partial<Record<"writing" | "speaking", DeleGrade | { error: string }>>;

export default function ExamPlayer({ exam }: { exam: MockExam }) {
  const [selected, setSelected] = useState<Paper[]>(PAPERS.map((p) => p.key));
  const [stage, setStage] = useState<number>(-1); // -1 intro, 0..n-1 papers, n results
  const [scores, setScores] = useState<Scores>({});
  const [grades, setGrades] = useState<Grades>({});
  const queue = PAPERS.filter((p) => selected.includes(p.key));

  function finishPaper(paper: Paper, score?: number, grade?: DeleGrade | { error: string }) {
    const nextScores = score === undefined ? scores : { ...scores, [paper]: score };
    setScores(nextScores);
    if (grade) setGrades((g) => ({ ...g, [paper]: grade }));
    window.scrollTo(0, 0);
    if (stage + 1 >= queue.length) {
      saveAttempt({ examId: exam.id, at: Date.now(), ...nextScores });
    }
    setStage(stage + 1);
  }

  if (stage === -1)
    return (
      <div className="space-y-6">
        <p>Choose the papers to take now. Each paper has its own timer, like the real exam. You can take them all in one sitting (about 2 h 45 min) or one at a time.</p>
        <ul className="space-y-2">
          {PAPERS.map((p) => (
            <li key={p.key}>
              <label className="flex items-center gap-3">
                <input type="checkbox" checked={selected.includes(p.key)} onChange={(e) => setSelected(e.target.checked ? [...selected, p.key] : selected.filter((k) => k !== p.key))} />
                <span lang="es" className="font-medium">{p.name}</span>
                <span className="text-sm text-muted">{exam[p.key].minutes} min · 25 points</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">Listening uses your browser&apos;s Spanish voice. Writing and speaking are marked by AI against the DELE A2 criteria, so treat those scores as an estimate.</p>
        <button className="btn-primary" disabled={!queue.length} onClick={() => setStage(0)}>Start</button>
      </div>
    );

  if (stage >= queue.length) return <Results exam={exam} scores={scores} grades={grades} />;

  const paper = queue[stage].key;
  const header = (
    <div className="mb-6 text-sm text-muted">Paper {stage + 1} of {queue.length}: <span lang="es">{queue[stage].name}</span></div>
  );
  return (
    <div key={paper}>
      {header}
      {paper === "reading" && <ChoicePaper exam={exam} paper="reading" onDone={(s) => finishPaper("reading", s)} />}
      {paper === "listening" && <ChoicePaper exam={exam} paper="listening" onDone={(s) => finishPaper("listening", s)} />}
      {paper === "writing" && <WritingPaper exam={exam} onDone={(s, g) => finishPaper("writing", s, g)} />}
      {paper === "speaking" && <SpeakingPaper exam={exam} onDone={(s, g) => finishPaper("speaking", s, g)} />}
    </div>
  );
}

/* ---------- Timer ---------- */

function useCountdown(minutes: number, onEnd: () => void) {
  const [left, setLeft] = useState(minutes * 60);
  const endRef = useRef(onEnd);
  useEffect(() => {
    endRef.current = onEnd;
  });
  useEffect(() => {
    const t = setInterval(() => setLeft((l) => {
      if (l <= 1) {
        clearInterval(t);
        setTimeout(() => endRef.current(), 0);
        return 0;
      }
      return l - 1;
    }), 1000);
    return () => clearInterval(t);
  }, []);
  return left;
}

function Clock({ left }: { left: number }) {
  const m = Math.floor(left / 60);
  const s = String(left % 60).padStart(2, "0");
  return (
    <div className={`sticky top-2 z-20 ml-auto w-fit rounded-full border border-line bg-surface px-4 py-1 font-mono text-sm shadow-sm ${left < 300 ? "text-bad" : ""}`} aria-live="off">
      ⏱ {m}:{s}
    </div>
  );
}

/* ---------- Reading and listening ---------- */

function seededOrder(n: number, seed: string) {
  const idx = Array.from({ length: n }, (_, i) => i);
  let h = 7;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = n - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

function ChoicePaper({ exam, paper, onDone }: { exam: MockExam; paper: "reading" | "listening"; onDone: (score: number) => void }) {
  const tasks = exam[paper].tasks;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const all = tasks.flatMap((t) => t.questions.map((q) => ({ q, key: `${t.id}-${q.id}` })));

  function submit() {
    setSubmitted(true);
    stopSpeaking();
  }
  const left = useCountdown(exam[paper].minutes, submit);
  const correct = all.filter(({ q, key }) => answers[key] === q.answer).length;

  return (
    <div className="space-y-10">
      {!submitted && <Clock left={left} />}
      {tasks.map((t) => (
        <section key={t.id} className="space-y-4">
          <h3 lang="es" className="text-xl font-semibold">{t.title}</h3>
          <p lang="es" className="text-muted">{t.instructions}</p>
          {"texts" in t &&
            t.texts.map((tx, i) => (
              <article key={i} lang="es" className="whitespace-pre-line rounded-xl bg-soft p-4 leading-relaxed">
                {tx.label && <b className="mr-2">{tx.label}.</b>}
                {tx.body}
              </article>
            ))}
          {"clips" in t && t.shared && <ClipPlayer lines={t.clips[0]} label="Conversación" />}
          <ol className="space-y-3">
            {t.questions.map((q, i) => (
              <li key={q.id} className="rounded-xl border border-line p-4">
                {"clips" in t && !t.shared && t.clips[i] && <ClipPlayer lines={t.clips[i]} label={`Audio ${q.id}`} />}
                <Question q={q} name={`${t.id}-${q.id}`} value={answers[`${t.id}-${q.id}`]} onChange={(v) => setAnswers({ ...answers, [`${t.id}-${q.id}`]: v })} submitted={submitted} />
              </li>
            ))}
          </ol>
        </section>
      ))}
      {!submitted ? (
        confirming ? (
          <div className="flex flex-wrap items-center gap-3">
            <span>Finish? You can&apos;t change answers afterwards.</span>
            <button className="btn-primary" onClick={submit}>Yes, finish</button>
            <button className="btn-secondary" onClick={() => setConfirming(false)}>Keep working</button>
          </div>
        ) : (
          <button className="btn-primary" onClick={() => setConfirming(true)}>Finish paper</button>
        )
      ) : (
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-accent p-4">
          <span className="font-semibold">{correct} / {all.length} correct · {toPoints(correct, all.length)} / 25 points</span>
          <button className="btn-primary" onClick={() => onDone(toPoints(correct, all.length))}>Continue</button>
        </div>
      )}
    </div>
  );
}

function Question({ q, name, value, onChange, submitted }: { q: ExamQuestion; name: string; value?: number; onChange: (v: number) => void; submitted: boolean }) {
  const order = useMemo(() => seededOrder(q.options.length, name), [q, name]);
  const letters = "abc";
  return (
    <fieldset>
      <legend lang="es" className="mb-2 font-medium">{q.id}. {q.prompt}</legend>
      <div className="space-y-1">
        {order.map((oi, pos) => {
          const isRight = submitted && oi === q.answer;
          const isWrong = submitted && value === oi && oi !== q.answer;
          return (
            <label key={oi} lang="es" className={`flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1 ${isRight ? "bg-good/15" : ""} ${isWrong ? "bg-bad/15" : ""}`}>
              <input type="radio" name={name} disabled={submitted} checked={value === oi} onChange={() => onChange(oi)} className="mt-1" />
              <span><b>{letters[pos]})</b> {q.options[oi]}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function ClipPlayer({ lines, label }: { lines: { speaker: "A" | "B"; text: string }[]; label: string }) {
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="mb-3 flex items-center gap-3">
      <button className="btn-secondary" disabled={plays >= 2 || playing} onClick={() => {
          setPlays(plays + 1);
          setPlaying(true);
          // Safety net: some browsers never fire the end event.
          const words = lines.reduce((n, l) => n + l.text.split(" ").length, 0);
          const t = setTimeout(() => setPlaying(false), (words * 0.45 + 3) * 1000);
          speakDialogue(lines, () => { clearTimeout(t); setPlaying(false); });
        }}>
        {playing ? "Playing..." : `▶ ${label}`}
      </button>
      <span className="text-xs text-muted">{2 - plays} play{2 - plays === 1 ? "" : "s"} left</span>
    </div>
  );
}

/* ---------- Writing ---------- */

async function grade(examId: string, skill: "writing" | "speaking", responses: Record<string, string>) {
  try {
    const res = await fetch("/api/dele/grade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ examId, skill, responses }) });
    const data = await res.json();
    if (!res.ok) return { error: data.error as string };
    return data.grade as DeleGrade;
  } catch {
    return { error: "Network error while marking." };
  }
}

function WritingPaper({ exam, onDone }: { exam: MockExam; onDone: (score: number | undefined, g: DeleGrade | { error: string }) => void }) {
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  async function submit() {
    setBusy(true);
    const g = await grade(exam.id, "writing", texts);
    onDone("error" in g ? undefined : g.points, g);
  }
  const left = useCountdown(exam.writing.minutes, submit);

  return (
    <div className="space-y-10">
      <Clock left={left} />
      {exam.writing.tasks.map((t) => {
        const words = countWords(texts[t.id] ?? "");
        return (
          <section key={t.id} className="space-y-3">
            <h3 lang="es" className="text-xl font-semibold">{t.title}</h3>
            <p lang="es">{t.instructions}</p>
            {t.source && <blockquote lang="es" className="rounded-xl bg-soft p-4 italic">{t.source}</blockquote>}
            <ul lang="es" className="list-disc pl-6">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <textarea lang="es" className="input h-48 w-full p-3" value={texts[t.id] ?? ""} onChange={(e) => setTexts({ ...texts, [t.id]: e.target.value })} aria-label={`Answer ${t.title}`} />
            <AiNotice />
            <div className={`text-sm ${words >= t.minWords && words <= t.maxWords ? "text-good" : "text-muted"}`}>{words} palabras (entre {t.minWords} y {t.maxWords})</div>
          </section>
        );
      })}
      <button className="btn-primary" disabled={busy} onClick={submit}>{busy ? "Marking..." : "Finish and mark"}</button>
    </div>
  );
}

/* ---------- Speaking ---------- */

function SpeakingPaper({ exam, onDone }: { exam: MockExam; onDone: (score: number | undefined, g: DeleGrade | { error: string }) => void }) {
  const [i, setI] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const task = exam.speaking.tasks[i];

  async function next(text: string) {
    const all = { ...responses, [task.id]: text };
    setResponses(all);
    if (i + 1 < exam.speaking.tasks.length) return setI(i + 1);
    setBusy(true);
    const g = await grade(exam.id, "speaking", all);
    onDone("error" in g ? undefined : g.points, g);
  }

  if (busy) return <p>Marking your speaking...</p>;
  return <SpeakingTask key={task.id} task={task} index={i} total={exam.speaking.tasks.length} onNext={next} />;
}

function SpeakingTask({ task, index, total, onNext }: { task: MockExam["speaking"]["tasks"][number]; index: number; total: number; onNext: (text: string) => void }) {
  const [phase, setPhase] = useState<"prep" | "speak">(task.prepSeconds ? "prep" : "speak");
  const [prepLeft, setPrepLeft] = useState(task.prepSeconds);
  const lines = task.examinerLines ?? [];
  const [turn, setTurn] = useState(0);
  const [answers, setAnswers] = useState<string[]>(lines.length ? lines.map(() => "") : [""]);
  const [listening, setListening] = useState(false);
  const [canListen] = useState(recognitionSupported);
  const recRef = useRef<ReturnType<typeof createRecognizer> | null>(null);

  useEffect(() => {
    if (phase !== "prep") return;
    const t = setInterval(() => setPrepLeft((l) => {
      if (l <= 1) { clearInterval(t); setPhase("speak"); return 0; }
      return l - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "speak" && lines[turn]) speak(lines[turn]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, turn]);

  useEffect(() => () => { recRef.current?.stop(); stopSpeaking(); }, []);

  const slot = lines.length ? turn : 0;
  function setAnswer(text: string) {
    setAnswers((a) => a.map((v, k) => (k === slot ? text : v)));
  }

  function toggleMic() {
    if (listening) { recRef.current?.stop(); return; }
    stopSpeaking();
    const base = answers[slot] ? answers[slot] + " " : "";
    const rec = createRecognizer((text) => setAnswer(base + text), () => setListening(false), () => setListening(false), true);
    recRef.current = rec;
    setListening(true);
    rec.start();
  }

  function done() {
    recRef.current?.stop();
    if (lines.length && turn + 1 < lines.length) { setTurn(turn + 1); return; }
    const text = lines.length ? lines.map((l, k) => `Examinador: ${l}\nCandidato: ${answers[k] || "(sin respuesta)"}`).join("\n") : answers[0];
    onNext(text);
  }

  return (
    <div className="space-y-5">
      <div className="text-sm text-muted">Task {index + 1} of {total}</div>
      <h3 lang="es" className="text-xl font-semibold">{task.title}</h3>
      <p lang="es">{task.instructions}</p>
      {task.scene && <div lang="es" className="rounded-xl bg-soft p-4">📷 {task.scene}</div>}
      {task.points && <ul lang="es" className="list-disc pl-6">{task.points.map((p) => <li key={p}>{p}</li>)}</ul>}

      {phase === "prep" ? (
        <div className="flex items-center gap-4 rounded-xl border border-line p-4">
          <span>Preparation time: <b className="font-mono">{Math.floor(prepLeft / 60)}:{String(prepLeft % 60).padStart(2, "0")}</b></span>
          <button className="btn-secondary" onClick={() => setPhase("speak")}>I&apos;m ready</button>
        </div>
      ) : (
        <div className="space-y-3 rounded-xl border border-line p-4">
          {lines.length > 0 && (
            <div lang="es" className="flex items-center gap-2">
              <span className="rounded-2xl bg-soft px-4 py-2">🧑‍🏫 {lines[turn]}</span>
              <button className="text-xs underline" onClick={() => speak(lines[turn])}>Repeat</button>
              <span className="text-xs text-muted">{turn + 1}/{lines.length}</span>
            </div>
          )}
          <textarea lang="es" className="input h-32 w-full p-3" value={answers[slot]} onChange={(e) => setAnswer(e.target.value)} placeholder={canListen ? "Press Speak and answer out loud. You can correct the transcript." : "Voice needs Chrome, Edge or Safari. Type what you would say."} aria-label="Your answer" />
          <AiNotice />
          <div className="flex flex-wrap gap-2">
            {canListen && <button className={`btn-primary ${listening ? "animate-pulse" : ""}`} onClick={toggleMic}>{listening ? "Listening... tap to stop" : "🎤 Speak"}</button>}
            <button className="btn-secondary" onClick={done}>{lines.length && turn + 1 < lines.length ? "Next question" : index + 1 < total ? "Next task" : "Finish and mark"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Results ---------- */

function Results({ exam, scores, grades }: { exam: MockExam; scores: Scores; grades: Grades }) {
  const complete = PAPERS.every((p) => scores[p.key] !== undefined);
  const r = deleResult({ reading: scores.reading ?? 0, listening: scores.listening ?? 0, writing: scores.writing ?? 0, speaking: scores.speaking ?? 0 });
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Results: {exam.title}</h2>
      <table className="w-full text-sm">
        <tbody>
          {PAPERS.map((p) => (
            <tr key={p.key} className="border-b border-line">
              <td lang="es" className="py-2">{p.name}</td>
              <td className="py-2 text-right font-semibold">{scores[p.key] !== undefined ? `${scores[p.key]} / 25` : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {complete ? (
        <div className={`rounded-xl border p-4 ${r.passed ? "border-good" : "border-bad"}`}>
          <div className="text-lg font-semibold">{r.passed ? "Pass (APTO)" : "Not yet (NO APTO)"}</div>
          <p className="text-sm">Reading + writing: {r.group1} / 50 · Listening + speaking: {r.group2} / 50. You need at least 30 in each group.</p>
        </div>
      ) : (
        <p className="text-sm text-muted">Take all four papers to get a pass or fail estimate. To pass you need at least 30/50 in reading + writing and 30/50 in listening + speaking.</p>
      )}
      {(["writing", "speaking"] as const).map((k) => {
        const g = grades[k];
        if (!g) return null;
        if ("error" in g) return <p key={k} className="text-bad">{k === "writing" ? "Writing" : "Speaking"} could not be marked: {g.error}</p>;
        return (
          <section key={k} className="space-y-3">
            <h3 className="text-xl font-semibold">{k === "writing" ? "Writing feedback" : "Speaking feedback"}</h3>
            <p>{g.summary}</p>
            {g.tasks.map((t) => (
              <div key={t.taskId} className="rounded-xl border border-line p-4 text-sm">
                <div className="mb-1 font-semibold">Task {t.taskId.replace(/\D/g, "")}: adequacy {t.adequacy}/3 · coherence {t.coherence}/3 · accuracy {t.accuracy}/3 · range {t.range}/3</div>
                <p className="mb-2">{t.comment}</p>
                {t.corrections.length > 0 && <Corrections items={t.corrections} />}
              </div>
            ))}
          </section>
        );
      })}
      <div className="flex gap-3">
        <Link href="/dele" className="btn-secondary">Back to DELE practice</Link>
      </div>
    </div>
  );
}
