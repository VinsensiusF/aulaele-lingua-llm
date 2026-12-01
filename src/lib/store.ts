"use client";

import { useSyncExternalStore } from "react";

// Tiny localStorage store: read/write JSON and tell open components that something changed.
// Everything stays in the learner's browser, like progress and XP.

/** True when `value` has the same basic shape as `fallback`: array, plain object, or the same primitive type. */
export function sameShape(value: unknown, fallback: unknown): boolean {
  if (Array.isArray(fallback)) return Array.isArray(value);
  if (fallback !== null && typeof fallback === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  if (fallback === null) return value === null || (typeof value === "object" && !Array.isArray(value));
  return typeof value === typeof fallback;
}

/** Parse stored JSON, falling back when it is missing, broken or the wrong shape (old versions, hand edits). */
export function parseAs<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const value: unknown = JSON.parse(raw);
    return sameShape(value, fallback) ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

export function read<T>(key: string, fallback: T): T {
  try {
    return parseAs(localStorage.getItem(key), fallback);
  } catch {
    return fallback;
  }
}

export function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage blocked: nothing is kept */
  }
  window.dispatchEvent(new Event(`st-store:${key}`));
}

/** Re-renders when `key` changes. Returns the raw JSON string so snapshots compare cheaply. */
export function useStored<T>(key: string, fallback: T): T {
  const raw = useSyncExternalStore(
    (cb) => {
      const ev = `st-store:${key}`;
      window.addEventListener(ev, cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener(ev, cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
  return parseAs(raw, fallback);
}
