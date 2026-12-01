"use client";

import { useState } from "react";
import { UNITS } from "@/data/curriculum";
import SpeedQuiz from "./SpeedQuiz";
import MemoryMatch from "./MemoryMatch";
import WordScramble from "./WordScramble";
import Dictation from "./Dictation";

const GAMES = [
  { id: "speed", name: "Speed quiz", icon: "⚡", desc: "60 seconds of grammar questions. Build combos, keep your 3 lives.", skill: "Grammar" },
  { id: "memory", name: "Memory match", icon: "🃏", desc: "Flip cards and pair each Spanish word with its meaning.", skill: "Vocabulary" },
  { id: "scramble", name: "Word scramble", icon: "🔤", desc: "Rebuild the Spanish word from its jumbled letters.", skill: "Spelling" },
  { id: "dictation", name: "Dictation", icon: "🎧", desc: "Listen and type exactly what you hear.", skill: "Listening" },
] as const;
type GameId = (typeof GAMES)[number]["id"];

const SCOPES = [
  { id: "A1", label: "All A1", ids: UNITS.filter((u) => u.level === "A1").map((u) => u.id) },
  { id: "A2", label: "All A2", ids: UNITS.filter((u) => u.level === "A2").map((u) => u.id) },
  { id: "all", label: "Everything", ids: UNITS.map((u) => u.id) },
  ...UNITS.map((u) => ({ id: u.id, label: `${u.level} · ${u.number}. ${u.title}`, ids: [u.id] })),
];

export default function GamesHub() {
  const [scope, setScope] = useState("A2");
  const [game, setGame] = useState<GameId | null>(null);
  const ids = SCOPES.find((s) => s.id === scope)!.ids;
  const exit = () => setGame(null);

  if (game) {
    const meta = GAMES.find((g) => g.id === game)!;
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{meta.icon} {meta.name}</h1>
          <button className="btn-secondary" onClick={exit}>Quit</button>
        </div>
        {game === "speed" && <SpeedQuiz unitIds={ids} onExit={exit} />}
        {game === "memory" && <MemoryMatch unitIds={ids} onExit={exit} />}
        {game === "scramble" && <WordScramble unitIds={ids} onExit={exit} />}
        {game === "dictation" && <Dictation unitIds={ids} onExit={exit} />}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Games</h1>
        <p className="text-muted">Quick games built from your units. Every game earns XP; play on consecutive days to keep your streak.</p>
      </div>
      <label className="block max-w-sm">
        <span className="mb-1 block text-sm font-medium">Practise from</span>
        <select className="input w-full py-2" value={scope} onChange={(e) => setScope(e.target.value)}>
          {SCOPES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </label>
      <ul className="grid gap-4 sm:grid-cols-2">
        {GAMES.map((g) => (
          <li key={g.id}>
            <button onClick={() => setGame(g.id)} className="h-full w-full rounded-2xl border border-line p-5 text-left hover:border-accent">
              <div className="text-3xl">{g.icon}</div>
              <div className="mt-2 font-semibold">{g.name}</div>
              <div className="text-sm text-muted">{g.desc}</div>
              <div className="mt-2 text-xs text-accent">{g.skill}</div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
