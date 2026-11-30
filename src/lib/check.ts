// Answer checking for drills. Runs in the browser, so drills cost nothing per learner.

const stripAccents = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[¿?¡!.,;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export type CheckResult = "correct" | "accent" | "wrong";

/** "accent" means right except for missing or wrong accents: counted as correct but flagged. */
export function checkText(input: string, accepted: string[]): CheckResult {
  const n = normalize(input);
  if (accepted.some((a) => normalize(a) === n)) return "correct";
  if (accepted.some((a) => stripAccents(normalize(a)) === stripAccents(n))) return "accent";
  return "wrong";
}

export function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
