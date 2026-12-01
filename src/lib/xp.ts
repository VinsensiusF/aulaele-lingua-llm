"use client";

// XP and daily streak, kept in the browser. Like a gym punch card: one stamp per day you practise.
const KEY = "st-xp-v1";
type XpState = { xp: number; days: string[] }; // days = ISO dates with activity

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time

function read(): XpState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { xp: Number(s?.xp) || 0, days: Array.isArray(s?.days) ? s.days.filter((d: unknown) => typeof d === "string") : [] };
  } catch {
    return { xp: 0, days: [] };
  }
}

export function addXp(points: number) {
  if (points <= 0) return;
  const s = read();
  s.xp += points;
  const d = today();
  if (!s.days.includes(d)) s.days = [...s.days, d].slice(-400);
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
  window.dispatchEvent(new Event("st-xp"));
}

export function getXp() {
  const s = read();
  // Streak: consecutive days ending today (or yesterday, so it isn't lost before you play today).
  const set = new Set(s.days);
  const day = new Date();
  if (!set.has(today())) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (set.has(day.toLocaleDateString("en-CA"))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return { xp: s.xp, streak, playedToday: set.has(today()) };
}

const BEST = "st-best-v1";
export function saveBest(game: string, score: number): boolean {
  try {
    const all = JSON.parse(localStorage.getItem(BEST) || "{}");
    if ((all[game] ?? 0) >= score) return false;
    all[game] = score;
    localStorage.setItem(BEST, JSON.stringify(all));
    return true;
  } catch {
    return false;
  }
}
export function getBest(game: string): number {
  try {
    return JSON.parse(localStorage.getItem(BEST) || "{}")[game] ?? 0;
  } catch {
    return 0;
  }
}
