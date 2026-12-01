// Pure helpers that turn the learner's local data into chart rows. No React, so they are unit-tested.

import type { Card } from "./srs";
import type { Mistake } from "./mistakes";
import { INTERVALS } from "./srs";

const iso = (d: Date) => d.toLocaleDateString("en-CA");

/** Practice calendar: `weeks` columns of Monday..Sunday ending with the week of `today` (YYYY-MM-DD). */
export function activityWeeks(days: string[], today: string, weeks = 12) {
  const set = new Set(days);
  const [y, m, d] = today.split("-").map(Number);
  const end = new Date(y, m - 1, d);
  const start = new Date(end);
  start.setDate(end.getDate() - ((end.getDay() + 6) % 7) - 7 * (weeks - 1)); // Monday, `weeks` weeks back
  const cols: { date: string; active: boolean; future: boolean }[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + w * 7 + i);
      const date = iso(day);
      col.push({ date, active: set.has(date), future: date > today });
    }
    cols.push(col);
  }
  const active = cols.flat().filter((c) => c.active).length;
  return { cols, active };
}

/** Oldest-first scores for a skill's recent results (stored newest first). */
export const trend = (entries: { pct: number; at: number }[] | undefined) => (Array.isArray(entries) ? [...entries].reverse() : []);

/** Mistakes grouped by where they happened, most first. `open` counts ones not yet fixed. */
export function mistakesBySource(mistakes: Record<string, Mistake>) {
  const by = new Map<string, number>();
  for (const m of Object.values(mistakes)) by.set(m.source || "Other", (by.get(m.source || "Other") ?? 0) + 1);
  return [...by].map(([source, count]) => ({ source, count })).sort((a, b) => b.count - a.count || a.source.localeCompare(b.source));
}

/** Review cards per Leitner box, with the box's interval as a label. */
export function deckByBox(cards: Record<string, Card>) {
  const counts = INTERVALS.map(() => 0);
  for (const c of Object.values(cards)) counts[Math.max(0, Math.min(INTERVALS.length - 1, c.box))]++;
  return INTERVALS.map((days, box) => ({ box, label: days === 0 ? "new" : days < 30 ? `${days}d` : `${Math.round(days / 30)}mo`, count: counts[box] }));
}
