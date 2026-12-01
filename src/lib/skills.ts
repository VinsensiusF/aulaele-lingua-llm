"use client";

import { read, write } from "./store";

// Recent results per skill (0-100), newest first, for the progress dashboard.
export type Skill = "reading" | "listening" | "writing" | "speaking" | "grammar" | "vocab";
export const SKILLS_KEY = "st-skills-v1";
const KEEP = 20;

export const getSkills = () => read<Partial<Record<Skill, { pct: number; at: number }[]>>>(SKILLS_KEY, {});

export function logSkill(skill: Skill, pct: number) {
  const all = getSkills();
  all[skill] = [{ pct: Math.max(0, Math.min(100, Math.round(pct))), at: Date.now() }, ...(all[skill] ?? [])].slice(0, KEEP);
  write(SKILLS_KEY, all);
}

/** Which skill a unit activity trains, from its progress section name. */
export function skillOfSection(section: string): Skill | null {
  if (section.startsWith("grammar")) return "grammar";
  if (section.startsWith("reading")) return "reading";
  if (section.startsWith("writing")) return "writing";
  if (section.startsWith("speaking") || section.startsWith("pron")) return "speaking";
  if (section.startsWith("vocab")) return "vocab";
  return null;
}
