import { getExam } from "@/data/dele";
import { AiNotConfigured, deleGradeSchema, json, type DeleGrade } from "@/lib/ai";
import { clientIdFrom, takeAiCredit } from "@/lib/ratelimit";
import { badRequest, readBody, str } from "@/lib/http";

type Body = { examId: string; skill: "writing" | "speaking"; responses: Record<string, string> };

const SYSTEM = (skill: string) =>
  `You are a certified DELE A2 examiner marking the ${skill === "writing" ? "Expresión e interacción escritas" : "Expresión e interacción orales"} paper.
For each task, score four analytic criteria from 0 to 3, as in the official A2 rubric:
- adequacy: task fulfilment (all points covered, register, ${skill === "writing" ? "word count" : "length and fluency"})
- coherence: organisation and connectors
- accuracy: grammatical and lexical correctness at A2
- range: variety of vocabulary and structures at A2
An empty or off-topic answer scores 0 in all criteria. Be fair: A2 learners make errors; judge whether the message is clear.
${skill === "speaking" ? "The answers were transcribed by speech recognition: ignore punctuation, capitals and accent marks." : ""}
Write comments in English (max 2 sentences per task), quote Spanish exactly, at most 4 corrections per task. summary: 2-3 sentences in English with the main thing to improve.`;

export async function POST(req: Request) {
  const raw = await readBody(req);
  if (!raw) return badRequest();
  const responses = raw.responses && typeof raw.responses === "object" ? (raw.responses as Record<string, unknown>) : {};
  const body: Body = { examId: str(raw.examId), skill: raw.skill === "speaking" ? "speaking" : raw.skill === "writing" ? "writing" : ("" as Body["skill"]), responses: {} };
  const exam = getExam(body.examId);
  if (!exam || (body.skill !== "writing" && body.skill !== "speaking")) return Response.json({ error: "Unknown exam" }, { status: 404 });

  const credit = takeAiCredit(clientIdFrom(req));
  if (!credit.ok) return Response.json({ error: "Daily AI limit reached. Try again tomorrow." }, { status: 429 });

  const answer = (id: string) => str(responses[id]).slice(0, 3000) || "(no answer)";
  const prompt =
    body.skill === "writing"
      ? exam.writing.tasks
          .map((t) => `### Task ${t.id}: ${t.title}\nInstructions: ${t.instructions}\nPoints: ${t.points.join("; ")}\nWord range: ${t.minWords}-${t.maxWords}\n${t.source ? `Message to reply to: ${t.source}\n` : ""}Candidate answer:\n"""\n${answer(t.id)}\n"""`)
          .join("\n\n")
      : exam.speaking.tasks
          .map((t) => `### Task ${t.id}: ${t.title}\nInstructions: ${t.instructions}\n${t.points ? `Points: ${t.points.join("; ")}\n` : ""}${t.scene ? `Scene: ${t.scene}\n` : ""}${t.examinerLines ? `Examiner said, in order: ${t.examinerLines.join(" | ")}\n` : ""}Candidate answer:\n"""\n${answer(t.id)}\n"""`)
          .join("\n\n");
  const taskCount = exam[body.skill].tasks.length;

  try {
    const grade = await json<DeleGrade>(SYSTEM(body.skill), prompt, deleGradeSchema);
    // Each task has 4 criteria × 3 = 12 raw points; scale the paper to 25 like the real exam.
    const total = (Array.isArray(grade.tasks) ? grade.tasks : []).reduce((n, t) => n + clamp(t.adequacy) + clamp(t.coherence) + clamp(t.accuracy) + clamp(t.range), 0);
    grade.points = Math.round((total / (taskCount * 12)) * 25 * 10) / 10;
    return Response.json({ grade });
  } catch (e) {
    if (e instanceof AiNotConfigured) return Response.json({ error: "AI is not configured on this server (GEMINI_API_KEY missing)." }, { status: 503 });
    console.error(e);
    return Response.json({ error: "Marking is unavailable right now. Please try again." }, { status: 502 });
  }
}

const clamp = (n: number) => Math.max(0, Math.min(3, Math.round(Number(n) || 0)));
