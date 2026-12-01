"use client";

import { useEffect, useRef, useState } from "react";
import { newId, openRoom, type Room } from "@/lib/live/transport";
import { COLORS, SHAPES, type Msg, type ScoreRow } from "@/lib/live/protocol";
import { addXp } from "@/lib/xp";
import Podium from "./Podium";

type View =
  | { kind: "lobby"; players: number }
  | { kind: "question"; q: Msg["question"]; deadline: number; picked: number | null }
  | { kind: "reveal"; r: Msg["reveal"]; picked: number | null }
  | { kind: "end"; board: ScoreRow[] };

function storedName() {
  try {
    return localStorage.getItem("st-live-name") ?? "";
  } catch {
    return "";
  }
}

/** Same player id for the same game code in this tab, so a reload rejoins with the score intact. */
function playerId(code: string) {
  const key = `st-live-pid-${code}`;
  try {
    const id = sessionStorage.getItem(key) || newId();
    sessionStorage.setItem(key, id);
    return id;
  } catch {
    return newId();
  }
}

const NOT_FOUND_MS = 8000;

export default function LivePlayer({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode);
  const [name, setName] = useState(storedName);
  const [joined, setJoined] = useState(false);
  const [view, setView] = useState<View | null>(null);
  const [crossDevice, setCrossDevice] = useState(true);
  const [now, setNow] = useState(0);
  const room = useRef<Room | null>(null);
  const [pid, setPid] = useState("");
  const [notFound, setNotFound] = useState(false);
  const picked = useRef<{ index: number; choice: number } | null>(null);
  const xpGiven = useRef(false);

  useEffect(() => () => room.current?.close(), []);

  async function join(e: React.FormEvent) {
    e.preventDefault();
    try {
      localStorage.setItem("st-live-name", name.trim());
    } catch {}
    const id = playerId(code.trim());
    setPid(id);
    setNotFound(false);
    const r = openRoom(code.trim());
    room.current = r;
    setCrossDevice(r.crossDevice);
    const mine = (i: number) => (picked.current?.index === i ? picked.current.choice : null);
    let heard = false;
    const heardHost = () => (heard = true);
    ["lobby", "question", "reveal", "end"].forEach((ev) => r.on(ev, heardHost));
    r.on("lobby", (p) => setView((v) => (!v || v.kind === "lobby" ? { kind: "lobby", players: (p as Msg["lobby"]).players.length } : v)));
    r.on("question", (p) => {
      const q = p as Msg["question"];
      setNow(Date.now());
      setView((v) => (v?.kind === "question" && v.q.index === q.index ? v : { kind: "question", q, deadline: Date.now() + q.seconds * 1000, picked: mine(q.index) }));
    });
    r.on("reveal", (p) => {
      const rv = p as Msg["reveal"];
      setView({ kind: "reveal", r: rv, picked: mine(rv.index) });
    });
    r.on("end", (p) => setView({ kind: "end", board: (p as Msg["end"]).board }));
    setJoined(true);
    await r.ready;
    r.send("join", { pid: id, name: name.trim() });
    // No host answered: most likely a mistyped code, or the host closed the game.
    setTimeout(() => !heard && room.current === r && setNotFound(true), NOT_FOUND_MS);
  }

  function answer(choice: number) {
    if (view?.kind !== "question" || view.picked !== null) return;
    picked.current = { index: view.q.index, choice };
    room.current?.send("answer", { pid: pid, index: view.q.index, choice });
    setView({ ...view, picked: choice });
  }

  const ticking = view?.kind === "question" && view.picked === null;
  useEffect(() => {
    if (!ticking) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [ticking]);

  const me = (b: ScoreRow[]) => {
    const i = b.findIndex((r) => r.pid === pid);
    return { row: b[i], rank: i + 1, of: b.length };
  };

  // Award XP once when the game ends: one point per 100 quiz points.
  const endScore = view?.kind === "end" ? me(view.board).row?.score ?? 0 : null;
  useEffect(() => {
    if (endScore === null || xpGiven.current) return;
    xpGiven.current = true;
    addXp(Math.round(endScore / 100));
  }, [endScore]);

  if (!joined) {
    return (
      <form onSubmit={join} className="mx-auto max-w-sm space-y-4">
        <h1 className="text-3xl font-bold">Join a live quiz</h1>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Game code</span>
          <input className="input w-full text-center font-mono text-2xl tracking-widest" inputMode="numeric" pattern="\d{6}" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="123456" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Your nickname</span>
          <input className="input w-full" required maxLength={20} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Lucía" />
        </label>
        <button className="btn-primary w-full">Join</button>
      </form>
    );
  }

  const testNote = !crossDevice && (
    <p className="rounded-xl bg-soft p-3 text-center text-xs text-muted">Test mode: this only works with a host in another tab of this browser.</p>
  );

  if (!view && notFound) {
    return (
      <div className="mx-auto max-w-sm space-y-4 py-10 text-center" data-testid="player-not-found">
        <div className="text-2xl font-bold">No game found</div>
        <p className="text-muted">Nobody is hosting game {code.trim()} right now. Check the code with your host and try again.</p>
        <button className="btn-primary" onClick={() => { room.current?.close(); room.current = null; setJoined(false); setNotFound(false); }}>Try another code</button>
      </div>
    );
  }

  if (!view || view.kind === "lobby") {
    return (
      <div className="mx-auto max-w-sm space-y-4 py-10 text-center">
        {testNote}
        <div className="text-2xl font-bold">You&apos;re in, {name.trim()}!</div>
        <p className="text-muted" data-testid="player-wait">{view ? "Waiting for the host to start…" : "Connecting…"}</p>
      </div>
    );
  }

  if (view.kind === "end") {
    const { row, rank, of } = me(view.board);
    return (
      <div className="space-y-6 text-center">
        <Podium board={view.board} />
        <div className="text-xl font-semibold">You finished {rank > 0 ? `#${rank} of ${of}` : ""} with {row?.score ?? 0} points</div>
        <div className="font-semibold text-good">+{Math.round((row?.score ?? 0) / 100)} XP</div>
      </div>
    );
  }

  if (view.kind === "reveal") {
    const { row, rank } = me(view.r.board);
    const ok = view.picked === view.r.answer;
    return (
      <div className={`mx-auto max-w-sm space-y-3 rounded-2xl p-8 text-center text-white ${ok ? "bg-good" : "bg-bad"}`} data-testid="player-reveal">
        <div className="text-4xl">{ok ? "✓" : view.picked === null ? "⏱" : "✗"}</div>
        <div className="text-2xl font-bold">{ok ? "¡Correcto!" : view.picked === null ? "¡Se acabó el tiempo!" : "Incorrecto"}</div>
        {ok && row && <div className="text-lg">+{row.last}</div>}
        <div>{row?.score ?? 0} points{rank > 0 && ` · #${rank}`}</div>
      </div>
    );
  }

  const left = Math.max(0, Math.ceil((view.deadline - now) / 1000));
  return (
    <div className="space-y-4">
      {testNote}
      <div className="flex justify-between text-sm text-muted">
        <span>Question {view.q.index + 1} / {view.q.total}</span>
        <span className="font-mono">{view.picked === null ? `${left}s` : ""}</span>
      </div>
      <p lang="es" className="text-center text-lg font-semibold">{view.q.prompt}</p>
      {view.picked === null ? (
        <div className="grid grid-cols-2 gap-3">
          {view.q.options.map((o, i) => (
            <button key={i} lang="es" onClick={() => answer(i)} className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-xl p-3 text-white active:scale-95" style={{ background: COLORS[i] }}>
              <span aria-hidden className="text-2xl">{SHAPES[i]}</span>
              <span className="font-semibold">{o}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="py-10 text-center text-muted" data-testid="player-locked">Answer locked in. Waiting for the others…</div>
      )}
    </div>
  );
}
