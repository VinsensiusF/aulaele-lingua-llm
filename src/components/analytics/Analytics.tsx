"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { useStored } from "@/lib/store";
import { SKILLS_KEY, type Skill } from "@/lib/skills";
import { SRS_KEY, type Card } from "@/lib/srs";
import { MISTAKES_KEY, type Mistake } from "@/lib/mistakes";
import { activityWeeks, deckByBox, mistakesBySource, trend } from "@/lib/analytics";

// Learner analytics: hand-drawn SVG charts (no chart library) on top of the data already in localStorage.
// One series per chart, so every chart uses the accent colour; text always uses the text colours.

const SKILL_NAMES: [Skill, string][] = [
  ["reading", "Reading"],
  ["listening", "Listening"],
  ["writing", "Writing"],
  ["speaking", "Speaking"],
  ["grammar", "Grammar"],
  ["vocab", "Vocabulary"],
];
const PASS = 60;
const noSub = () => () => {};
const todayIso = () => new Date().toLocaleDateString("en-CA");
const fmtDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const fmtTime = (at: number) => new Date(at).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

function Panel({ title, sub, children, table }: { title: string; sub: string; children: ReactNode; table: ReactNode }) {
  return (
    <section className="space-y-3 rounded-2xl border border-line p-4">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-xs text-muted">{sub}</p>
      </div>
      {children}
      <details className="text-sm">
        <summary className="cursor-pointer text-xs text-muted">Show as a table</summary>
        <table className="mt-2 w-full text-left text-xs">{table}</table>
      </details>
    </section>
  );
}

function Tip({ x, top, children }: { x: number; top: string; children: ReactNode }) {
  return (
    <div role="status" className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-line bg-surface px-2 py-1 text-xs shadow-sm" style={{ left: `${x}%`, top }}>
      {children}
    </div>
  );
}

function Calendar({ days }: { days: string[] }) {
  const today = useSyncExternalStore(noSub, todayIso, () => "");
  const [hover, setHover] = useState<{ w: number; d: number } | null>(null);
  if (!today) return <div className="h-28" />;
  const { cols, active } = activityWeeks(days, today);
  const S = 14, G = 3; // cell and gap, in SVG units
  const W = cols.length * (S + G) + 20, H = 7 * (S + G);
  const cell = hover && cols[hover.w][hover.d];
  return (
    <Panel
      title="Practice calendar"
      sub={`${active} day${active === 1 ? "" : "s"} with practice in the last 12 weeks. A filled square is a day you earned XP.`}
      table={<tbody>{cols.flat().filter((c) => c.active).map((c) => <tr key={c.date}><td>{fmtDate(c.date)}</td><td>practised</td></tr>)}</tbody>}
    >
      <div className="relative" data-testid="chart-calendar">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xs" role="img" aria-label={`Practice calendar: ${active} active day${active === 1 ? "" : "s"} in 12 weeks`} onMouseLeave={() => setHover(null)}>
          {["M", "", "W", "", "F", "", ""].map((l, i) => l && <text key={i} x={0} y={i * (S + G) + S - 3} className="fill-[var(--muted)] text-[9px]">{l}</text>)}
          {cols.map((col, w) => col.map((c, d) => (
            <rect
              key={c.date}
              x={20 + w * (S + G)} y={d * (S + G)} width={S} height={S} rx={3}
              className={c.active ? "fill-[var(--accent)]" : c.future ? "fill-transparent" : "fill-[var(--soft)] stroke-[var(--line)]"}
              onMouseEnter={() => !c.future && setHover({ w, d })}
            />
          )))}
        </svg>
        {cell && <Tip x={((20 + hover.w * (S + G) + S / 2) / W) * 100} top={`${((hover.d * (S + G)) / H) * 100}%`}>{fmtDate(cell.date)}: {cell.active ? "practised" : "no practice"}</Tip>}
      </div>
    </Panel>
  );
}

function Trend({ name, points }: { name: string; points: { pct: number; at: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 200, H = 70, P = 4;
  const x = (i: number) => (points.length < 2 ? W / 2 : P + (i * (W - 2 * P)) / (points.length - 1));
  const y = (v: number) => H - P - (v * (H - 2 * P)) / 100;
  const last = points.at(-1);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.pct).toFixed(1)}`).join("");
  function move(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const fx = ((e.clientX - r.left) / r.width) * W;
    let best = 0;
    points.forEach((_, i) => { if (Math.abs(x(i) - fx) < Math.abs(x(best) - fx)) best = i; });
    setHover(best);
  }
  const h = hover !== null ? points[hover] : null;
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted">{last ? `${last.pct}% latest` : "no results yet"}</span>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-[70px] w-full" preserveAspectRatio="none" role="img" aria-label={`${name}: ${points.length} results${last ? `, latest ${last.pct}%` : ""}`} onPointerMove={points.length ? move : undefined} onPointerLeave={() => setHover(null)}>
          <rect x={0} y={0} width={W} height={H} className="fill-[var(--soft)]" rx={6} />
          <line x1={0} x2={W} y1={y(PASS)} y2={y(PASS)} className="stroke-[var(--muted)]" strokeDasharray="3 3" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          {points.length > 1 && <path d={path} fill="none" className="stroke-[var(--accent)]" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
          {h && <line x1={x(hover!)} x2={x(hover!)} y1={0} y2={H} className="stroke-[var(--line)]" strokeWidth={1} vectorEffect="non-scaling-stroke" />}
        </svg>
        {/* Markers in HTML so they stay round when the SVG stretches. */}
        {points.map((p, i) => (i === points.length - 1 || i === hover) && (
          <span key={i} className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-accent" style={{ left: `${(x(i) / W) * 100}%`, top: `${(y(p.pct) / H) * 100}%` }} />
        ))}
        {h && <Tip x={(x(hover!) / W) * 100} top={`calc(${(y(h.pct) / H) * 100}% - 8px)`}>{fmtTime(h.at)}: <b>{h.pct}%</b></Tip>}
      </div>
    </div>
  );
}

function Bars({ rows, label, testId, empty }: { rows: { key: string; label: string; count: number }[]; label: string; testId: string; empty: ReactNode }) {
  const [hover, setHover] = useState<string | null>(null);
  const max = Math.max(1, ...rows.map((r) => r.count));
  if (rows.every((r) => r.count === 0)) return <p className="text-sm text-muted">{empty}</p>;
  return (
    <ul className="space-y-1.5" data-testid={testId} aria-label={label}>
      {rows.map((r) => (
        <li key={r.key} className="grid grid-cols-[5.5rem_1fr_2rem] items-center gap-2 text-sm" onMouseEnter={() => setHover(r.key)} onMouseLeave={() => setHover(null)}>
          <span className="truncate text-muted" title={r.label}>{r.label}</span>
          <span className="h-3 rounded-r bg-soft">
            <span className={`block h-3 rounded-r bg-accent transition-opacity ${hover && hover !== r.key ? "opacity-50" : ""}`} style={{ width: `${(r.count / max) * 100}%`, minWidth: r.count ? 3 : 0 }} />
          </span>
          <span className="text-right tabular-nums">{r.count}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Analytics() {
  const xp = useStored<{ days?: string[] }>("st-xp-v1", {});
  const skills = useStored<Partial<Record<Skill, { pct: number; at: number }[]>>>(SKILLS_KEY, {});
  const cards = useStored<Record<string, Card>>(SRS_KEY, {});
  const mistakes = useStored<Record<string, Mistake>>(MISTAKES_KEY, {});
  const deck = deckByBox(cards);
  const sources = mistakesBySource(mistakes);
  const trends = SKILL_NAMES.map(([s, name]) => ({ s, name, points: trend(skills[s]) }));

  return (
    <section className="space-y-4" data-testid="analytics">
      <div>
        <h2 className="text-xl font-semibold">Your learning analytics</h2>
        <p className="text-sm text-muted">Everything here is worked out in your browser from your own practice. Nothing is sent anywhere.</p>
      </div>
      <Calendar days={Array.isArray(xp.days) ? xp.days : []} />
      <Panel
        title="Scores over time"
        sub="Your last 20 results per skill, oldest on the left. The dashed line is the 60% pass level. Hover to see each result."
        table={<><thead><tr><th>Skill</th><th>Date</th><th>Score</th></tr></thead><tbody>{trends.flatMap((t) => t.points.map((p, i) => <tr key={t.s + i}><td>{t.name}</td><td>{fmtTime(p.at)}</td><td>{p.pct}%</td></tr>))}</tbody></>}
      >
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2" data-testid="chart-trends">
          {trends.map((t) => <Trend key={t.s} name={t.name} points={t.points} />)}
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel
          title="Review deck by box"
          sub="Cards move right each time you remember them. The label is how long until a card comes back."
          table={<><thead><tr><th>Box</th><th>Interval</th><th>Cards</th></tr></thead><tbody>{deck.map((b) => <tr key={b.box}><td>{b.box}</td><td>{b.label}</td><td>{b.count}</td></tr>)}</tbody></>}
        >
          <Bars testId="chart-deck" label="Review cards per box" rows={deck.map((b) => ({ key: String(b.box), label: b.label === "new" ? "New" : `Every ${b.label}`, count: b.count }))} empty={<>Your deck is empty. <Link href="/review" className="underline">Add words</Link> from any unit.</>} />
        </Panel>
        <Panel
          title="Mistakes by activity"
          sub="Where your open mistakes came from. Fix them in the mistake notebook."
          table={<><thead><tr><th>Activity</th><th>Mistakes</th></tr></thead><tbody>{sources.map((s) => <tr key={s.source}><td>{s.source}</td><td>{s.count}</td></tr>)}</tbody></>}
        >
          <Bars testId="chart-mistakes" label="Open mistakes per activity" rows={sources.map((s) => ({ key: s.source, label: s.source, count: s.count }))} empty="No open mistakes. Nice work." />
        </Panel>
      </div>
    </section>
  );
}
