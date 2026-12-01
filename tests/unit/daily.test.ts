import { describe, expect, it } from "vitest";
import { dailyQuestions, seeded, unitsReached, DAILY_SIZE } from "@/lib/daily";

describe("daily challenge", () => {
  it("gives everyone at the same stage the same set on the same day", () => {
    const units = unitsReached(["a2-u3"]);
    expect(dailyQuestions("2026-12-01", units)).toEqual(dailyQuestions("2026-12-01", units));
    expect(dailyQuestions("2026-12-01", units)).not.toEqual(dailyQuestions("2026-12-02", units));
  });
  it("has 8 questions mixing grammar, vocabulary, verbs and listening", () => {
    const qs = dailyQuestions("2026-12-01", unitsReached([]));
    expect(qs).toHaveLength(DAILY_SIZE);
    expect(new Set(qs.map((q) => q.skill))).toEqual(new Set(["Grammar", "Vocabulary", "Verbs", "Listening"]));
    for (const q of qs) if (q.kind === "choice") expect(q.options[q.answer]).toBeTruthy();
  });
  it("only uses units up to the furthest one started", () => {
    expect(unitsReached([])).toEqual(["a1-u0", "a1-u1", "a1-u2"]);
    expect(unitsReached(["a1-u5"]).at(-1)).toBe("a1-u5");
  });
  it("seeded random numbers are deterministic and in [0, 1)", () => {
    const a = seeded("x"), b = seeded("x");
    const xs = Array.from({ length: 5 }, a);
    expect(xs).toEqual(Array.from({ length: 5 }, b));
    expect(xs.every((x) => x >= 0 && x < 1)).toBe(true);
  });
});
