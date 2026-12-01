"use client";

import { useState } from "react";
import Link from "next/link";
import { UNITS } from "@/data/curriculum";
import { SCOPES } from "@/lib/scopes";
import SpeedQuiz from "./SpeedQuiz";
import MemoryMatch from "./MemoryMatch";
import WordScramble from "./WordScramble";
import Dictation from "./Dictation";
import GroupSort from "./GroupSort";
import WhackAWord from "./WhackAWord";
import SpinWheel from "./SpinWheel";

const GAMES = [
  { id: "speed", name: "Speed quiz", icon: "⚡", desc: "60 seconds of grammar questions. Build combos, keep your 3 lives.", skill: "Grammar" },
  { id: "memory", name: "Memory match", icon: "🃏", desc: "Flip cards and pair each Spanish word with its meaning.", skill: "Vocabulary" },
  { id: "scramble", name: "Word scramble", icon: "🔤", desc: "Rebuild the Spanish word from its jumbled letters.", skill: "Spelling" },
  { id: "dictation", name: "Dictation", icon: "🎧", desc: "Listen and type exactly what you hear.", skill: "Listening" },
  { id: "sort", name: "Group sort", icon: "🗂️", desc: "Drag each word into the right group: el or la, ser or estar, past tenses…", skill: "Grammar" },
  { id: "whack", name: "Whack-a-word", icon: "🔨", desc: "Words pop up fast. Hit only the ones that match the target.", skill: "Reflexes" },
  { id: "wheel", name: "Spin the wheel", icon: "🎡", desc: "Spin for a random question and answer it out loud.", skill: "Speaking" },
] as const;
type GameId = (typeof GAMES)[number]["id"];


export default function GamesHub() {
  const [scope, setScope] = useState("A2");
  const [game, setGame] = useState<GameId | null>(null);
  const ids = SCOPES.find((s) => s.id === scope)!.ids;
  const exit = () => setGame(null);
  // Topic sets are tagged A1 / A2: A1-only scopes get A1 sets, anything with A2 gets all of them.
  const level = ids.every((id) => UNITS.find((u) => u.id === id)?.level === "A1") ? "A1" : "all";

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
        {game === "sort" && <GroupSort level={level} onExit={exit} />}
        {game === "whack" && <WhackAWord level={level} onExit={exit} />}
        {game === "wheel" && <SpinWheel unitIds={ids} />}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Games</h1>
        <p className="text-muted">Quick games built from your units. Every game earns XP; play on consecutive days to keep your streak.</p>
      </div>
      <Link href="/live" className="flex items-center gap-4 rounded-2xl border-2 border-accent p-5 hover:bg-soft">
        <span className="text-4xl">🏆</span>
        <span>
          <span className="block font-semibold">Live quiz with friends or a class</span>
          <span className="block text-sm text-muted">One screen hosts, everyone joins from their phone with a code. Fastest right answers win.</span>
        </span>
      </Link>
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
