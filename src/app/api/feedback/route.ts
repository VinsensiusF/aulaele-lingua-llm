import { getUnitContent } from "@/data/units";
import { AiNotConfigured, json, writingSchema, type WritingFeedback } from "@/lib/ai";
import { writingPrompt, writingSystem } from "@/lib/prompts";
import { clientIdFrom, takeAiCredit } from "@/lib/ratelimit";
import { badRequest, readBody, str } from "@/lib/http";

export async function POST(req: Request) {
  const raw = await readBody(req);
  if (!raw) return badRequest();
  const [unitId, taskId, text] = [str(raw.unitId), str(raw.taskId), str(raw.text)];
  const task = getUnitContent(unitId)?.writing.find((w) => w.id === taskId);
  if (!task) return Response.json({ error: "Unknown task" }, { status: 404 });
  if (text.trim().length < 20) return Response.json({ error: "Write a bit more first." }, { status: 400 });

  const credit = takeAiCredit(clientIdFrom(req));
  if (!credit.ok) return Response.json({ error: "Daily AI limit reached. Try again tomorrow." }, { status: 429 });

  try {
    const feedback = await json<WritingFeedback>(writingSystem(unitId), writingPrompt(task, text.slice(0, 3000)), writingSchema);
    return Response.json({ feedback });
  } catch (e) {
    if (e instanceof AiNotConfigured) return Response.json({ error: "AI is not configured on this server (GEMINI_API_KEY missing)." }, { status: 503 });
    console.error(e);
    return Response.json({ error: "Feedback is unavailable right now. Please try again." }, { status: 502 });
  }
}
