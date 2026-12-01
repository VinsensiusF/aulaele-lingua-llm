import { describe, expect, it } from "vitest";
import { UNITS } from "@/data/curriculum";
import { getUnitContent } from "@/data/units";
import { SORTS } from "@/data/sorts";

describe("course content", () => {
  it.each(UNITS.map((u) => u.id))("%s has complete, consistent content", (id) => {
    const c = getUnitContent(id);
    expect(c).toBeTruthy();
    expect(c!.grammar.length).toBeGreaterThan(0);
    expect(c!.vocab.length).toBeGreaterThan(5);
    for (const g of c!.grammar)
      for (const e of g.exercises) {
        if (e.kind === "choice") expect(e.answer).toBeLessThan(e.options.length);
        if (e.kind === "fill") expect(e.prompt).toContain("___");
        if (e.kind === "order") expect([...e.words].sort()).toEqual(e.answer.split(" ").sort());
      }
  });

  it("sorting sets never put a word in two groups", () => {
    for (const s of SORTS) {
      const all = s.groups.flatMap((g) => g.items);
      expect(new Set(all).size).toBe(all.length);
    }
  });
});

import { SCENARIOS } from "@/data/scenarios";

describe("real-life scenarios", () => {
  it("each is anchored to a real unit at the right level, with unique ids", () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
    for (const s of SCENARIOS) {
      const unit = UNITS.find((u) => u.id === s.unitId);
      expect(unit, s.id).toBeTruthy();
      expect(unit!.level).toBe(s.level);
      expect(s.phrases.length).toBeGreaterThan(2);
    }
  });
});
