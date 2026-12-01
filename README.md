# AulaELE

A free Spanish course from A1 to DELE A2: grammar drills, readings with audio, AI-marked writing, and spoken conversations with an AI tutor.

The syllabus (unit order, themes, grammar) follows the A1 and A2 levels of a standard ELE course. All lesson texts and exercises are original.

## How it stays free

| Part | Service | Cost |
| --- | --- | --- |
| App and API | Next.js on Vercel Hobby | Free (non-commercial) |
| Sign-in and progress | Supabase free tier | Free up to 500 MB |
| AI tutor and feedback | Gemini 2.5 Flash-Lite | Free tier, then about $0.10 / $0.40 per 1M tokens |
| Voice | Browser Web Speech API | Free |
| Live quiz rooms | Supabase Realtime (broadcast) | Free tier: 200 concurrent connections |
| Drills, readings | Static content, graded in the browser | Free |

Drills never call the AI. Only the speaking tutor and writing feedback do, and each user has a daily cap (`AI_DAILY_LIMIT_PER_USER`).

## Run locally

```bash
npm install
cp .env.example .env.local   # add GEMINI_API_KEY at minimum
npm run dev
```

Without `GEMINI_API_KEY`, everything except writing feedback and the speaking tutor works. Without Supabase variables, progress is kept in the browser.

## Set up sign-in (optional)

1. Create a free project at supabase.com.
2. Run `supabase/schema.sql` in the SQL editor.
3. Copy the project URL and anon key into `.env.local`.
4. Under Authentication → URL configuration, add `http://localhost:3000/auth/callback` (and your deployed URL later).

## Study tools

- `/conjugate`: rule-based conjugator (`src/lib/conjugate.ts`). It covers every tense of any verb, including reflexives, and highlights irregular forms and spelling changes. Irregular verbs come from tables in that file; add a verb there if it conjugates wrongly.
- `/review`: spaced repetition (Leitner boxes, `src/lib/srs.ts`) for unit words, verb forms and the mistake notebook. Wrong answers from exercises, the speed quiz and the conjugator drill are logged automatically.
- `/pronounce`: the browser's speech recogniser transcribes you, and the transcript is matched word by word against the target sentence. There's no AI cost.
- `/notes`: notes per unit (select text in a lesson to save it), with search and Markdown export.
- `/progress`: skill bars per DELE A2 paper from recent results and mock exams, plus an exam-date countdown.

All of these are kept in the browser's localStorage. Syncing them to Supabase can come with the deploy work.

## Live quiz

`/live` runs a multiplayer quiz: the host screen shows a 6-digit code, players join from their phones, and the host's browser keeps the clock and the scores (no database writes). It needs the Supabase variables to work across devices. Without them it falls back to `BroadcastChannel`, so you can test it with several tabs in one browser.

Group sort and Whack-a-word topics live in `src/data/sorts.ts`.

## Adding a unit

Unit metadata lives in `src/data/curriculum.ts`. Content lives in `src/data/units/<id>.ts` and is registered in `src/data/units/index.ts`. Run `npm run check:content` after editing content to catch broken answers. The placement test is in `src/data/placement.ts` (one question per unit).

## Privacy note

On Gemini's free tier, Google may use prompts to improve its products. Learner writing and speaking transcripts are sent to Gemini, so tell users this or switch to a paid key before a public launch.
