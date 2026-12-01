"use client";

import { read, write } from "./store";

// Spaced repetition in the Leitner style: each card sits in a box, and a higher box means a longer
// wait before you see it again. Like moving flashcards to the back of a shoebox when you know them.

export type Card = { id: string; front: string; back: string; note?: string; kind: "vocab" | "mistake" | "verb"; source?: string; box: number; due: number; added: number };
export type Rating = "again" | "hard" | "good" | "easy";

export const SRS_KEY = "st-srs-v1";
const DAY = 86_400_000;
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120]; // days for boxes 0..7

export const getCards = () => read<Record<string, Card>>(SRS_KEY, {});

export function addCards(cards: Omit<Card, "box" | "due" | "added">[]) {
  const all = getCards();
  let added = 0;
  const now = Date.now();
  for (const c of cards) {
    if (all[c.id]) continue;
    all[c.id] = { ...c, box: 0, due: now, added: now };
    added++;
  }
  if (added) write(SRS_KEY, all);
  return added;
}

/** A mistake made again sends its card back to box 0 so it comes up today. */
export function resetCard(c: Omit<Card, "box" | "due" | "added">) {
  const all = getCards();
  const now = Date.now();
  all[c.id] = { ...(all[c.id] ?? { added: now }), ...c, box: 0, due: now };
  write(SRS_KEY, all);
}

export function removeCard(id: string) {
  const all = getCards();
  delete all[id];
  write(SRS_KEY, all);
}

export function dueCards(cards = getCards(), now = Date.now()) {
  return Object.values(cards).filter((c) => c.due <= now).sort((a, b) => a.due - b.due);
}

export function nextBox(box: number, r: Rating) {
  if (r === "again") return 0;
  if (r === "hard") return Math.max(1, box);
  return Math.min(INTERVALS.length - 1, box + (r === "easy" ? 2 : 1));
}

export function review(id: string, r: Rating) {
  const all = getCards();
  const c = all[id];
  if (!c) return;
  c.box = nextBox(c.box, r);
  // "again" comes back in 1 minute, within this same session.
  c.due = r === "again" ? Date.now() + 60_000 : Date.now() + INTERVALS[c.box] * DAY;
  write(SRS_KEY, all);
}

export const intervalLabel = (box: number) => (INTERVALS[box] === 0 ? "today" : INTERVALS[box] === 1 ? "1 day" : `${INTERVALS[box]} days`);

/** Word cards ask for the Spanish: you see the meaning and say the word. */
export const vocabCards = (unitId: string, items: { es: string; en: string; example?: string }[]) =>
  items.map((v) => ({ id: `w:${v.es}`, front: v.en, back: v.es, note: v.example, kind: "vocab" as const, source: unitId }));
