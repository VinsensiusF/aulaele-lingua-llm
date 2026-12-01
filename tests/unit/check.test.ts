import { describe, expect, it } from "vitest";
import { checkText, countWords } from "@/lib/check";

describe("checkText", () => {
  it("accepts answers regardless of case and punctuation", () => {
    expect(checkText("  ¿Estabas? ", ["estabas"])).toBe("correct");
  });
  it("flags missing accents as nearly right", () => {
    expect(checkText("habia", ["había"])).toBe("accent");
  });
  it("rejects wrong answers", () => {
    expect(checkText("hubo", ["había"])).toBe("wrong");
  });
  it("accepts any of several answers", () => {
    expect(checkText("necesita", ["busca", "necesita"])).toBe("correct");
  });
  it("counts words", () => {
    expect(countWords(" Hola,  ¿qué tal? ")).toBe(3);
  });
});
