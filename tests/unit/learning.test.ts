import { describe, expect, it } from "vitest";
import { scoreSpeech } from "@/lib/pronounce";
import { nextBox } from "@/lib/srs";
import { points } from "@/lib/live/protocol";
import { recommendStart, PLACEMENT } from "@/data/placement";
import { deleResult } from "@/data/dele";

describe("pronunciation scoring", () => {
  it("marks each target word heard, ignoring accents and punctuation", () => {
    const r = scoreSpeech("¿Qué estabas haciendo a las diez?", "que haciendo a las diez");
    expect(r.words.map((w) => w.ok)).toEqual([true, false, true, true, true, true]);
    expect(r.score).toBe(83);
  });
  it("scores zero when nothing was heard", () => {
    expect(scoreSpeech("Me levanto temprano.", "").score).toBe(0);
  });
});

describe("spaced repetition", () => {
  it("moves cards between boxes by rating", () => {
    expect(nextBox(3, "again")).toBe(0);
    expect(nextBox(0, "hard")).toBe(1);
    expect(nextBox(2, "good")).toBe(3);
    expect(nextBox(2, "easy")).toBe(4);
    expect(nextBox(7, "easy")).toBe(7);
  });
});

describe("live quiz scoring", () => {
  it("rewards speed between 500 and 1000 points", () => {
    expect(points(true, 20_000, 20_000)).toBe(1000);
    expect(points(true, 0, 20_000)).toBe(500);
    expect(points(true, 10_000, 20_000)).toBe(750);
    expect(points(false, 20_000, 20_000)).toBe(0);
  });
});

describe("placement test", () => {
  it("recommends the first unit the learner misses twice", () => {
    const answers = PLACEMENT.map((_, i) => i < 5);
    expect(recommendStart(answers)).toBe(PLACEMENT[5].unitId);
  });
  it("returns null when everything is right", () => {
    expect(recommendStart(PLACEMENT.map(() => true))).toBeNull();
  });
});

describe("DELE result", () => {
  it("needs 30/50 in both groups to pass", () => {
    expect(deleResult({ reading: 15, writing: 15, listening: 15, speaking: 15 }).passed).toBe(true);
    expect(deleResult({ reading: 25, writing: 25, listening: 10, speaking: 10 }).passed).toBe(false);
  });
});
