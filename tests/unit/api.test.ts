import { beforeAll, describe, expect, it } from "vitest";
import { POST as tutor } from "@/app/api/tutor/route";
import { POST as feedback } from "@/app/api/feedback/route";
import { POST as grade } from "@/app/api/dele/grade/route";

// No key in tests: a valid request reaches the AI step and gets 503, never a 500 crash.
beforeAll(() => {
  delete process.env.GEMINI_API_KEY;
});

const req = (body: string) => new Request("http://test/api", { method: "POST", body, headers: { "content-type": "application/json", "x-forwarded-for": `t-${Math.random()}` } });
const json = (v: unknown) => req(JSON.stringify(v));

describe("API routes reject bad input cleanly", () => {
  for (const [name, handler] of [["tutor", tutor], ["feedback", feedback], ["grade", grade]] as const) {
    it(`${name}: malformed or non-object JSON is a 400`, async () => {
      expect((await handler(req("{not json"))).status).toBe(400);
      expect((await handler(req("[1,2]"))).status).toBe(400);
      expect((await handler(req("null"))).status).toBe(400);
    });
  }

  it("tutor: unknown scenario is a 404", async () => {
    expect((await tutor(json({ unitId: "a1-u3", scenarioId: "nope", turns: [] }))).status).toBe(404);
  });

  it("tutor: junk turns are ignored instead of crashing", async () => {
    const res = await tutor(json({ unitId: "a1-u5", scenarioId: "cafe-madrid", turns: [null, 5, { role: "x", text: 7 }, { role: "user", text: "Hola" }], mode: "reply" }));
    expect(res.status).toBe(503);
  });

  it("tutor: a scenario only works with the unit it belongs to", async () => {
    expect((await tutor(json({ unitId: "a1-u3", scenarioId: "cafe-madrid", turns: [] }))).status).toBe(404);
  });

  it("feedback: short or non-string text is a 400", async () => {
    expect((await feedback(json({ unitId: "a1-u3", taskId: "mi-dia", text: 12345 }))).status).toBe(400);
    expect((await feedback(json({ unitId: "a1-u3", taskId: "mi-dia", text: "muy corto" }))).status).toBe(400);
    expect((await feedback(json({ unitId: "a1-u3", taskId: "nope", text: "x".repeat(50) }))).status).toBe(404);
    expect((await feedback(json({ unitId: "a1-u3", taskId: "mi-dia", text: "Me levanto a las siete y desayuno café." }))).status).toBe(503);
  });

  it("grade: unknown exam or skill is a 404, odd responses are tolerated", async () => {
    expect((await grade(json({ examId: "mock-1", skill: "reading", responses: {} }))).status).toBe(404);
    expect((await grade(json({ examId: "nope", skill: "writing", responses: {} }))).status).toBe(404);
    expect((await grade(json({ examId: "mock-1", skill: "writing", responses: "oops" }))).status).toBe(503);
  });
});
