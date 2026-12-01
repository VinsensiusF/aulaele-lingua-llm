"use client";

import { useState, useSyncExternalStore } from "react";
import { UNITS } from "@/data/curriculum";
import { getUnitContent } from "@/data/units";
import { getProgress } from "@/lib/progress";
import { addCards, dueCards, intervalLabel, nextBox, review, SRS_KEY, vocabCards, type Card, type Rating } from "@/lib/srs";
import { useStored } from "@/lib/store";
import { speak } from "@/lib/speech";
import { addXp } from "@/lib/xp";

const RATINGS: { r: Rating; label: string; cls: string }[] = [
  { r: "again", label: "Again", cls: "border-bad text-bad" },
  { r: "hard", label: "Hard", cls: "" },
  { r: "good", label: "Good", cls: "border-good text-good" },
  { r: "easy", label: "Easy", cls: "border-accent text-accent" },
];
const nowSub = () => () => {};
// Seconds resolution keeps the snapshot stable between React's consistency checks.
const clock = () => Math.ceil(Date.now() / 1000) * 1000 + 1000; // rounded up so cards added this second count as due
// Cards you pressed "Again" on come back at the end of this session, not only after the minute.
const LOOKAHEAD = 10 * 60_000;
const KIND_LABEL: Record<Card["kind"], string> = { vocab: "Word", mistake: "Mistake", verb: "Verb form" };

/** Spanish is on the back for word cards and on the front for everything else. */
const spanishSide = (c: Card) => (c.kind === "vocab" ? c.back : c.front.replace("___", "…"));

export default function Review() {
  const cards = useStored<Record<string, Card>>(SRS_KEY, {});
  const [, setTick] = useState(0);
  const now = useSyncExternalStore(nowSub, clock, () => 0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const [msg, setMsg] = useState("");
  const due = now ? dueCards(cards, now + LOOKAHEAD) : [];
  const total = Object.keys(cards).length;
  const card = due[0];

  function rate(r: Rating) {
    review(card.id, r);
    if (r !== "again") addXp(1);
    setFlipped(false);
    setDone(done + 1);
    setTick((t) => t + 1);
  }

  function addStudiedWords() {
    const studied = new Set(Object.keys(getProgress()).map((k) => k.split(":")[0]));
    const ids = UNITS.map((u) => u.id).filter((id) => studied.has(id));
    const n = addCards(ids.flatMap((id) => vocabCards(id, getUnitContent(id)?.vocab ?? [])));
    setMsg(ids.length ? (n ? `Added ${n} words from ${ids.length} unit${ids.length > 1 ? "s" : ""}.` : "Words from your units are already in the deck.") : "Study a unit first, or add words from a unit's Vocabulary tab.");
    setTick((t) => t + 1);
  }

  const next = Object.values(cards).filter((c) => c.due > now + LOOKAHEAD).sort((a, b) => a.due - b.due)[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Review</h1>
          <p className="text-muted">Cards you know come back less often; cards you miss come back soon. A few minutes a day beats one long session.</p>
        </div>
        <div className="text-right text-sm"><div className="text-2xl font-bold" data-testid="due-count">{due.filter((c) => c.due <= now).length}</div><div className="text-muted">due · {total} in deck</div></div>
      </div>

      {card ? (
        <div className="space-y-4">
          <div className="space-y-3 rounded-2xl border border-line p-6 text-center" data-testid="review-card">
            <div className="text-xs uppercase tracking-wide text-muted">{KIND_LABEL[card.kind]}{card.source ? ` · ${card.source}` : ""}</div>
            <div lang={card.kind === "vocab" ? "en" : "es"} className="text-xl font-semibold">{card.front}</div>
            {flipped && (
              <>
                <hr className="border-line" />
                <div lang="es" className="text-2xl font-bold text-accent">{card.back}</div>
                {card.note && <div className="text-sm text-muted">{card.note}</div>}
              </>
            )}
          </div>
          {!flipped ? (
            <div className="flex gap-2">
              <button className="btn-primary flex-1" onClick={() => setFlipped(true)}>Show answer</button>
              <button className="btn-secondary" onClick={() => speak(spanishSide(card))} aria-label="Listen">🔊</button>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {RATINGS.map(({ r, label, cls }) => (
                <button key={r} className={`btn-secondary flex flex-col !px-2 ${cls}`} onClick={() => rate(r)}>
                  <span>{label}</span>
                  <span className="text-xs text-muted">{r === "again" ? "1 min" : intervalLabel(nextBox(card.box, r))}</span>
                </button>
              ))}
            </div>
          )}
          <p className="text-center text-xs text-muted">{done} reviewed this session</p>
        </div>
      ) : (
        <div className="space-y-3 rounded-2xl bg-soft p-6 text-center">
          <div className="text-3xl">{total ? "🎉" : "🗂️"}</div>
          <p className="font-semibold">{total ? "Nothing due right now." : "Your deck is empty."}</p>
          {next && <p className="text-sm text-muted">Next card due {new Date(next.due).toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" })}.</p>}
          <p className="text-sm text-muted">Wrong answers in exercises, games and the conjugator are added automatically.</p>
        </div>
      )}
      <div className="text-sm">
        <button className="underline" onClick={addStudiedWords}>Add the words from units I&apos;ve studied</button>
        {msg && <span className="ml-2 text-muted">{msg}</span>}
      </div>
    </div>
  );
}
