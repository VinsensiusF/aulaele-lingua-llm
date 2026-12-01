"use client";

import { useSyncExternalStore } from "react";

// Tiny localStorage store: read/write JSON and tell open components that something changed.
// Everything stays in the learner's browser, like progress and XP.

export function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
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
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
