"use client";

import { useSyncExternalStore } from "react";
import { getXp } from "@/lib/xp";

const subscribe = (cb: () => void) => {
  window.addEventListener("st-xp", cb);
  return () => window.removeEventListener("st-xp", cb);
};

export default function XpBadge() {
  const snap = useSyncExternalStore(subscribe, () => JSON.stringify(getXp()), () => "null");
  const s = JSON.parse(snap) as ReturnType<typeof getXp> | null;
  if (!s || s.xp === 0) return null;
  return (
    <span className="hidden items-center gap-2 text-xs sm:flex" title={s.playedToday ? "You practised today" : "Play today to keep your streak"}>
      <span className={s.playedToday ? "" : "opacity-50"}>🔥 {s.streak}</span>
      <span className="font-semibold">{s.xp} XP</span>
    </span>
  );
}
