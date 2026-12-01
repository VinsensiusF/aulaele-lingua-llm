import { describe, expect, it } from "vitest";
import { parseAs, sameShape } from "@/lib/store";

describe("stored data parsing", () => {
  it("keeps values with the expected shape", () => {
    expect(parseAs('{"a":1}', {})).toEqual({ a: 1 });
    expect(parseAs("[1,2]", [] as number[])).toEqual([1, 2]);
    expect(parseAs('"es"', "en")).toBe("es");
    expect(parseAs('{"unitId":"a1-u1"}', null)).toEqual({ unitId: "a1-u1" });
  });

  it("falls back on missing, broken or wrong-shaped data", () => {
    expect(parseAs(null, [])).toEqual([]);
    expect(parseAs("not json", {})).toEqual({});
    expect(parseAs("null", {})).toEqual({});
    expect(parseAs("[]", {})).toEqual({});
    expect(parseAs('{"a":1}', [])).toEqual([]);
    expect(parseAs("42", "en")).toBe("en");
    expect(parseAs("[1]", null)).toBeNull();
  });

  it("sameShape tells arrays from objects", () => {
    expect(sameShape([], {})).toBe(false);
    expect(sameShape({}, [])).toBe(false);
    expect(sameShape(null, {})).toBe(false);
  });
});
