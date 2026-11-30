import type { MockExam } from "@/lib/types";
import { mock1 } from "./mock1";

export const EXAMS: MockExam[] = [mock1];

export function getExam(id: string) {
  return EXAMS.find((e) => e.id === id);
}

/** DELE A2: each paper is worth 25 points; pass = at least 30/50 in reading+writing AND 30/50 in listening+speaking. */
export function deleResult(s: { reading: number; listening: number; writing: number; speaking: number }) {
  const group1 = s.reading + s.writing;
  const group2 = s.listening + s.speaking;
  return { group1, group2, total: group1 + group2, passed: group1 >= 30 && group2 >= 30 };
}

/** Reading and listening have 25 items, so each correct answer is one point. */
export const toPoints = (correct: number, total: number) => Math.round((correct / total) * 25 * 10) / 10;
