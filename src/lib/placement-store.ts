"use client";

import { parseAs } from "./store";

const KEY = "st-placement-v1";

export function savePlacement(unitId: string | null) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ unitId, at: Date.now() }));
  } catch {}
  window.dispatchEvent(new Event("st-progress"));
}

export function getPlacement(): { unitId: string | null } | null {
  try {
    return parseAs<{ unitId: string | null } | null>(localStorage.getItem(KEY), null);
  } catch {
    return null;
  }
}
