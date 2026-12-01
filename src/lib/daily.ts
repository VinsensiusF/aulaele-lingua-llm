import { UNITS } from "@/data/curriculum";
import { COMMON_VERBS, conjugate } from "./conjugate";
import { quizPool, vocabPool } from "./game-pool";

// The daily challenge is the same for everyone on a given date and level band, like a newspaper
// crossword: a seeded shuffle picks 8 mixed questions from the units you've reached.

export type DailyQ =
  | { kind: "choice"; id: string; skill: string; prompt: string; options: string[]; answer: number }
  | { kind: "type"; id: string; skill: string; prompt: string; answers: string[]; listen?: string };

export const DAILY_KEY = "st-daily-v1"; // { "YYYY-MM-DD": score 0..8 }
export const DAILY_SIZE = 8;
const CORE_TENSES = ["presente", "indefinido", "imperfecto", "perfecto", "futuro"];

export const todayKey = (d = new Date()) => d.toLocaleDateString("en-CA");

/** Small deterministic PRNG (mulberry32) seeded from a string. */
export function seeded(seed: string) {
  let h = 1779033703;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 3432918353) >>> 0;
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T,>(rand: () => number, a: T[]) => a[Math.floor(rand() * a.length)];
function shuffle<T>(rand: () => number, a: T[]) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** Units in play: everything up to the furthest unit started (at least the first three A1 units). */
export function unitsReached(started: string[]) {
  const idx = Math.max(3, ...started.map((id) => UNITS.findIndex((u) => u.id === id) + 1));
  return UNITS.slice(0, idx).map((u) => u.id);
}

export function dailyQuestions(date: string, unitIds: string[]): DailyQ[] {
  const rand = seeded(`${date}|${unitIds.length}`);
  const out: DailyQ[] = [];

  // 3 grammar questions from the units
  for (const q of shuffle(rand, quizPool(unitIds)).slice(0, 3)) {
    if (q.kind === "choice") out.push({ kind: "choice", id: q.id, skill: "Grammar", prompt: q.prompt, options: q.options, answer: q.answer });
    else out.push({ kind: "type", id: q.id, skill: "Grammar", prompt: q.prompt, answers: q.answers });
  }

  // 2 vocabulary: meaning → Spanish, multiple choice
  const vocab = shuffle(rand, vocabPool(unitIds).filter((v) => !v.es.includes("/")));
  for (const v of vocab.slice(0, 2)) {
    const wrong = shuffle(rand, vocab.filter((w) => w.es !== v.es)).slice(0, 3).map((w) => w.es);
    const options = shuffle(rand, [v.es, ...wrong]);
    out.push({ kind: "choice", id: `w:${v.es}`, skill: "Vocabulary", prompt: `How do you say “${v.en}”?`, options, answer: options.indexOf(v.es) });
  }

  // 2 verb forms
  for (let k = 0; k < 2; k++) {
    const verb = pick(rand, COMMON_VERBS.filter((v) => !v.endsWith("se")).slice(0, 60));
    const c = conjugate(verb)!;
    const tense = c.tenses.find((t) => t.id === pick(rand, CORE_TENSES))!;
    const p = Math.floor(rand() * 6);
    out.push({ kind: "type", id: `conj:${verb}:${tense.id}:${p}`, skill: "Verbs", prompt: `${verb} · ${tense.name} · ${tense.persons[p]}: ___`, answers: [tense.forms[p].form] });
  }

  // 1 listening: hear a word, type it
  const listen = vocab.find((v) => /^(el|la|los|las)?\s?[a-záéíóúñ]{4,12}$/i.test(v.es) && !out.some((q) => q.id === `w:${v.es}`));
  if (listen) {
    const word = listen.es.replace(/^(el|la|los|las)\s+/i, "");
    out.push({ kind: "type", id: `l:${word}`, skill: "Listening", prompt: "Listen and type the word you hear.", answers: [word], listen: word });
  }
  return out.slice(0, DAILY_SIZE);
}
