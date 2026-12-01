"use client";

import { useMemo, useState } from "react";
import { COMMON_VERBS, conjugate, type Cell, type Conjugation } from "@/lib/conjugate";
import { checkText } from "@/lib/check";
import { shuffled } from "@/lib/game-pool";
import { speak } from "@/lib/speech";
import { addXp } from "@/lib/xp";
import { logSkill } from "@/lib/skills";
import { logMistake } from "@/lib/mistakes";
import { addCards } from "@/lib/srs";

const CORE = new Set(["presente", "perfecto", "indefinido", "imperfecto", "futuro", "imperativo"]);
const style: Record<Cell["kind"], string> = {
  regular: "",
  spelling: "underline decoration-dotted decoration-2 underline-offset-4 decoration-accent/60",
  irregular: "font-semibold text-accent",
};

export default function Conjugator({ initial }: { initial: string }) {
  const [input, setInput] = useState(initial || "tener");
  const [verb, setVerb] = useState(initial || "tener");
  const [all, setAll] = useState(false);
  const [drill, setDrill] = useState(false);
  const c = useMemo(() => conjugate(verb), [verb]);

  function go(v: string) {
    setVerb(v);
    setInput(v);
    setDrill(false);
    history.replaceState(null, "", `?v=${encodeURIComponent(v)}`);
  }

  const tenses = c?.tenses.filter((t) => all || CORE.has(t.id)) ?? [];
  const irregularCount = c?.tenses.flatMap((t) => t.forms).filter((f) => f.kind === "irregular").length ?? 0;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Verb conjugator</h1>
        <p className="text-muted">Type any Spanish verb, including reflexive ones like <i>levantarse</i>. Tap a form to hear it.</p>
      </div>
      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); go(input.trim().toLowerCase()); }}>
        <input className="input min-w-0 flex-1" list="verbs" value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. tener, dormir, levantarse" autoCapitalize="off" spellCheck={false} aria-label="Verb" />
        <datalist id="verbs">{COMMON_VERBS.map((v) => <option key={v} value={v} />)}</datalist>
        <button className="btn-primary">Conjugate</button>
        <button type="button" className="btn-secondary" onClick={() => go(COMMON_VERBS[Math.floor(Math.random() * COMMON_VERBS.length)])}>🎲 Random</button>
      </form>

      {!c ? (
        <p className="text-bad">That doesn&apos;t look like a Spanish infinitive. Infinitives end in -ar, -er or -ir (or -arse, -erse, -irse).</p>
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div lang="es" className="text-2xl font-bold">{c.infinitive}</div>
              <div lang="es" className="text-sm text-muted">
                gerundio <b className={style[c.gerund.kind]}>{c.gerund.form}</b> · participio <b className={style[c.participle.kind]}>{c.participle.form}</b>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn-primary" onClick={() => setDrill(!drill)}>{drill ? "Back to table" : "Drill this verb"}</button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="font-semibold text-accent">irregular</span>
            <span className={style.spelling}>spelling change</span>
            <span>regular</span>
            <label className="ml-auto flex items-center gap-2"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> All tenses (subjunctive, conditional…)</label>
          </div>
          {!c.known && irregularCount === 0 && (
            <p className="rounded-xl bg-soft p-3 text-sm text-muted">Conjugated with the regular pattern. The irregular list covers about 200 common verbs, so double-check rare ones in a dictionary.</p>
          )}
          {drill ? <Drill key={c.infinitive + all} c={c} ids={tenses.map((t) => t.id)} /> : (
            <div className="grid gap-4 sm:grid-cols-2">
              {tenses.map((t) => (
                <section key={t.id} className="rounded-2xl border border-line p-4" data-testid={`tense-${t.id}`}>
                  <h2 className="font-semibold">{t.name}</h2>
                  <p className="mb-2 text-xs text-muted">{t.mood} · {t.en}</p>
                  <table className="w-full text-sm">
                    <tbody>
                      {t.forms.map((f, p) => (
                        <tr key={p} className="border-t border-line first:border-0">
                          <td className="py-1.5 pr-2 text-muted">{t.persons[p]}</td>
                          <td className="py-1.5">
                            <button lang="es" className={`text-left hover:underline ${style[f.kind]}`} onClick={() => speak(f.form)}>{f.form}</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

type Q = { tense: string; tenseId: string; person: string; p: number; form: string };

function Drill({ c, ids }: { c: Conjugation; ids: string[] }) {
  const [qs] = useState<Q[]>(() =>
    shuffled(c.tenses.filter((t) => ids.includes(t.id)).flatMap((t) => t.forms.map((f, p) => ({ tense: t.name, tenseId: t.id, person: t.persons[p], p, form: f.form })))).slice(0, 10),
  );
  const [i, setI] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<null | "correct" | "accent" | "wrong">(null);
  const [right, setRight] = useState(0);
  const [saved, setSaved] = useState<number | null>(null);

  if (i >= qs.length) {
    const irregular = c.tenses.filter((t) => CORE.has(t.id)).flatMap((t) => t.forms.map((f, p) => ({ t, f, p }))).filter(({ f }) => f.kind === "irregular");
    return (
      <div className="space-y-4 rounded-2xl border border-line p-6 text-center">
        <div className="text-4xl font-bold">{right} / {qs.length}</div>
        <div className="font-semibold text-good">+{right} XP</div>
        {irregular.length > 0 && (
          saved === null ? (
            <button className="btn-secondary" onClick={() => setSaved(addCards(irregular.map(({ t, f, p }) => ({ id: `v:${c.infinitive}:${t.id}:${p}`, front: `${c.infinitive} · ${t.name} · ${t.persons[p]}`, back: f.form, kind: "verb" as const, source: "Conjugator" }))))}>
              Add its {irregular.length} irregular forms to my review deck
            </button>
          ) : <p className="text-sm text-muted">{saved ? `Added ${saved} cards to Review.` : "These forms are already in your review deck."}</p>
        )}
      </div>
    );
  }

  const q = qs[i];
  const strip = (f: string) => f.replace(/^(me|te|se|nos|os) /, "").replace(/^no (me|te|se|nos|os) /, "no ");

  function check(e: React.FormEvent) {
    e.preventDefault();
    if (result) {
      setResult(null);
      setValue("");
      const next = i + 1;
      setI(next);
      if (next >= qs.length) {
        addXp(right);
        logSkill("grammar", (right / qs.length) * 100);
      }
      return;
    }
    const r = checkText(value, [q.form, strip(q.form)]);
    setResult(r);
    if (r !== "wrong") setRight(right + 1);
    else logMistake({ id: `conj:${c.infinitive}:${q.tenseId}:${q.p}`, prompt: `${c.infinitive} · ${q.tense} · ${q.person}: ___`, answer: q.form, given: value.trim(), source: "Conjugator" });
  }

  return (
    <form onSubmit={check} className="space-y-4 rounded-2xl border border-line p-6">
      <div className="text-sm text-muted">Question {i + 1} of {qs.length}</div>
      <div className="text-lg"><b lang="es">{c.infinitive}</b> · {q.tense} · <b>{q.person}</b></div>
      <input className="input w-full" autoFocus value={value} onChange={(e) => setValue(e.target.value)} disabled={!!result} autoCapitalize="off" autoComplete="off" spellCheck={false} aria-label="Your answer" />
      {result && (
        <p className={result === "wrong" ? "text-bad" : "text-good"} data-testid="drill-feedback">
          {result === "correct" ? "¡Correcto!" : result === "accent" ? <>Almost: check the accent, <b>{q.form}</b></> : <>Answer: <b lang="es">{q.form}</b> (saved to your mistake notebook)</>}
        </p>
      )}
      <button className="btn-primary">{result ? (i + 1 < qs.length ? "Next" : "Finish") : "Check"}</button>
    </form>
  );
}
