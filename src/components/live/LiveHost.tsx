"use client";

import { useEffect, useRef, useState } from "react";
import { quizPool, shuffled } from "@/lib/game-pool";
import { SCOPES, scopeIds } from "@/lib/scopes";
import { newCode, openRoom, type Room } from "@/lib/live/transport";
import { COLORS, SHAPES, points, type Msg, type ScoreRow } from "@/lib/live/protocol";
import Podium from "./Podium";

type Q = { prompt: string; options: string[]; answer: number };
type Phase = "setup" | "lobby" | "question" | "reveal" | "end";

// The host is the referee: everything lives in one mutable ref (so message handlers always see
// the latest state) and `bump` re-renders the screen after each change.
type Game = {
  room: Room | null;
  code: string;
  phase: Phase;
  qs: Q[];
  index: number;
  seconds: number;
  deadline: number;
  players: Map<string, ScoreRow>;
  answered: Set<string>;
};

function makeQuestions(unitIds: string[], n: number): Q[] {
  return shuffled(quizPool(unitIds).filter((q) => q.kind === "choice"))
    .slice(0, n)
    .map((q) => {
      if (q.kind !== "choice") throw new Error("unreachable");
      const order = shuffled(q.options.map((_, i) => i));
      return { prompt: q.prompt, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
    });
}

const board = (g: Game) => [...g.players.values()].sort((a, b) => b.score - a.score);

export default function LiveHost() {
  const g = useRef<Game>({ room: null, code: "", phase: "setup", qs: [], index: 0, seconds: 20, deadline: 0, players: new Map(), answered: new Set() });
  const [, setTick] = useState(0);
  const bump = () => setTick((t) => t + 1);
  const [scope, setScope] = useState("A2");
  const [count, setCount] = useState(10);
  const [seconds, setSeconds] = useState(20);
  const [now, setNow] = useState(0);
  const [origin, setOrigin] = useState("");

  useEffect(() => () => g.current.room?.close(), []);

  function send<K extends keyof Msg>(event: K, payload: Msg[K]) {
    g.current.room?.send(event, payload);
  }

  function lobby() {
    send("lobby", { players: [...g.current.players.values()].map(({ pid, name }) => ({ pid, name })) });
  }

  function questionMsg(): Msg["question"] {
    const s = g.current;
    const q = s.qs[s.index];
    return { index: s.index, total: s.qs.length, prompt: q.prompt, options: q.options, seconds: Math.max(0, Math.round((s.deadline - Date.now()) / 1000)) };
  }

  function revealMsg(): Msg["reveal"] {
    const s = g.current;
    return { index: s.index, answer: s.qs[s.index].answer, board: board(s) };
  }

  /** Sends whatever a newly (re)connected player needs to catch up. */
  function syncState() {
    const s = g.current;
    lobby();
    if (s.phase === "question") send("question", questionMsg());
    if (s.phase === "reveal") send("reveal", revealMsg());
    if (s.phase === "end") send("end", { board: board(s) });
  }

  async function create() {
    const qs = makeQuestions(scopeIds(scope), count);
    const code = newCode();
    const room = openRoom(code);
    Object.assign(g.current, { room, code, qs, seconds, phase: "lobby", index: 0, players: new Map(), answered: new Set() });
    setOrigin(window.location.origin);

    room.on("join", (p) => {
      const { pid, name } = p as Msg["join"];
      const s = g.current;
      const clean = String(name).trim().slice(0, 20) || "Player";
      if (!s.players.has(pid)) s.players.set(pid, { pid, name: clean, score: 0, last: 0, correct: null });
      syncState();
      bump();
    });
    room.on("hello", () => syncState());
    room.on("answer", (p) => {
      const { pid, index, choice } = p as Msg["answer"];
      const s = g.current;
      const row = s.players.get(pid);
      // Only the first answer to the open question counts.
      if (!row || s.phase !== "question" || index !== s.index || s.answered.has(pid)) return;
      s.answered.add(pid);
      const ok = choice === s.qs[s.index].answer;
      row.correct = ok;
      row.last = points(ok, s.deadline - Date.now(), s.seconds * 1000);
      row.score += row.last;
      if (s.answered.size >= s.players.size) reveal();
      else bump();
    });
    await room.ready;
    bump();
  }

  function ask(index: number) {
    const s = g.current;
    s.index = index;
    s.phase = "question";
    s.deadline = Date.now() + s.seconds * 1000;
    s.answered = new Set();
    s.players.forEach((r) => {
      r.last = 0;
      r.correct = null;
    });
    setNow(Date.now());
    send("question", questionMsg());
    bump();
  }

  function reveal() {
    const s = g.current;
    if (s.phase !== "question") return;
    s.phase = "reveal";
    send("reveal", revealMsg());
    bump();
  }

  function next() {
    const s = g.current;
    if (s.index + 1 < s.qs.length) return ask(s.index + 1);
    s.phase = "end";
    send("end", { board: board(s) });
    bump();
  }

  const s = g.current;
  const live = s.phase === "question";

  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= g.current.deadline) reveal();
    }, 250);
    return () => clearInterval(t);
    // reveal reads the ref, so it is safe to leave out of the deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, s.index]);

  if (s.phase === "setup") {
    const available = quizPool(scopeIds(scope)).filter((q) => q.kind === "choice").length;
    return (
      <div className="mx-auto max-w-md space-y-5">
        <h1 className="text-3xl font-bold">Host a live quiz</h1>
        <p className="text-muted">Put this screen on a projector or share it on a call. Players join from their phones with a code, and faster right answers score more.</p>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Questions from</span>
          <select className="input w-full py-2" value={scope} onChange={(e) => setScope(e.target.value)}>
            {SCOPES.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="mb-1 block text-sm font-medium">Questions</span>
            <select className="input w-full py-2" value={count} onChange={(e) => setCount(+e.target.value)}>
              {[5, 10, 15, 20].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Seconds each</span>
            <select className="input w-full py-2" value={seconds} onChange={(e) => setSeconds(+e.target.value)}>
              {[10, 20, 30].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        </div>
        <p className="text-sm text-muted">{available} multiple-choice questions available here.</p>
        <button className="btn-primary w-full" disabled={!available} onClick={create}>Create room</button>
      </div>
    );
  }

  const rows = board(s);
  const joinUrl = `${origin}/live?code=${s.code}`;

  if (s.phase === "lobby") {
    return (
      <div className="space-y-6 text-center">
        {!s.room?.crossDevice && (
          <p className="rounded-xl bg-soft p-3 text-sm text-muted">Test mode: realtime is not configured, so only other tabs in this browser can join. Add the Supabase keys to play across devices.</p>
        )}
        <div>
          <div className="text-sm text-muted">Join at <b className="text-foreground">{joinUrl.replace(/^https?:\/\//, "").replace(/\?.*/, "")}</b> with the code</div>
          <div className="font-mono text-6xl font-bold tracking-widest" data-testid="room-code">{s.code}</div>
          <div className="mt-1 text-xs text-muted">or open <span className="font-mono">{joinUrl}</span></div>
        </div>
        <div className="min-h-24 rounded-2xl border border-line p-4">
          <div className="mb-3 text-sm text-muted">{s.players.size} player{s.players.size === 1 ? "" : "s"}</div>
          <div className="flex flex-wrap justify-center gap-2">
            {rows.map((p) => <span key={p.pid} className="chip">{p.name}</span>)}
            {!s.players.size && <span className="text-muted">Waiting for players…</span>}
          </div>
        </div>
        <button className="btn-primary px-10 text-lg" disabled={!s.players.size} onClick={() => ask(0)}>Start</button>
      </div>
    );
  }

  if (s.phase === "end") {
    return (
      <div className="space-y-6">
        <h1 className="text-center text-3xl font-bold">¡Enhorabuena!</h1>
        <Podium board={rows} />
        <ol className="mx-auto max-w-md space-y-1">
          {rows.slice(3).map((r, i) => (
            <li key={r.pid} className="flex justify-between rounded-lg bg-soft px-3 py-2"><span>{i + 4}. {r.name}</span><span className="font-mono">{r.score}</span></li>
          ))}
        </ol>
        <div className="text-center"><button className="btn-secondary" onClick={() => { s.room?.close(); s.phase = "setup"; bump(); }}>New quiz</button></div>
      </div>
    );
  }

  const q = s.qs[s.index];
  const left = Math.max(0, Math.ceil((s.deadline - now) / 1000));
  const revealing = s.phase === "reveal";
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>Question {s.index + 1} / {s.qs.length}</span>
        <span className="font-mono">Code {s.code}</span>
      </div>
      <p lang="es" className="rounded-2xl border border-line p-6 text-center text-2xl font-semibold">{q.prompt}</p>
      <div className="flex items-center justify-between">
        <div className={`flex h-16 w-16 items-center justify-center rounded-full border-4 font-mono text-2xl font-bold ${!revealing && left <= 5 ? "border-bad text-bad" : "border-accent"}`}>{revealing ? "✓" : left}</div>
        <div className="text-right"><div className="text-3xl font-bold">{s.answered.size}</div><div className="text-sm text-muted">answers</div></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {q.options.map((o, i) => (
          <div key={i} lang="es" className="flex items-center gap-3 rounded-xl p-4 text-lg font-semibold text-white transition-opacity" style={{ background: COLORS[i], opacity: revealing && i !== q.answer ? 0.3 : 1 }}>
            <span aria-hidden>{SHAPES[i]}</span>{o}{revealing && i === q.answer && <span className="ml-auto">✓</span>}
          </div>
        ))}
      </div>
      {revealing ? (
        <div className="space-y-3">
          <h2 className="font-semibold">Leaderboard</h2>
          <ol className="space-y-1">
            {rows.slice(0, 5).map((r, i) => (
              <li key={r.pid} className="flex justify-between rounded-lg bg-soft px-3 py-2">
                <span>{i + 1}. {r.name}</span>
                <span className="font-mono">{r.score}{r.last > 0 && <span className="ml-2 text-good">+{r.last}</span>}</span>
              </li>
            ))}
          </ol>
          <button className="btn-primary w-full" onClick={next}>{s.index + 1 < s.qs.length ? "Next question" : "Show podium"}</button>
        </div>
      ) : (
        <button className="btn-secondary w-full" onClick={reveal}>Skip timer</button>
      )}
    </div>
  );
}
