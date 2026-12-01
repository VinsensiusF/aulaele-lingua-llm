import { getUnitContent } from "@/data/units";
import { getScenario } from "@/data/scenarios";
import { AiNotConfigured, chat, json, speakingSchema, type ChatTurn, type SpeakingReview } from "@/lib/ai";
import { reviewSystem, tutorSystem } from "@/lib/prompts";
import { clientIdFrom, takeAiCredit } from "@/lib/ratelimit";
import { badRequest, readBody, str } from "@/lib/http";

export async function POST(req: Request) {
  const raw = await readBody(req);
  if (!raw) return badRequest();
  const body = { unitId: str(raw.unitId), scenarioId: str(raw.scenarioId), mode: raw.mode === "review" ? "review" : "reply", turns: Array.isArray(raw.turns) ? raw.turns : [] };
  // Unit role-plays, or a stand-alone scenario anchored to this unit.
  const standalone = getScenario(body.scenarioId);
  const scenario = getUnitContent(body.unitId)?.speaking.find((s) => s.id === body.scenarioId) ?? (standalone?.unitId === body.unitId ? standalone : undefined);
  if (!scenario) return Response.json({ error: "Unknown scenario" }, { status: 404 });

  // Keep cost bounded: last 30 turns, 500 chars each.
  const turns: ChatTurn[] = body.turns
    .filter((t): t is { role: unknown; text: unknown } => !!t && typeof t === "object")
    .slice(-30)
    .map((t): ChatTurn => ({ role: t.role === "tutor" ? "tutor" : "user", text: str(t.text).slice(0, 500) }))
    .filter((t) => t.text.trim());

  const credit = takeAiCredit(clientIdFrom(req));
  if (!credit.ok) return Response.json({ error: "Daily AI limit reached. Drills still work; try again tomorrow." }, { status: 429 });

  try {
    if (body.mode === "review") {
      const transcript = turns.map((t) => `${t.role === "tutor" ? "Tutor" : "Learner"}: ${t.text}`).join("\n");
      const review = await json<SpeakingReview>(
        reviewSystem(body.unitId),
        `Scenario: ${scenario.goal}\nTarget language: ${scenario.targets.join(", ")}\n\nTranscript:\n${transcript}`,
        speakingSchema,
      );
      return Response.json({ review });
    }
    // Gemini requires the conversation to start with a user turn; the opener is part of the system context.
    const history: ChatTurn[] = [{ role: "user", text: "(El estudiante llega.)" }, ...turns];
    const reply = await chat(tutorSystem(body.unitId, scenario), history);
    return Response.json({ reply });
  } catch (e) {
    if (e instanceof AiNotConfigured) return Response.json({ error: "AI is not configured on this server (GEMINI_API_KEY missing)." }, { status: 503 });
    console.error(e);
    return Response.json({ error: "The AI tutor is unavailable right now. Please try again." }, { status: 502 });
  }
}
