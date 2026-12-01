// Per-client daily cap on AI calls so one user can't drain the shared free Gemini quota.
// In-memory: resets when the serverless instance restarts. Good enough for milestone 1;
// a Supabase-backed counter replaces it before public launch.

const DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT_PER_USER || 60);
const hits = new Map<string, { day: string; n: number }>();

export function takeAiCredit(clientId: string): { ok: boolean; remaining: number } {
  const day = new Date().toISOString().slice(0, 10);
  if (hits.size > 10_000) for (const [k, v] of hits) if (v.day !== day) hits.delete(k);
  const cur = hits.get(clientId);
  const n = cur && cur.day === day ? cur.n : 0;
  if (n >= DAILY_LIMIT) return { ok: false, remaining: 0 };
  hits.set(clientId, { day, n: n + 1 });
  return { ok: true, remaining: DAILY_LIMIT - n - 1 };
}

export function clientIdFrom(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
}
