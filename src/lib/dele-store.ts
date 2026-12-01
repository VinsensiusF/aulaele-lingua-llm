"use client";

import { parseAs } from "./store";

export type DeleAttempt = {
  examId: string;
  at: number;
  reading?: number;
  listening?: number;
  writing?: number;
  speaking?: number;
};

const KEY = "st-dele-v1";

export function getAttempts(): DeleAttempt[] {
  try {
    return parseAs<DeleAttempt[]>(localStorage.getItem(KEY), []).filter((a) => a && typeof a === "object");
  } catch {
    return [];
  }
}

export function saveAttempt(a: DeleAttempt) {
  try {
    localStorage.setItem(KEY, JSON.stringify([a, ...getAttempts()].slice(0, 20)));
  } catch {}
}
