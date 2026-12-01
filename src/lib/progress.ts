"use client";

import { getSupabase } from "./supabase";
import { parseAs } from "./store";
import { addXp } from "./xp";
import { logSkill, skillOfSection } from "./skills";

// Progress lives in localStorage first (works offline, no account) and syncs to Supabase when signed in.
// Key: `${unitId}:${section}` → best score 0..100.

export type ProgressMap = Record<string, number>;
const KEY = "st-progress-v1";

function readLocal(): ProgressMap {
  try {
    return parseAs<ProgressMap>(localStorage.getItem(KEY), {});
  } catch {
    return {};
  }
}

function writeLocal(p: ProgressMap) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage blocked: progress just isn't kept */
  }
}

export function getProgress(): ProgressMap {
  return readLocal();
}

export async function saveScore(unitId: string, section: string, score: number) {
  addXp(Math.round(score / 10)); // every completed activity counts towards XP and the streak
  const skill = skillOfSection(section);
  if (skill) logSkill(skill, score);
  const p = readLocal();
  const k = `${unitId}:${section}`;
  if ((p[k] ?? -1) >= score) return;
  p[k] = score;
  writeLocal(p);
  window.dispatchEvent(new Event("st-progress"));

  const sb = getSupabase();
  if (!sb) return;
  const { data } = await sb.auth.getUser();
  if (!data.user) return;
  await sb.from("progress").upsert(
    { user_id: data.user.id, unit_id: unitId, section, score, updated_at: new Date().toISOString() },
    { onConflict: "user_id,unit_id,section" },
  );
}

/** After sign-in: merge server and local progress, keeping the best score of each. */
export async function syncProgress() {
  const sb = getSupabase();
  if (!sb) return;
  const { data: u } = await sb.auth.getUser();
  if (!u.user) return;
  const { data } = await sb.from("progress").select("unit_id, section, score");
  const local = readLocal();
  for (const row of data ?? []) {
    const k = `${row.unit_id}:${row.section}`;
    local[k] = Math.max(local[k] ?? 0, row.score);
  }
  writeLocal(local);
  const rows = Object.entries(local).map(([k, score]) => {
    const [unit_id, section] = k.split(":");
    return { user_id: u.user!.id, unit_id, section, score, updated_at: new Date().toISOString() };
  });
  if (rows.length) await sb.from("progress").upsert(rows, { onConflict: "user_id,unit_id,section" });
  window.dispatchEvent(new Event("st-progress"));
}
