# AulaELE

[![CI](https://github.com/VinsensiusF/aulaele-lingua-llm/actions/workflows/ci.yml/badge.svg)](https://github.com/VinsensiusF/aulaele-lingua-llm/actions/workflows/ci.yml)

**A free Spanish course from A1 to the DELE A2 exam.** It has grammar drills, readings with audio, writing marked like the real exam, spoken conversations with an AI tutor, a live multiplayer quiz, spaced-repetition review and a full verb conjugator. It's built to run for almost nothing per learner.

![Home page with the A1 and A2 course map](docs/screenshots/home.jpg)

## Why I built it

I'm preparing for the DELE A2 myself. Most apps either teach vocabulary in isolation or put real speaking practice behind a subscription. AulaELE follows a complete A1→A2 syllabus (21 units), trains all four DELE papers, and keeps the per-learner cost near zero. The only paid-per-use part is the AI, and it runs on a free tier with a daily cap.

## Features

### A full course, unit by unit
21 units from *Antes de empezar* to A2 unit 10. Each one has grammar explanations with drills (multiple choice, fill-in, word order), a reading with glossary and questions, a writing task, two speaking role-plays and a vocabulary deck. A 5-minute **placement test** tells new learners where to start.

![A unit page: grammar explanation and drills](docs/screenshots/unit.jpg)

### Speaking with an AI tutor, and DELE-style marking
- **Voice conversations**: the tutor plays a character (a hotel manager in Mallorca, a grandmother in Buenos Aires…), speaks through the browser's text-to-speech and listens through speech recognition. Afterwards you get corrections and a score.
- **Writing feedback** scored on task, grammar, vocabulary and coherence, with corrections.
- **DELE A2 mock exam** with all four timed papers and AI marking for writing and speaking, scored out of 25 per paper like the real exam.

### Play: solo games and a live classroom quiz
- **Live quiz**: one screen hosts and shows a 6-digit code, everyone joins from their phone, and faster right answers score more. There's a leaderboard after every question and a podium at the end.
- **Group sort**, **Whack-a-word**, **Spin the wheel**, **Speed quiz**, **Memory match**, **Word scramble** and **Dictation**, all built from the course content.
- XP and a daily streak.

| Host screen | Player's phone |
| --- | --- |
| ![Live quiz host screen with leaderboard](docs/screenshots/live-host.jpg) | <img src="docs/screenshots/live-phone.jpg" alt="Live quiz on a phone" width="260"> |

### Study tools
- **Verb conjugator**: every tense of any verb, reflexives included (*levántate*, *vámonos*). Irregular forms are highlighted and spelling changes (*busqué*, *cojo*) are marked. Each verb has a drill mode.
- **Spaced repetition review** for words, verb forms and your own mistakes.
- **Mistake notebook**: every wrong answer is saved automatically and keeps coming back until you've fixed it.
- **Notes**: highlight any text in a lesson to save it. Notes are searchable and export to Markdown.
- **Pronunciation check**: read a sentence aloud and see word by word what came through.
- **Progress dashboard**: a bar for each DELE paper against the 60% pass line, plus an exam-date countdown with a weekly pace.

| Conjugator | Progress |
| --- | --- |
| ![Verb conjugator for tener](docs/screenshots/conjugator.jpg) | ![Progress dashboard with DELE paper bars](docs/screenshots/progress.jpg) |

## How it stays (almost) free

| Part | Service | Cost |
| --- | --- | --- |
| App and API | Next.js on Vercel Hobby | Free (non-commercial) |
| Sign-in and synced progress | Supabase free tier | Free up to 500 MB |
| Live quiz rooms | Supabase Realtime broadcast | Free tier: 200 concurrent connections |
| AI tutor and marking | Gemini 2.5 Flash-Lite | Free tier, then about $0.10 / $0.40 per 1M tokens |
| Voice in and out | Browser Web Speech API | Free |
| Drills, games, conjugator, review | Static content, checked in the browser | Free |

The design rule: **only call the AI where a human teacher would be needed.** Drills, games, the conjugator, spaced repetition and the pronunciation check all run in the browser. Only open-ended speaking and writing reach the model, and every learner has a daily cap (`AI_DAILY_LIMIT_PER_USER`).

## Under the hood

- **Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.**
- **Structured AI output**: Gemini returns JSON that follows a response schema (corrections, criterion scores), so the UI renders feedback without parsing free text.
- **Rule-based conjugator** (`src/lib/conjugate.ts`). Each form is computed three ways (no rules, spelling rules only, everything), which lets the UI tell a spelling change from a true irregular. Written accents on enclitic pronouns (*siéntate*, *vestíos*) come from a small syllable-stress model.
- **Live quiz** (`src/lib/live/`). The host's browser is the referee: it owns the clock, the questions and the scores, and broadcasts state over a Supabase Realtime channel. Players only send *join* and *answer*, so the server stores nothing. Without Supabase it falls back to `BroadcastChannel` for testing across tabs.
- **Spaced repetition** (`src/lib/srs.ts`) uses Leitner boxes with 1/3/7/14/30/60/120-day intervals.
- **Pronunciation check** (`src/lib/pronounce.ts`) lines up the speech-recognition transcript with the target sentence using longest-common-subsequence word alignment.
- **Local-first**: progress, XP, notes and the review deck live in `localStorage`, so the app works with no account. Signing in syncs unit progress to Supabase (row-level security in `supabase/schema.sql`).

## Run it locally

```bash
git clone https://github.com/VinsensiusF/aulaele-lingua-llm.git
cd aulaele-lingua-llm
npm install
cp .env.example .env.local   # add GEMINI_API_KEY to enable the AI tutor and marking
npm run dev
```

Without `GEMINI_API_KEY`, everything except AI marking and the speaking tutor works. Without the Supabase variables, progress stays in the browser and the live quiz runs in same-browser test mode.

### Optional: sign-in and cross-device live quiz
1. Create a free project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor.
3. Copy the project URL and anon key into `.env.local`.
4. Under Authentication → URL configuration, add `http://localhost:3000/auth/callback` (and your deployed URL later).

### Useful scripts
- `npm test` runs the unit tests (Vitest): conjugator, answer checking, pronunciation alignment, spaced repetition, live-quiz scoring, placement and every unit's content.
- `npm run test:e2e` runs the Playwright tests against a production build (`npm run build` first): every page on desktop and phone, exercises → mistake notebook, conjugator, review deck, notes, pronunciation (with a stub recogniser), group sort, and a live quiz with a host and three players.
- `npm run typecheck`
- `npm run check:content` validates every unit's exercises (answers in range, word-order answers match their words, no duplicate ids).
- `npm run lint` and `npm run build`.

## Project structure

```
src/
  app/            routes: /, /unit/[id], /placement, /dele, /games, /live, /review, /conjugate, /pronounce, /notes, /progress, /api/*
  components/     UI by feature (unit sections, games, live quiz, review, notes, tools)
  data/           curriculum, unit content, placement test, DELE mock exam, sorting sets
  lib/            AI client and prompts, speech, conjugator, SRS, stores, rate limit
supabase/         database schema and policies
```

Adding a unit: metadata goes in `src/data/curriculum.ts`, and content goes in `src/data/units/<id>.ts`, registered in `src/data/units/index.ts`.

## Content and copyright

The unit order and themes follow the standard A1–A2 progression of Spanish-as-a-foreign-language courses. **All texts, exercises, dialogues and exam tasks in this repository are original.** No textbook content is included.

## Privacy note

On Gemini's free tier, Google may use prompts to improve its products. Learner writing and speaking transcripts are sent to Gemini, so tell users this or switch to a paid key before a public launch.
