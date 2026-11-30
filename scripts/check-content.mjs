// Sanity-checks unit content: run with `node --experimental-strip-types scripts/check-content.mjs`
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

const dir = new URL("../src/data/units/", import.meta.url);
let errors = 0;
const err = (u, m) => { errors++; console.log(`${u}: ${m}`); };

for (const f of readdirSync(dir).filter((f) => /^a[12]-u\d+\.ts$/.test(f))) {
  const mod = await import(pathToFileURL(new URL(f, dir).pathname));
  const c = Object.values(mod)[0];
  const exSets = [...c.grammar.map((g) => [g.id, g.exercises]), ...c.reading.map((r) => [r.id, r.questions])];
  for (const [sid, exs] of exSets) {
    const ids = new Set();
    for (const e of exs) {
      if (ids.has(e.id)) err(c.unitId, `${sid}: duplicate id ${e.id}`);
      ids.add(e.id);
      if (e.kind === "choice" && !(e.answer >= 0 && e.answer < e.options.length)) err(c.unitId, `${sid}/${e.id}: answer out of range`);
      if (e.kind === "fill" && e.prompt.split("___").length !== 2) err(c.unitId, `${sid}/${e.id}: needs exactly one ___`);
      if (e.kind === "order" && [...e.words].sort().join(" ") !== e.answer.split(" ").sort().join(" ")) err(c.unitId, `${sid}/${e.id}: words don't match answer`);
    }
  }
  if (!c.speaking.length || !c.writing.length || !c.vocab.length) err(c.unitId, "missing section");
  console.log(`${c.unitId}: ${c.grammar.reduce((n, g) => n + g.exercises.length, 0)} drills, ${c.reading.reduce((n, r) => n + r.questions.length, 0)} reading Qs, ${c.speaking.length} speaking, ${c.vocab.length} vocab`);
}
console.log(errors ? `${errors} problem(s)` : "All content OK");
process.exit(errors ? 1 : 0);
