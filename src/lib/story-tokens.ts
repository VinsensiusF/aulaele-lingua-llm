// Splits a paragraph into plain text and glossary hits, matching the longest phrase first
// ("vuelve a dormir" before "vuelve"), so tapping a phrase translates the whole phrase.

export type Piece = { text: string; key?: string };

const clean = (w: string) => w.toLowerCase().replace(/^[¡¿«"(]+|[.,;:!?»")]+$/g, "");

export function tokenize(paragraph: string, glossary: Record<string, string>): Piece[] {
  const keys = new Set(Object.keys(glossary));
  const maxLen = Math.max(1, ...[...keys].map((k) => k.split(" ").length));
  const words = paragraph.split(/(\s+)/); // keep whitespace tokens at odd indexes
  const out: Piece[] = [];
  let i = 0;
  while (i < words.length) {
    if (i % 2 === 1) {
      out.push({ text: words[i++] });
      continue;
    }
    let hit = 0;
    for (let n = maxLen; n >= 1 && !hit; n--) {
      const span = words.slice(i, i + n * 2 - 1);
      if (span.length < n * 2 - 1) continue;
      const phrase = span.filter((_, k) => k % 2 === 0).map(clean).join(" ");
      if (keys.has(phrase)) hit = n;
    }
    if (!hit) {
      out.push({ text: words[i++] });
      continue;
    }
    const span = words.slice(i, i + hit * 2 - 1);
    const raw = span.join("");
    // Keep leading/trailing punctuation outside the tappable part.
    const lead = raw.match(/^[¡¿«"(]+/)?.[0] ?? "";
    const trail = raw.match(/[.,;:!?»")]+$/)?.[0] ?? "";
    if (lead) out.push({ text: lead });
    out.push({ text: raw.slice(lead.length, raw.length - trail.length), key: span.filter((_, k) => k % 2 === 0).map(clean).join(" ") });
    if (trail) out.push({ text: trail });
    i += hit * 2 - 1;
  }
  return out;
}
