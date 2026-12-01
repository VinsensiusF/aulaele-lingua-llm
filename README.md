# AulaELE

[![CI](https://github.com/VinsensiusF/aulaele-lingua-llm/actions/workflows/ci.yml/badge.svg)](https://github.com/VinsensiusF/aulaele-lingua-llm/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![WCAG 2.1 AA](https://img.shields.io/badge/WCAG_2.1-AA_checked-15803d)

**A free Spanish course from A1 to the DELE A2 exam.** It has:

- grammar drills, graded stories and readings with audio
- writing marked like the real exam
- spoken role-plays with an AI character
- a daily challenge and a live multiplayer quiz
- spaced-repetition review, a full verb conjugator and learner analytics

It is built to cost almost nothing per learner.

![Home page with the A1 and A2 course map](docs/screenshots/home.jpg)

## Contents

- [Why I built it](#why-i-built-it)
- [Features](#features)
- [Architecture](#architecture)
- [Tech stack and running costs](#tech-stack-and-running-costs)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Testing and CI](#testing-and-ci)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [Adding content](#adding-content)
- [Accessibility and languages](#accessibility-and-languages)
- [Privacy](#privacy)
- [Content and copyright](#content-and-copyright)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

## Why I built it

I'm preparing for the DELE A2 myself. Most apps teach vocabulary in isolation, or put real speaking practice behind a subscription. AulaELE does three things instead:

- It follows a complete A1→A2 syllabus of 21 units.
- It trains all four DELE papers.
- It keeps the cost per learner near zero. The only part paid per use is the AI, and it runs on a free tier with a daily cap.

## Features

### Learn: a full course, unit by unit
21 units, from *Antes de empezar* to A2 unit 10. Each unit has:

- grammar explanations with drills (multiple choice, fill-in and word order)
- a reading with a glossary and questions
- a writing task
- two speaking role-plays
- a vocabulary deck

A 5-minute **placement test** tells new learners where to start.

![A unit page: grammar explanation and drills](docs/screenshots/unit.jpg)

### Talk: AI conversations and DELE-style marking
- **Real-life scenarios**: 8 everyday situations in Spain, such as ordering breakfast in Madrid, renting a flat in Lavapiés, or reporting lost luggage at Barajas. An AI character stays in role and only speaks Spanish. Each scenario has useful phrases and corrections at the end.
- **Voice conversations**: the tutor speaks through the browser's text-to-speech and listens through speech recognition.
- **Writing feedback** is scored on task, grammar, vocabulary and coherence, with corrections.
- **DELE A2 mock exam**: all four papers, timed, with AI marking for writing and speaking. Each paper is scored out of 25, like the real exam.

| Scenarios | Stories |
| --- | --- |
| ![Real-life role-play scenarios](docs/screenshots/scenarios.jpg) | ![Graded stories list](docs/screenshots/stories.jpg) |

### Read: graded stories
Six original stories, from A1 to A2. Tap any underlined word to see its meaning, listen to the story read aloud, then answer three questions. Stories you've read are ticked off.

### Play: daily challenge, solo games and a live classroom quiz
- **Daily challenge**: 8 mixed questions (about 5 minutes) from the units you have reached. The set is the same for everyone at your stage that day, and finishing it keeps your streak alive.
- **Live quiz**: one screen hosts and shows a 6-digit code, and everyone joins from their phone. Faster correct answers score more. A leaderboard shows after every question, and a podium at the end.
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
- **Pronunciation check**: read a sentence aloud and see, word by word, what came through.

### Progress and analytics
- A bar for each DELE paper against the 60% pass line, and an exam-date countdown with a weekly pace.
- **Learning analytics**:
  - a 12-week practice calendar
  - score trends for each skill
  - the review deck by spaced-repetition box
  - mistakes by activity

  Every chart has a table view, and all of it is computed in the browser.

| Conjugator | Analytics |
| --- | --- |
| ![Verb conjugator for tener](docs/screenshots/conjugator.jpg) | ![Learning analytics charts](docs/screenshots/analytics.jpg) |

## Architecture

```mermaid
flowchart LR
  subgraph Browser["Learner's browser"]
    UI["Next.js pages<br/>(React 19)"]
    LS[("localStorage<br/>progress, XP, notes,<br/>review deck, mistakes")]
    WS["Web Speech API<br/>TTS + recognition"]
    UI <--> LS
    UI <--> WS
  end

  subgraph Vercel["Vercel (serverless)"]
    API["/api/tutor<br/>/api/feedback<br/>/api/dele/grade"]
    RL["Daily AI cap<br/>per learner"]
    API --> RL
  end

  subgraph Supabase["Supabase (optional)"]
    AUTH["Auth<br/>(email link, Google)"]
    DB[("Postgres + RLS<br/>synced progress")]
    RT["Realtime broadcast<br/>live quiz rooms"]
  end

  GEM["Gemini 2.5 Flash-Lite<br/>JSON schema output"]

  UI -- "open-ended speaking<br/>and writing only" --> API
  API --> GEM
  UI <--> AUTH
  UI <--> DB
  UI <-- "host is the referee" --> RT
```

Most of the app is static content checked in the browser. Like a gym where the machines are free and only the personal trainer costs money, only the parts that need a "teacher" (open-ended speaking and writing) reach the server and the model.

Design notes:

- **Structured AI output**: Gemini returns JSON that follows a response schema (corrections and criterion scores). The UI renders feedback without parsing free text.
- **Rule-based conjugator** (`src/lib/conjugate.ts`): each form is computed three ways (no rules, spelling rules only, everything). Comparing them lets the UI tell a spelling change from a true irregular. Written accents on enclitic pronouns (*siéntate*, *vestíos*) come from a small syllable-stress model.
- **Live quiz** (`src/lib/live/`):
  - The host's browser is the referee. It owns the clock, the questions and the scores, and broadcasts state over a Supabase Realtime channel.
  - Players only send *join* and *answer*, so the server stores nothing.
  - Without Supabase it falls back to `BroadcastChannel`, for testing across tabs.
- **Daily challenge** (`src/lib/daily.ts`): a seeded random generator (mulberry32) keyed on the date and the learner's stage gives everyone the same set for the day with no server.
- **Spaced repetition** (`src/lib/srs.ts`): Leitner boxes with intervals of 1, 3, 7, 14, 30, 60 and 120 days.
- **Pronunciation check** (`src/lib/pronounce.ts`): lines up the speech-recognition transcript with the target sentence using longest-common-subsequence word alignment.
- **Local-first**: progress, XP, notes and the review deck live in `localStorage`, so the app works with no account. Signing in syncs unit progress to Supabase, with row-level security in `supabase/schema.sql`.

## Tech stack and running costs

| Part | Service | Cost |
| --- | --- | --- |
| App and API | Next.js 16 (App Router) on Vercel Hobby | Free (non-commercial) |
| Sign-in and synced progress | Supabase free tier | Free up to 500 MB |
| Live quiz rooms | Supabase Realtime broadcast | Free tier: 200 concurrent connections |
| AI tutor and marking | Gemini 2.5 Flash-Lite | Free tier, then about $0.10 / $0.40 per 1M input / output tokens |
| Voice in and out | Browser Web Speech API | Free |
| Drills, games, stories, conjugator, review, analytics | Static content, checked in the browser | Free |

The rest of the stack is React 19, TypeScript, Tailwind CSS v4, Vitest, Playwright, axe-core and GitHub Actions.

**Hidden costs to watch:**

- Vercel Hobby is for non-commercial use only. A paid or ad-supported launch needs Vercel Pro ($20/month).
- On Gemini's free tier, Google may use prompts to improve its products (see [Privacy](#privacy)).
- The daily AI cap is held in memory, so it resets when a serverless instance restarts.

## Getting started

You need Node.js 22 (CI uses 22) and npm.

```bash
git clone https://github.com/VinsensiusF/aulaele-lingua-llm.git
cd aulaele-lingua-llm
npm install
cp .env.example .env.local   # add GEMINI_API_KEY to enable the AI tutor and marking
npm run dev                  # http://localhost:3000
```

The app still works with no keys at all:

- Without `GEMINI_API_KEY`, everything works except AI marking and the speaking tutor.
- Without the Supabase variables, progress stays in the browser and the live quiz runs in same-browser test mode (host in one tab, players in others).

Voice features need a browser with the Web Speech API. Chrome and Edge are best for speech recognition.

### Optional: sign-in and cross-device live quiz
1. Create a free project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor.
3. Copy the project URL and anon key into `.env.local`.
4. Under Authentication → URL configuration, add `http://localhost:3000/auth/callback` (and your deployed URL later).

## Environment variables

| Variable | Required | Default | What it does |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | For AI features | none | Google AI Studio key ([get one free](https://aistudio.google.com/apikey)). |
| `GEMINI_MODEL` | No | `gemini-2.5-flash-lite` | Model used for the tutor and marking. |
| `AI_DAILY_LIMIT_PER_USER` | No | `60` | AI calls per learner per day. |
| `NEXT_PUBLIC_SUPABASE_URL` | For sign-in and live quiz | none | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For sign-in and live quiz | none | Supabase anon (public) key. Row-level security protects the data. |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload. |
| `npm run build` / `npm start` | Production build and server. |
| `npm run lint` | ESLint, including the React Compiler hook rules. |
| `npm run typecheck` | Generates route types, then runs `tsc --noEmit`. |
| `npm run check:content` | Validates every unit's exercises: answers in range, word-order answers that match their words, and no duplicate ids. |
| `npm test` | Unit tests (Vitest). |
| `npm run test:e2e` | End-to-end tests (Playwright) against a production build. Run `npm run build` first. |

## Testing and CI

**Unit tests** (`tests/unit/`) cover:

- the conjugator
- answer checking (including accent-tolerant matching)
- pronunciation alignment
- spaced repetition
- live-quiz scoring
- the placement test
- the daily challenge generator
- story tokenising
- the analytics data helpers
- the API routes (bad bodies, unknown ids and odd field types return clean 4xx errors)
- the shape-checked storage parser
- every unit's content

**End-to-end tests** (`tests/e2e/`) run in Chromium against `next start`:

- **Smoke**: every page on desktop and on a phone (Pixel 7). The tests fail on console errors, hydration warnings or sideways scrolling.
- **Learning flows**:
  - exercises feeding the mistake notebook
  - the conjugator (irregular forms and reflexive commands)
  - the review deck
  - saving and exporting notes
  - pronunciation, with a stub recogniser
  - the daily challenge, stories and analytics
- **Games**: group sort, a full live quiz with one host and three players in separate tabs, a player rejoining after a reload, and a wrong game code.
- **Resilience**: every page is loaded with six kinds of corrupted saved data (`null`, numbers, strings, arrays, wrong objects, broken JSON), and must not crash.
- **Accessibility**: axe-core checks WCAG 2.1 A and AA rules on 15 pages in light and dark mode. Separate tests cover the skip link and the language switch.

**CI** (`.github/workflows/ci.yml`) runs on every push to `main` and every pull request: lint, then typecheck, content check, unit tests, build and e2e tests. If e2e tests fail, the Playwright report is uploaded as an artifact.

## Deployment

The app is designed for **Vercel's free Hobby plan**:

1. Import the repository at [vercel.com/new](https://vercel.com/new). The Next.js settings are detected automatically.
2. Add `GEMINI_API_KEY`, plus the Supabase variables if you use them, under Project → Settings → Environment Variables.
3. Deploy. If you use Supabase, add `https://<your-app>.vercel.app/auth/callback` to its allowed redirect URLs.

Before a public launch, read [Privacy](#privacy) and consider a paid Gemini key.

## Project structure

```
src/
  app/              routes (App Router)
    page.tsx          home and course map
    unit/[id]/        a unit: grammar, reading, writing, speaking, vocabulary, notes
    placement/        placement test
    scenarios/        real-life AI role-plays
    stories/          graded stories with tap-to-translate
    daily/            daily 5-minute challenge
    games/  live/     solo games and the live classroom quiz
    dele/             DELE A2 mock exam
    review/           spaced repetition and mistake notebook
    conjugate/  pronounce/  notes/  progress/  privacy/  login/
    api/              tutor, feedback, dele/grade (Gemini)
  components/       UI by feature (unit sections, games, live, review, notes, tools, analytics)
  data/             curriculum, units, placement, scenarios, stories, sorting sets, DELE exam
  lib/              AI client and prompts, speech, conjugator, SRS, daily, analytics, i18n, stores, rate limit
supabase/           database schema and row-level security policies
scripts/            content checker
tests/
  unit/             Vitest
  e2e/              Playwright (smoke, learning, games, accessibility)
docs/screenshots/   images for this README
```

## Adding content

- **A unit**: put the metadata in `src/data/curriculum.ts` and the content in `src/data/units/<id>.ts`, then register it in `src/data/units/index.ts`. Run `npm run check:content`.
- **A scenario**: add an entry to `src/data/scenarios.ts`, anchored to the unit whose grammar it uses.
- **A story**: add an entry to `src/data/stories.ts` with its glossary and three questions. The tokenizer underlines glossary words automatically.
- **A sorting set** for Group sort and Whack-a-word: add it to `src/data/sorts.ts`. Each item must belong to exactly one group.

## Accessibility and languages

- Automated WCAG 2.1 AA checks run in CI, in light and dark mode.
- There is a skip-to-content link, a visible focus outline and named progress bars, and colours pass AA contrast in both themes.
- Spanish text is marked with `lang="es"`, so screen readers and text-to-speech use Spanish pronunciation.
- The **EN / ES** button in the header switches the menus, footer and home page between English and Spanish. The choice is remembered in the browser. Lessons stay in Spanish, with English instructions.

## Privacy

On Gemini's free tier, Google may use prompts to improve its products. Learner writing and speaking transcripts are sent to Gemini, so the app shows a notice before every AI feature and has a [privacy page](src/app/privacy/page.tsx). Switch to a paid key before a public launch if that matters for your learners. Everything else (progress, notes, the review deck, analytics) stays in the browser unless the learner signs in.

## Content and copyright

The unit order and themes follow the standard A1–A2 progression of Spanish-as-a-foreign-language courses. **All texts, exercises, dialogues, stories, scenarios and exam tasks in this repository are original.** No textbook content is included.

## Roadmap

- [ ] Public demo on Vercel
- [ ] Move the daily AI cap from memory to Supabase, so it survives restarts
- [ ] Sync the review deck, notes and mistakes to the learner's account, not only unit progress
- [ ] Audio recorded by native speakers for the stories and readings
- [ ] Full Spanish interface, not only the menus
- [ ] B1 units

## Contributing

Issues and pull requests are welcome.

1. Fork the repository and create a branch.
2. Make your change, and keep all content original. Never copy textbook material.
3. Run `npm run lint && npm run typecheck && npm run check:content && npm test`, then `npm run build && npm run test:e2e`.
4. Open a pull request describing what changed and why.
