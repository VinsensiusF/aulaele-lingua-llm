"use client";

import { read, write } from "./store";
import { resetCard } from "./srs";

// The mistake notebook: every wrong answer is written down once (repeats bump a counter)
// and becomes a review card, so the things you get wrong come back until you get them right.

export type Mistake = { id: string; prompt: string; answer: string; given: string; source: string; at: number; count: number };
export const MISTAKES_KEY = "st-mistakes-v1";

export const getMistakes = () => read<Record<string, Mistake>>(MISTAKES_KEY, {});

export function logMistake(m: { id: string; prompt: string; answer: string; given: string; source: string }) {
  const all = getMistakes();
  const prev = all[m.id];
  all[m.id] = { ...m, at: Date.now(), count: (prev?.count ?? 0) + 1 };
  write(MISTAKES_KEY, all);
  resetCard({ id: `m:${m.id}`, front: m.prompt, back: m.answer, note: m.given ? `You wrote: ${m.given}` : undefined, kind: "mistake", source: m.source });
}

export function removeMistake(id: string) {
  const all = getMistakes();
  delete all[id];
  write(MISTAKES_KEY, all);
}
