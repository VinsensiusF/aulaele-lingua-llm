"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { UNITS } from "@/data/curriculum";
import { getXp } from "@/lib/xp";
import { useStored, write } from "@/lib/store";
import { SKILLS_KEY, type Skill } from "@/lib/skills";
import { dueCards, SRS_KEY, type Card } from "@/lib/srs";
import { MISTAKES_KEY, type Mistake } from "@/lib/mistakes";
import { NOTES_KEY, type Note } from "@/lib/notes";
import type { DeleAttempt } from "@/lib/dele-store";
import Analytics from "./analytics/Analytics";

const PASS = 60; // DELE A2: 30 of 50 points in each pair of papers
const EXAM_KEY = "st-exam-v1";

// The four DELE A2 papers, each fed by the app activities that train it.
const PAPERS: { skill: Skill; dele: keyof DeleAttempt; name: string; en: string; practise: string }[] = [
  { skill: "reading", dele: "reading", name: "Comprensión de lectura", en: "Reading", practise: "/#course" },
  { skill: "listening", dele: "listening", name: "Comprensión auditiva", en: "Listening", practise: "/games" },
  { skill: "writing", dele: "writing", name: "Expresión e interacción escritas", en: "Writing", practise: "/#course" },
  { skill: "speaking", dele: "speaking", name: "Expresión e interacción orales", en: "Speaking", practise: "/pronounce" },
];
const SUPPORT: { skill: Skill; en: string; practise: string }[] = [
  { skill: "grammar", en: "Grammar", practise: "/conjugate" },
  { skill: "vocab", en: "Vocabulary", practise: "/review" },
];

const xpSub = (cb: () => void) => {
  window.addEventListener("st-xp", cb);
  return () => window.removeEventListener("st-xp", cb);
};
const nowSub = () => () => {};
const DAY = 86_400_000;

function avg(xs: number[]) {
  return xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null;
}

function Bar({ label, sub, pct, n, href }: { label: string; sub?: string; pct: number | null; n: number; href: string }) {
  const color = pct === null ? "" : pct >= 75 ? "bg-good" : pct >= PASS ? "bg-accent" : "bg-bad";
  return (
    <div className="space-y-1" data-testid={`skill-${label}`}>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span><b>{label}</b>{sub && <span className="ml-2 text-muted" lang="es">{sub}</span>}</span>
        <span className="shrink-0 font-mono">{pct === null ? "–" : `${pct}%`}</span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-soft">
        {pct !== null && <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />}
        <div className="absolute inset-y-0 w-0.5 bg-foreground/40" style={{ left: `${PASS}%` }} title="DELE pass mark" />
      </div>
      <div className="text-xs text-muted">{n ? `last ${n} result${n > 1 ? "s" : ""}` : "no results yet"} · <Link href={href} className="underline">practise</Link></div>
    </div>
  );
}

export default function Dashboard() {
  const xpRaw = useSyncExternalStore(xpSub, () => JSON.stringify(getXp()), () => "null");
  const xp = JSON.parse(xpRaw) as ReturnType<typeof getXp> | null;
  // Rounded to the minute so the snapshot is stable between renders.
  const now = useSyncExternalStore(nowSub, () => Math.ceil(Date.now() / 60_000) * 60_000, () => 0);
  const skills = useStored<Partial<Record<Skill, { pct: number }[]>>>(SKILLS_KEY, {});
  const dele = useStored<DeleAttempt[]>("st-dele-v1", []);
  const cards = useStored<Record<string, Card>>(SRS_KEY, {});
  const mistakes = useStored<Record<string, Mistake>>(MISTAKES_KEY, {});
  const notes = useStored<Note[]>(NOTES_KEY, []);
  const progress = useStored<Record<string, number>>("st-progress-v1", {});
  const exam = useStored<string>(EXAM_KEY, "");

  const recent = (s: Skill) => (skills[s] ?? []).slice(0, 10).map((r) => r.pct);
  const paper = PAPERS.map((p) => {
    const mock = dele.map((a) => a[p.dele]).filter((v): v is number => typeof v === "number").slice(0, 3).map((v) => (v / 25) * 100);
    const all = [...recent(p.skill), ...mock];
    return { ...p, pct: avg(all), n: all.length };
  });
  // A pair only gets a verdict once both of its papers have results.
  const pair = (a: number | null, b: number | null) => (a === null || b === null ? null : Math.round((a + b) / 2));
  const group1 = pair(paper[0].pct, paper[2].pct);
  const group2 = pair(paper[1].pct, paper[3].pct);

  const started = new Set(Object.keys(progress).map((k) => k.split(":")[0]));
  const a2Left = UNITS.filter((u) => u.level === "A2" && !started.has(u.id)).length;
  const due = now ? dueCards(cards, now).length : 0;
  const openMistakes = Object.keys(mistakes).filter((id) => (cards[`m:${id}`]?.box ?? 0) < 4).length;

  const daysLeft = exam && now ? Math.ceil((new Date(exam + "T09:00").getTime() - now) / DAY) : null;
  const weeks = daysLeft !== null && daysLeft > 0 ? Math.max(1, Math.floor(daysLeft / 7)) : null;
  const scored = paper.filter((p) => p.pct !== null);
  const untried = paper.find((p) => p.pct === null);
  const weakest = scored.length >= 2 ? [...scored].sort((a, b) => a.pct! - b.pct!)[0] : null;

  const tiles = [
    { label: "XP", value: xp?.xp ?? 0, href: "/games" },
    { label: "Day streak", value: xp ? `🔥 ${xp.streak}` : "–", href: "/games" },
    { label: "Cards due", value: due, href: "/review" },
    { label: "Mistakes to fix", value: openMistakes, href: "/review" },
    { label: "Units started", value: `${started.size} / ${UNITS.length}`, href: "/#course" },
    { label: "Notes", value: notes.length, href: "/notes" },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">My progress</h1>

      <section className="rounded-2xl border border-line p-5" data-testid="exam-countdown">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-semibold">DELE A2 exam date</h2>
            {daysLeft === null ? (
              <p className="text-sm text-muted">Set your exam date to see a countdown and a weekly pace.</p>
            ) : daysLeft > 0 ? (
              <p><span className="text-4xl font-bold">{daysLeft}</span> <span className="text-muted">day{daysLeft > 1 ? "s" : ""} to go</span></p>
            ) : (
              <p className="text-muted">{daysLeft === 0 ? "It's today. ¡Mucha suerte!" : "That date has passed. Set your next one."}</p>
            )}
          </div>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Exam date</span>
            <input type="date" className="input py-2" value={exam} onChange={(e) => write(EXAM_KEY, e.target.value)} />
          </label>
        </div>
        {weeks !== null && (
          <p className="mt-3 text-sm">
            {a2Left > 0 ? <>To start all {a2Left} remaining A2 units in time, aim for about <b>{Math.ceil(a2Left / weeks)} unit{Math.ceil(a2Left / weeks) > 1 ? "s" : ""} a week</b>, plus a mock exam every few weeks.</> : <>You&apos;ve started every A2 unit. Use the time on <Link href="/dele" className="underline">mock exams</Link> and your weakest paper.</>}
          </p>
        )}
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-xl bg-soft p-4 hover:ring-1 hover:ring-accent">
            <div className="text-2xl font-bold">{t.value}</div>
            <div className="text-sm text-muted">{t.label}</div>
          </Link>
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">DELE A2 papers</h2>
          <p className="text-sm text-muted">Average of your recent unit activities, games and mock exam papers. The line marks 60%, the pass level: you need it in reading + writing and in listening + speaking.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {paper.map((p) => <Bar key={p.skill} label={p.en} sub={p.name} pct={p.pct} n={p.n} href={p.practise} />)}
        </div>
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          {[["Reading + writing", group1], ["Listening + speaking", group2]].map(([label, v]) => (
            <div key={label as string} className="rounded-xl border border-line p-3">
              <b>{label}</b>: {v === null ? <span className="text-muted">not enough data</span> : (v as number) >= PASS ? <span className="text-good">{v}%, on track to pass</span> : <span className="text-bad">{v}%, below the pass mark</span>}
            </div>
          ))}
        </div>
        {untried && scored.length > 0 && <p className="text-sm">No results for <b>{untried.en.toLowerCase()}</b> yet. <Link href={untried.practise} className="underline">Try it</Link> to complete the picture.</p>}
        {!untried && weakest && <p className="text-sm">Focus next on <b>{weakest.en.toLowerCase()}</b>: it&apos;s your lowest paper right now. <Link href={weakest.practise} className="underline">Practise it</Link>.</p>}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Supporting skills</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {SUPPORT.map((s) => <Bar key={s.skill} label={s.en} pct={avg(recent(s.skill))} n={recent(s.skill).length} href={s.practise} />)}
        </div>
      </section>

      <Analytics />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Study tools</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["/review", "🗂️ Review", "Spaced repetition for words, verb forms and your mistakes."],
            ["/conjugate", "🔤 Verb conjugator", "Every tense of any verb, with irregular forms highlighted."],
            ["/pronounce", "🎤 Pronunciation check", "Read sentences aloud and see which words came through."],
            ["/notes", "✎ My notes", "Everything you saved from the units, searchable and exportable."],
          ].map(([href, title, desc]) => (
            <Link key={href} href={href} className="rounded-xl border border-line p-4 hover:border-accent">
              <div className="font-semibold">{title}</div>
              <div className="text-sm text-muted">{desc}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
