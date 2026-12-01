import { getUnitContent } from "@/data/units";

// Pronunciation check without paid AI: the browser's speech recogniser writes down what it heard,
// and we line that up word by word with the target sentence. If a word was heard, it was clear
// enough for a listener; a missed or swapped word shows where to practise. Like a dictation in reverse.

const clean = (w: string) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export function tokens(s: string) {
  return s.split(/\s+/).map((raw) => ({ raw, key: clean(raw) })).filter((t) => t.key);
}

/** Longest common subsequence between target and heard words; matched target words are "ok". */
export function scoreSpeech(target: string, heard: string) {
  const t = tokens(target);
  const h = tokens(heard).map((x) => x.key);
  const dp = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--)
    for (let j = h.length - 1; j >= 0; j--) dp[i][j] = t[i].key === h[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array<boolean>(t.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < t.length && j < h.length) {
    if (t[i].key === h[j]) {
      ok[i] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const words = t.map((w, k) => ({ word: w.raw, ok: ok[k] }));
  const score = t.length ? Math.round((ok.filter(Boolean).length / t.length) * 100) : 0;
  return { words, score };
}

/** Short practice sentences from the units: word-order answers, reading sentences and tutor openers. */
export function practiceSentences(unitIds: string[]) {
  const out = new Set<string>();
  for (const id of unitIds) {
    const c = getUnitContent(id);
    if (!c) continue;
    for (const g of c.grammar) for (const e of g.exercises) if (e.kind === "order") out.add(e.answer.endsWith(".") || e.answer.endsWith("?") ? e.answer : e.answer + ".");
    for (const r of c.reading)
      for (const s of r.text.replace(/\n+/g, " ").split(/(?<=[.!?])\s+/)) {
        const n = s.split(/\s+/).length;
        if (n >= 5 && n <= 14 && !/[«»"]/.test(s)) out.add(s.trim());
      }
    for (const s of c.speaking) if (s.opener.split(/\s+/).length <= 16) out.add(s.opener);
  }
  return [...out];
}
