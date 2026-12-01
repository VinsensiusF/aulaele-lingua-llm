import { describe, expect, it } from "vitest";
import { STORIES } from "@/data/stories";
import { tokenize } from "@/lib/story-tokens";

describe("story tokenizer", () => {
  it("matches the longest glossary phrase and keeps punctuation outside", () => {
    const pieces = tokenize("Come y vuelve a dormir. ¡Vuelve!", { vuelve: "comes back", "vuelve a dormir": "goes back to sleep" });
    expect(pieces.filter((p) => p.key).map((p) => [p.text, p.key])).toEqual([["vuelve a dormir", "vuelve a dormir"], ["Vuelve", "vuelve"]]);
    expect(pieces.map((p) => p.text).join("")).toBe("Come y vuelve a dormir. ¡Vuelve!");
  });
});

describe("stories", () => {
  it.each(STORIES.map((s) => [s.id, s] as const))("%s: every glossary entry appears in the text and questions are valid", (_, s) => {
    const used = new Set(s.paragraphs.flatMap((p) => tokenize(p, s.glossary).filter((x) => x.key).map((x) => x.key)));
    for (const key of Object.keys(s.glossary)) expect(used, key).toContain(key);
    for (const q of s.questions) expect(q.options[q.answer]).toBeTruthy();
  });
});
