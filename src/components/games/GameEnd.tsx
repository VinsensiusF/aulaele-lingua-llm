"use client";

import { useEffect, useRef, useState } from "react";
import { addXp, getBest, saveBest } from "@/lib/xp";
import { logSkill, type Skill } from "@/lib/skills";

/** Shared end screen: awards XP once, records best score. */
export default function GameEnd({ game, score, detail, xp, onAgain, onExit, skill }: { game: string; score: number; detail: string; xp: number; onAgain: () => void; onExit: () => void; skill?: { name: Skill; pct: number } }) {
  const [prevBest] = useState(() => getBest(game));
  const record = score > prevBest;
  const saved = useRef(false);
  useEffect(() => {
    // Guard so XP is awarded once even when React mounts effects twice in development.
    if (saved.current) return;
    saved.current = true;
    addXp(xp);
    saveBest(game, score);
    if (skill) logSkill(skill.name, skill.pct);
  }, [game, score, xp, skill]);
  return (
    <div className="space-y-4 rounded-2xl border border-line p-6 text-center">
      <div className="text-4xl font-bold">{score}</div>
      <div className="text-muted">{detail}</div>
      {record && prevBest > 0 && <div className="font-semibold text-accent">New personal best!</div>}
      {!record && <div className="text-sm text-muted">Best: {prevBest}</div>}
      <div className="font-semibold text-good">+{xp} XP</div>
      <div className="flex justify-center gap-3">
        <button className="btn-primary" onClick={onAgain}>Play again</button>
        <button className="btn-secondary" onClick={onExit}>Other games</button>
      </div>
    </div>
  );
}
