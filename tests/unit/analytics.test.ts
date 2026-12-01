import { describe, expect, it } from "vitest";
import { activityWeeks, deckByBox, mistakesBySource, trend } from "@/lib/analytics";
import type { Card } from "@/lib/srs";
import type { Mistake } from "@/lib/mistakes";

describe("activityWeeks", () => {
  it("builds 12 Monday-first weeks ending with today's week", () => {
    const { cols, active } = activityWeeks(["2026-12-01", "2026-11-30", "2026-01-01"], "2026-12-01"); // a Tuesday
    expect(cols).toHaveLength(12);
    expect(cols.every((c) => c.length === 7)).toBe(true);
    const last = cols.at(-1)!;
    expect(last[0].date).toBe("2026-11-30"); // Monday
    expect(last[1]).toMatchObject({ date: "2026-12-01", active: true, future: false });
    expect(last[2].future).toBe(true);
    expect(cols[0][0].date).toBe("2026-09-14");
    expect(active).toBe(2); // the January day is outside the window
  });
});

describe("chart rows", () => {
  it("orders skill results oldest first", () => {
    expect(trend([{ pct: 90, at: 3 }, { pct: 50, at: 1 }]).map((p) => p.pct)).toEqual([50, 90]);
    expect(trend(undefined)).toEqual([]);
  });

  it("counts review cards per Leitner box", () => {
    const c = (id: string, box: number) => [id, { id, front: "", back: "", kind: "vocab", box, due: 0, added: 0 } as Card] as const;
    const rows = deckByBox(Object.fromEntries([c("a", 0), c("b", 0), c("c", 3), c("d", 7)]));
    expect(rows.map((r) => r.count)).toEqual([2, 0, 0, 1, 0, 0, 0, 1]);
    expect(rows.map((r) => r.label)).toEqual(["new", "1d", "3d", "7d", "14d", "1mo", "2mo", "4mo"]);
  });

  it("groups mistakes by source, most first", () => {
    const m = (id: string, source: string) => [id, { id, source, prompt: "", answer: "", given: "", at: 0, count: 1 } as Mistake] as const;
    const rows = mistakesBySource(Object.fromEntries([m("1", "Conjugator"), m("2", "Unit A1-3"), m("3", "Conjugator"), m("4", "")]));
    expect(rows).toEqual([{ source: "Conjugator", count: 2 }, { source: "Other", count: 1 }, { source: "Unit A1-3", count: 1 }]);
  });
});
