"use client";

import { useEffect, useState } from "react";
import type { SortSet } from "@/data/sorts";
import { shuffled } from "@/lib/game-pool";
import GameEnd from "./GameEnd";
import SetPicker from "./SetPicker";

export default function GroupSort({ level, onExit }: { level: "A1" | "all"; onExit: () => void }) {
  const [set, setSet] = useState<SortSet | null>(null);
  const [round, setRound] = useState(0);
  if (!set) return <SetPicker level={level} onPick={setSet} hint="Drag each word into its group, or tap a word and then a group." />;
  return <Round key={round} set={set} onAgain={() => setRound(round + 1)} onExit={onExit} />;
}

function Round({ set, onAgain, onExit }: { set: SortSet; onAgain: () => void; onExit: () => void }) {
  const [items] = useState(() => shuffled(set.groups.flatMap((g, gi) => g.items.map((text) => ({ text, gi })))));
  const [placed, setPlaced] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [secs, setSecs] = useState(0);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (checked) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [checked]);

  function place(text: string, gi: number | null) {
    if (checked) return;
    setPlaced((p) => {
      const n = { ...p };
      if (gi === null) delete n[text];
      else n[text] = gi;
      return n;
    });
    setSelected(null);
  }

  const pool = items.filter((i) => placed[i.text] === undefined);
  const right = items.filter((i) => placed[i.text] === i.gi).length;
  // 10 points per correct word, plus a speed bonus if every word is right.
  const score = right * 10 + (right === items.length ? Math.max(0, 120 - secs) : 0);

  const chip = (text: string, gi?: number) => {
    const mark = checked && gi !== undefined ? (items.find((i) => i.text === text)!.gi === gi ? "border-good bg-good/10" : "border-bad bg-bad/10 line-through") : "";
    return (
      <button
        key={text}
        lang="es"
        draggable={!checked}
        onDragStart={(e) => e.dataTransfer.setData("text/plain", text)}
        onClick={() => (gi === undefined ? setSelected(selected === text ? null : text) : place(text, null))}
        className={`chip ${selected === text ? "chip-on" : ""} ${mark}`}
      >
        {text}
      </button>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm">
        <span className="font-semibold">{set.title}</span>
        <span className="font-mono">⏱ {secs}s</span>
      </div>
      <div className="flex min-h-14 flex-wrap gap-2 rounded-2xl bg-soft p-3" data-testid="sort-pool">
        {pool.map((i) => chip(i.text))}
        {!pool.length && !checked && <span className="text-sm text-muted">All placed. Check your answers!</span>}
      </div>
      <div className={`grid gap-3 ${set.groups.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {set.groups.map((g, gi) => (
          <div
            key={g.name}
            data-testid={`group-${gi}`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => place(e.dataTransfer.getData("text/plain"), gi)}
            onClick={(e) => e.target === e.currentTarget && selected && place(selected, gi)}
            className={`min-h-40 rounded-2xl border-2 border-dashed p-3 ${selected ? "border-accent" : "border-line"}`}
          >
            <div lang="es" className="pointer-events-none mb-2 text-center font-semibold">{g.name}</div>
            <div className="flex flex-wrap gap-2" onClick={(e) => e.target === e.currentTarget && selected && place(selected, gi)}>
              {items.filter((i) => placed[i.text] === gi).map((i) => chip(i.text, gi))}
            </div>
          </div>
        ))}
      </div>
      {!checked ? (
        <button className="btn-primary w-full" disabled={pool.length > 0} onClick={() => setChecked(true)}>Check</button>
      ) : (
        <GameEnd game={`sort-${set.id}`} score={score} detail={`${right} / ${items.length} in the right group · ${secs}s`} xp={Math.round(score / 10)} onAgain={onAgain} onExit={onExit} />
      )}
    </div>
  );
}
