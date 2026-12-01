import { getUnitContent } from "@/data/units";
import type { Exercise, VocabItem } from "./types";

export type QuizItem = Extract<Exercise, { kind: "choice" | "fill" }> & { unitId: string };

export function quizPool(unitIds: string[]): QuizItem[] {
  return unitIds.flatMap((id) =>
    (getUnitContent(id)?.grammar ?? []).flatMap((g) =>
      g.exercises.filter((e): e is Extract<Exercise, { kind: "choice" | "fill" }> => e.kind !== "order").map((e) => ({ ...e, unitId: id, id: `${id}-${g.id}-${e.id}` })),
    ),
  );
}

export function vocabPool(unitIds: string[]): VocabItem[] {
  return unitIds.flatMap((id) => getUnitContent(id)?.vocab ?? []);
}

/** Single words suitable for scramble / dictation: "el viaje" → "viaje"; skips phrases and "a / b" pairs. */
export function singleWords(vocab: VocabItem[]) {
  const out: { word: string; en: string }[] = [];
  for (const v of vocab) {
    if (v.es.includes("/") || v.es.includes("...") || v.es.includes("(")) continue;
    const word = v.es.replace(/^(el|la|los|las|un|una)\s+/i, "");
    if (/^[a-záéíóúüñ]{4,12}$/i.test(word)) out.push({ word: word.toLowerCase(), en: v.en });
  }
  return out;
}

/** Fisher-Yates with Math.random: games are client-only, so a different order each round is the point. */
export function shuffled<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
