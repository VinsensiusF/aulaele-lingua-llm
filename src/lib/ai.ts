import { GoogleGenAI, Type } from "@google/genai";

// Single place that talks to the LLM, so the provider can be swapped (e.g. Groq) without touching routes.
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite";

export class AiNotConfigured extends Error {}

function client() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new AiNotConfigured("GEMINI_API_KEY is not set");
  return new GoogleGenAI({ apiKey });
}

export type ChatTurn = { role: "user" | "tutor"; text: string };

export async function chat(system: string, turns: ChatTurn[]): Promise<string> {
  const res = await client().models.generateContent({
    model: MODEL,
    contents: turns.map((t) => ({ role: t.role === "tutor" ? "model" : "user", parts: [{ text: t.text }] })),
    config: { systemInstruction: system, temperature: 0.8, maxOutputTokens: 200 },
  });
  return (res.text ?? "").trim();
}

export async function json<T>(system: string, prompt: string, schema: object): Promise<T> {
  const res = await client().models.generateContent({
    model: MODEL,
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      systemInstruction: system,
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });
  return JSON.parse(res.text ?? "{}") as T;
}

const correction = {
  type: Type.OBJECT,
  properties: {
    original: { type: Type.STRING },
    corrected: { type: Type.STRING },
    explanation: { type: Type.STRING },
  },
  required: ["original", "corrected", "explanation"],
};

export const writingSchema = {
  type: Type.OBJECT,
  properties: {
    scores: {
      type: Type.OBJECT,
      properties: {
        task: { type: Type.INTEGER },
        grammar: { type: Type.INTEGER },
        vocabulary: { type: Type.INTEGER },
        coherence: { type: Type.INTEGER },
      },
      required: ["task", "grammar", "vocabulary", "coherence"],
    },
    overall: { type: Type.INTEGER },
    comment: { type: Type.STRING },
    corrections: { type: Type.ARRAY, items: correction },
    improvedText: { type: Type.STRING },
  },
  required: ["scores", "overall", "comment", "corrections", "improvedText"],
};

export type WritingFeedback = {
  scores: { task: number; grammar: number; vocabulary: number; coherence: number };
  overall: number;
  comment: string;
  corrections: { original: string; corrected: string; explanation: string }[];
  improvedText: string;
};

export const speakingSchema = {
  type: Type.OBJECT,
  properties: {
    overall: { type: Type.INTEGER },
    comment: { type: Type.STRING },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    corrections: { type: Type.ARRAY, items: correction },
    nextTip: { type: Type.STRING },
  },
  required: ["overall", "comment", "strengths", "corrections", "nextTip"],
};

export type SpeakingReview = {
  overall: number;
  comment: string;
  strengths: string[];
  corrections: { original: string; corrected: string; explanation: string }[];
  nextTip: string;
};

export const deleGradeSchema = {
  type: Type.OBJECT,
  properties: {
    tasks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          taskId: { type: Type.STRING },
          adequacy: { type: Type.INTEGER },
          coherence: { type: Type.INTEGER },
          accuracy: { type: Type.INTEGER },
          range: { type: Type.INTEGER },
          comment: { type: Type.STRING },
          corrections: { type: Type.ARRAY, items: correction },
        },
        required: ["taskId", "adequacy", "coherence", "accuracy", "range", "comment", "corrections"],
      },
    },
    summary: { type: Type.STRING },
  },
  required: ["tasks", "summary"],
};

export type DeleTaskGrade = {
  taskId: string;
  adequacy: number;
  coherence: number;
  accuracy: number;
  range: number;
  comment: string;
  corrections: { original: string; corrected: string; explanation: string }[];
};
export type DeleGrade = { tasks: DeleTaskGrade[]; summary: string; points?: number };
