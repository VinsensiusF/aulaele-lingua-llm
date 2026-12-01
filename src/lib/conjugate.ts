// Rule-based Spanish conjugator. Think of it as a recipe card plus a list of exceptions:
// every verb follows the regular -ar/-er/-ir recipe, then the exception tables below swap in
// irregular stems or whole forms. Each form is computed three ways (no rules, spelling rules
// only, everything) so the UI can tell a spelling change (busqué) from a real irregular (tuve).

export const PERSONS = ["yo", "tú", "él / ella / usted", "nosotros/as", "vosotros/as", "ellos / ellas / ustedes"];
export const IMP_PERSONS = ["tú", "usted", "nosotros/as", "vosotros/as", "ustedes"];
const REFLEXIVE = ["me", "te", "se", "nos", "os", "se"];

type Mode = "naive" | "ortho" | "full";
type Cls = "ar" | "er" | "ir";
export type Kind = "regular" | "spelling" | "irregular";
export type Cell = { form: string; kind: Kind };
export type Tense = { id: string; name: string; en: string; mood: "Indicativo" | "Subjuntivo" | "Imperativo"; persons: string[]; forms: Cell[] };
export type Conjugation = { infinitive: string; reflexive: boolean; known: boolean; gerund: Cell; participle: Cell; tenses: Tense[] };

// ---------- exception tables (keys are base verbs; compounds like mantener reuse tener) ----------

const IE = "pensar empezar comenzar cerrar despertar sentar recomendar nevar calentar merendar atravesar confesar negar fregar regar tropezar apretar gobernar temblar querer entender perder encender defender atender tender preferir sentir mentir divertir convertir sugerir herir hervir advertir referir venir tener".split(" ");
const UE = "poder volver devolver resolver envolver mover llover doler soler morder contar encontrar costar recordar acordar acostar almorzar mostrar demostrar probar aprobar comprobar soñar sonar volar rogar colgar forzar torcer dormir morir jugar".split(" ");
const I = "pedir servir repetir seguir conseguir perseguir elegir corregir vestir medir impedir despedir competir decir gemir".split(" ");
const STEM: Record<string, "ie" | "ue" | "i"> = Object.fromEntries([...IE.map((v) => [v, "ie"]), ...UE.map((v) => [v, "ue"]), ...I.map((v) => [v, "i"])]);

const YO: Record<string, string> = { hacer: "hago", poner: "pongo", salir: "salgo", valer: "valgo", tener: "tengo", venir: "vengo", decir: "digo", traer: "traigo", caer: "caigo", saber: "sé", caber: "quepo", oír: "oigo", ver: "veo" };
// Verbs that stress (and write an accent on) the i or u of the stem: envío, continúo.
const ACCENTED = new Set("enviar confiar guiar esquiar fotografiar vaciar variar ampliar enfriar desviar continuar actuar graduar evaluar situar acentuar reunir prohibir rehusar aislar".split(" "));

const PRES_FULL: Record<string, string[]> = {
  ser: ["soy", "eres", "es", "somos", "sois", "son"],
  estar: ["estoy", "estás", "está", "estamos", "estáis", "están"],
  ir: ["voy", "vas", "va", "vamos", "vais", "van"],
  haber: ["he", "has", "ha", "hemos", "habéis", "han"],
  dar: ["doy", "das", "da", "damos", "dais", "dan"],
  ver: ["veo", "ves", "ve", "vemos", "veis", "ven"],
  oír: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"],
  reír: ["río", "ríes", "ríe", "reímos", "reís", "ríen"],
  oler: ["huelo", "hueles", "huele", "olemos", "oléis", "huelen"],
};
const SUBJ_FULL: Record<string, string[]> = {
  ser: ["sea", "seas", "sea", "seamos", "seáis", "sean"],
  estar: ["esté", "estés", "esté", "estemos", "estéis", "estén"],
  ir: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
  haber: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"],
  dar: ["dé", "des", "dé", "demos", "deis", "den"],
  saber: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"],
  reír: ["ría", "rías", "ría", "riamos", "riais", "rían"],
  oler: ["huela", "huelas", "huela", "olamos", "oláis", "huelan"],
};
const PRET_FULL: Record<string, string[]> = {
  ser: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
  ir: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
  dar: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
  ver: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
  reír: ["reí", "reíste", "rio", "reímos", "reísteis", "rieron"],
};
const IMPF_FULL: Record<string, string[]> = {
  ser: ["era", "eras", "era", "éramos", "erais", "eran"],
  ir: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
  ver: ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
};
const STRONG: Record<string, string> = { tener: "tuv", estar: "estuv", andar: "anduv", poder: "pud", poner: "pus", saber: "sup", caber: "cup", haber: "hub", hacer: "hic", querer: "quis", venir: "vin", decir: "dij", traer: "traj" };
const FUT: Record<string, string> = { tener: "tendr", poner: "pondr", salir: "saldr", venir: "vendr", valer: "valdr", poder: "podr", saber: "sabr", caber: "cabr", haber: "habr", querer: "querr", hacer: "har", decir: "dir" };
const IMP_TU: Record<string, string> = { decir: "di", hacer: "haz", ir: "ve", poner: "pon", salir: "sal", ser: "sé", tener: "ten", venir: "ven" };
const GER: Record<string, string> = { ir: "yendo", poder: "pudiendo", reír: "riendo" };
const PART: [string, string][] = [["volver", "vuelto"], ["solver", "suelto"], ["cribir", "crito"], ["cubrir", "cubierto"], ["abrir", "abierto"], ["poner", "puesto"], ["hacer", "hecho"], ["decir", "dicho"], ["morir", "muerto"], ["romper", "roto"], ["freír", "frito"], ["imprimir", "impreso"]];
const PART_EXACT: Record<string, string> = { ver: "visto", prever: "previsto" };
// Bases whose compounds share their irregularities (obtener, componer, deshacer, prevenir, atraer...).
const COMPOUND_BASES = ["tener", "venir", "poner", "hacer", "traer", "decir", "salir", "caer", "valer", "volver", "mover", "seguir", "vestir", "reír"];
const NO_ZC = new Set(["hacer", "cocer", "mecer", "decir"]);

// ---------- small helpers ----------

const ACUTE: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
const isVowel = (c: string) => "aeiouáéíóúü".includes(c);
const strong = (c: string) => "aeoáéóíú".includes(c); // accented i/u act as strong (hiatus)

function resolve(inf: string) {
  if (STEM[inf] || YO[inf] || PRES_FULL[inf] || STRONG[inf] || FUT[inf]) return { prefix: "", base: inf };
  for (const b of COMPOUND_BASES) if (inf.length > b.length && inf.endsWith(b)) return { prefix: inf.slice(0, -b.length), base: b };
  return { prefix: "", base: inf };
}

/** Swap the last stem vowel: e→ie, o→ue (u→ue in jugar), e→i. */
function changeStem(stem: string, type: "ie" | "ue" | "i") {
  const i = type === "ue" ? (stem.endsWith("jug") ? stem.lastIndexOf("u") : stem.lastIndexOf("o")) : stem.lastIndexOf("e");
  if (i < 0) return stem;
  return stem.slice(0, i) + (type === "i" ? "i" : type) + stem.slice(i + 1);
}

/** The -ir verbs' second change (sintió, durmiendo, pidamos): e→i, o→u. */
function weakStem(stem: string, type: "ie" | "ue" | "i") {
  const i = type === "ue" ? stem.lastIndexOf("o") : stem.lastIndexOf("e");
  if (i < 0) return stem;
  return stem.slice(0, i) + (type === "ue" ? "u" : "i") + stem.slice(i + 1);
}

/** Spelling rules that keep the sound: busc+é → busqué, cog+o → cojo, segu+o → sigo, venc+o → venzo. */
function join(stem: string, end: string, cls: Cls, mode: Mode) {
  if (mode === "naive") return stem + end;
  const f = end[0];
  if (cls === "ar" && "eé".includes(f)) {
    if (stem.endsWith("gu")) return stem.slice(0, -2) + "gü" + end;
    if (stem.endsWith("c")) return stem.slice(0, -1) + "qu" + end;
    if (stem.endsWith("g")) return stem.slice(0, -1) + "gu" + end;
    if (stem.endsWith("z")) return stem.slice(0, -1) + "c" + end;
  }
  if (cls !== "ar" && "aoáó".includes(f)) {
    if (stem.endsWith("gu") && cls === "ir") return stem.slice(0, -1) + end;
    if (stem.endsWith("qu") && cls === "ir") return stem.slice(0, -2) + "c" + end; // delinquir → delinco
    if (stem.endsWith("g")) return stem.slice(0, -1) + "j" + end;
    if (stem.endsWith("c")) {
      const before = stem[stem.length - 2] ?? "";
      if (!isVowel(before)) return stem.slice(0, -1) + "z" + end;
    }
  }
  return stem + end;
}

/** Positions of syllable nuclei, choosing the vowel that would carry the stress in each. */
function nuclei(w: string) {
  const out: number[] = [];
  let i = 0;
  while (i < w.length) {
    const silentU = w[i] === "u" && (w[i - 1] === "q" || (w[i - 1] === "g" && "eiéí".includes(w[i + 1] ?? "")));
    if (!isVowel(w[i]) || silentU) {
      i++;
      continue;
    }
    let j = i;
    const group = [i];
    while (j + 1 < w.length && isVowel(w[j + 1]) && !(strong(w[j]) && strong(w[j + 1]))) group.push(++j);
    const s = group.find((k) => strong(w[k]));
    out.push(s ?? group[group.length - 1]);
    i = j + 1;
  }
  return out;
}

function stressOf(w: string) {
  const marked = [...w].findIndex((c) => "áéíóú".includes(c));
  if (marked >= 0) return marked;
  const n = nuclei(w);
  if (n.length < 2) return n[0] ?? 0;
  return /[aeiouns]$/.test(w) ? n[n.length - 2] : n[n.length - 1];
}

/** Attach a pronoun and add the written accent the stress now needs: levanta+te → levántate. */
function enclitic(w: string, pron: string, at = stressOf(w)) {
  const joined = w + pron;
  if ([...w].some((c) => "áéíóú".includes(c))) return joined;
  if (stressOf(joined) === at) return joined;
  return joined.slice(0, at) + (ACUTE[joined[at]] ?? joined[at]) + joined.slice(at + 1);
}

// ---------- the conjugator, run once per mode ----------

function build(inf: string, mode: Mode) {
  const full = mode === "full";
  const { prefix, base } = resolve(inf);
  const look = <T,>(t: Record<string, T>) => (full ? t[base] : undefined);
  const cls: Cls = inf.endsWith("ar") ? "ar" : inf.endsWith("er") ? "er" : "ir";
  const stem = inf.slice(0, -2);
  const plain = inf.replace(/í(?=r$)/, "i");
  const sc = full ? STEM[base] : undefined;
  const acc = full && ACCENTED.has(inf);
  const pre = (a: string[]) => a.map((f) => prefix + f);
  // Vowel-ending -er/-ir stems (le-, cre-, ca-, o-) get y and accents: leyó, leímos, leyendo.
  const vowelStem = mode !== "naive" && cls !== "ar" && /[aeo]$/.test(stem);
  // -uir verbs (construir, huir, incluir) insert y: construyo, construyó.
  const uir = full && cls === "ir" && /[^gq]u$/.test(stem);
  const zc = full && cls !== "ar" && /[aeiou]c$/.test(stem) && !NO_ZC.has(base) && !NO_ZC.has(inf);
  const ducir = full && inf.endsWith("ducir");

  // Present indicative
  const PRES: Record<Cls, string[]> = { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] };
  const yoOf = (s: string) => {
    const y = look(YO);
    if (y) return prefix + y;
    if (zc) return s.slice(0, -1) + "zco";
    if (uir) return s + "yo";
    return join(s, "o", cls, mode);
  };
  const pres = look(PRES_FULL) ? pre(look(PRES_FULL)!) : PRES[cls].map((e, p) => {
    const stressed = [0, 1, 2, 5].includes(p);
    const s = sc && stressed ? changeStem(stem, sc) : acc && stressed ? stem.replace(/[iu](?=[^iu]*$)/, (v) => ACUTE[v]) : stem;
    if (p === 0) return yoOf(s);
    if (uir && [1, 2, 5].includes(p)) return s + "y" + e;
    return join(s, e, cls, mode);
  });

  // Present subjunctive: built on the yo stem (tengo → tenga, conozco → conozca).
  const SUBJ: Record<Cls, string[]> = { ar: ["e", "es", "e", "emos", "éis", "en"], er: ["a", "as", "a", "amos", "áis", "an"], ir: ["a", "as", "a", "amos", "áis", "an"] };
  const nosStem = sc && cls === "ir" ? weakStem(stem, sc) : stem;
  const subj = look(SUBJ_FULL)
    ? pre(look(SUBJ_FULL)!)
    : SUBJ[cls].map((e, p) => {
        const yo = [3, 4].includes(p) ? yoOf(nosStem) : pres[0];
        const ys = yo.endsWith("o") ? yo.slice(0, -1) : yo;
        return cls === "ar" ? join(ys, e, cls, mode) : ys + e;
      });

  // Preterite
  const PRET: Record<Cls, string[]> = { ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"], ir: ["í", "iste", "ió", "imos", "isteis", "ieron"] };
  let pret: string[];
  const strongStem = look(STRONG) ? prefix + look(STRONG) : ducir ? inf.slice(0, -5) + "duj" : null;
  if (look(PRET_FULL)) pret = pre(look(PRET_FULL)!);
  else if (strongStem) {
    pret = ["e", "iste", "o", "imos", "isteis", "ieron"].map((e) => strongStem + (e === "ieron" && strongStem.endsWith("j") ? "eron" : e));
    if (base === "hacer") pret[2] = prefix + "hizo";
  } else
    pret = PRET[cls].map((e, p) => {
      const s = sc && cls === "ir" && [2, 5].includes(p) ? weakStem(stem, sc) : stem;
      if ((vowelStem || uir) && (p === 2 || p === 5)) return s + (p === 2 ? "yó" : "yeron");
      if (vowelStem && [1, 3, 4].includes(p)) return s + e.replace("i", "í");
      return join(s, e, cls, mode);
    });

  // Imperfect
  const IMPF: Record<Cls, string[]> = { ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"], ir: ["ía", "ías", "ía", "íamos", "íais", "ían"] };
  const impf = look(IMPF_FULL) ? pre(look(IMPF_FULL)!) : IMPF[cls].map((e) => stem + e);

  // Future and conditional: on the infinitive, or a shortened stem (tendr-, har-).
  const fstem = look(FUT) ? prefix + look(FUT) : plain;
  const fut = ["é", "ás", "á", "emos", "éis", "án"].map((e) => fstem + e);
  const cond = ["ía", "ías", "ía", "íamos", "íais", "ían"].map((e) => fstem + e);

  // Imperfect subjunctive: from the ellos preterite (tuvieron → tuviera).
  const r = pret[5].slice(0, -3);
  const isubj = ["ra", "ras", "ra", "ramos", "rais", "ran"].map((e, p) => (p === 3 ? r.slice(0, -1) + (ACUTE[r.slice(-1)] ?? r.slice(-1)) : r) + e);

  // Non-finite forms
  let ger = look(GER) ? prefix + look(GER) : cls === "ar" ? stem + "ando" : (sc && cls === "ir" ? weakStem(stem, sc) : stem) + "iendo";
  if (!look(GER) && (vowelStem || uir)) ger = stem + "yendo";
  let part = cls === "ar" ? stem + "ado" : stem + (vowelStem ? "ído" : "ido");
  if (full) {
    const exact = PART_EXACT[inf];
    const suf = PART.find(([s]) => inf.endsWith(s));
    if (exact) part = exact;
    else if (suf) part = inf.slice(0, -suf[0].length) + suf[1];
  }

  // Imperative (tú, usted, nosotros, vosotros, ustedes)
  let tu = look(IMP_TU) ? prefix + look(IMP_TU) : pres[2];
  if (prefix && look(IMP_TU)) {
    if (base === "decir") tu = pres[2];
    // mantén, compón, prevén: the stress now falls on a final syllable ending in n, which takes an accent.
    else if (tu.endsWith("n")) tu = tu.replace(/([aeiou])n$/, (_, v: string) => ACUTE[v] + "n");
  }
  const vos = full && inf === "ir" ? "id" : inf.slice(0, -1) + "d";
  const impAff = [tu, subj[2], full && inf === "ir" ? "vamos" : subj[3], vos, subj[5]];
  const impNeg = [subj[1], subj[2], subj[3], subj[4], subj[5]].map((f) => "no " + f);

  return { pres, subj, pret, impf, fut, cond, isubj, ger, part, impAff, impNeg, haberPres: PRES_FULL.haber, haberImpf: ["había", "habías", "había", "habíamos", "habíais", "habían"] };
}

// ---------- public API ----------

export function normalizeVerb(input: string) {
  return input.trim().toLowerCase().replace(/\s+/g, "");
}

export function isVerb(v: string) {
  // A stem is required ("ar" or "arse" alone is not a verb); "ir" is the one verb that is only an ending.
  return /^(?:[a-záéíóúñü]+(?:ar|er|ir|ír)|ir)(?:se)?$/.test(v);
}

export function isKnown(inf: string) {
  const { base } = resolve(inf);
  return Boolean(STEM[base] || YO[base] || PRES_FULL[base] || STRONG[base] || FUT[base] || PRET_FULL[base] || inf.endsWith("ducir") || /[aeiou]cer$|[aeiou]cir$|[^gq]uir$/.test(inf));
}

export function conjugate(input: string): Conjugation | null {
  const v = normalizeVerb(input);
  if (!isVerb(v)) return null;
  const reflexive = v.endsWith("se") && /(ar|er|ir|ír)se$/.test(v);
  const inf = reflexive ? v.slice(0, -2) : v;
  const [n, o, f] = (["naive", "ortho", "full"] as Mode[]).map((m) => build(inf, m));

  const kind = (a: string, b: string, c: string): Kind => (c !== b ? "irregular" : b !== a ? "spelling" : "regular");
  const cells = (key: keyof typeof f, fmt: (form: string, p: number) => string) =>
    (f[key] as string[]).map((form, p) => ({ form: fmt(form, p), kind: kind((n[key] as string[])[p], (o[key] as string[])[p], form) }));
  const refl = (form: string, p: number) => (reflexive ? `${REFLEXIVE[p]} ${form}` : form);
  const compound = (aux: "haberPres" | "haberImpf") =>
    f[aux].map((h, p) => ({ form: refl(`${h} ${f.part}`, p), kind: kind(n.part, o.part, f.part) }));
  // Imperative persons map to tú, usted, nosotros, vosotros, ustedes.
  const impPron = ["te", "se", "nos", "os", "se"];
  const affRefl = (form: string, p: number) => {
    if (!reflexive) return form;
    if (p === 3) return inf === "ir" ? "idos" : enclitic(form.slice(0, -1), "os", stressOf(form));
    if (p === 2) return enclitic(form.slice(0, -1), "nos");
    return enclitic(form, impPron[p]);
  };
  const negRefl = (form: string, p: number) => (reflexive ? form.replace(/^no /, `no ${impPron[p]} `) : form);

  const T = (id: string, name: string, en: string, mood: Tense["mood"], forms: Cell[], persons = PERSONS): Tense => ({ id, name, en, mood, persons, forms });
  return {
    infinitive: v,
    reflexive,
    known: isKnown(inf),
    gerund: { form: reflexive ? enclitic(f.ger, "se") : f.ger, kind: kind(n.ger, o.ger, f.ger) },
    participle: { form: f.part, kind: kind(n.part, o.part, f.part) },
    tenses: [
      T("presente", "Presente", "present: I speak", "Indicativo", cells("pres", refl)),
      T("perfecto", "Pretérito perfecto", "present perfect: I have spoken", "Indicativo", compound("haberPres")),
      T("indefinido", "Pretérito indefinido", "simple past: I spoke", "Indicativo", cells("pret", refl)),
      T("imperfecto", "Pretérito imperfecto", "past habit: I used to speak", "Indicativo", cells("impf", refl)),
      T("pluscuamperfecto", "Pluscuamperfecto", "past perfect: I had spoken", "Indicativo", compound("haberImpf")),
      T("futuro", "Futuro", "future: I will speak", "Indicativo", cells("fut", refl)),
      T("condicional", "Condicional", "conditional: I would speak", "Indicativo", cells("cond", refl)),
      T("subj-presente", "Presente de subjuntivo", "present subjunctive: (that) I speak", "Subjuntivo", cells("subj", refl)),
      T("subj-imperfecto", "Imperfecto de subjuntivo", "past subjunctive: (if) I spoke", "Subjuntivo", cells("isubj", refl)),
      T("imperativo", "Imperativo afirmativo", "commands: speak!", "Imperativo", cells("impAff", affRefl), IMP_PERSONS),
      T("imperativo-neg", "Imperativo negativo", "negative commands: don't speak!", "Imperativo", cells("impNeg", negRefl), IMP_PERSONS),
    ],
  };
}

/** Common verbs for suggestions and "random verb". */
export const COMMON_VERBS = (
  "ser estar tener hacer ir poder decir dar ver saber querer llegar pasar deber poner parecer quedar creer hablar llevar dejar seguir encontrar llamar venir pensar salir volver tomar conocer vivir sentir tratar mirar contar empezar esperar buscar existir entrar trabajar escribir perder producir ocurrir entender pedir recibir recordar terminar permitir aparecer conseguir comenzar servir sacar necesitar mantener resultar leer caer cambiar presentar crear abrir considerar oír acabar convertir ganar formar traer partir morir aceptar realizar suponer comprender lograr explicar preguntar tocar reconocer estudiar alcanzar nacer dirigir correr utilizar pagar ayudar gustar jugar escuchar cumplir ofrecer descubrir levantarse intentar usar decidir repetir olvidar valer comer mostrar ocupar mover continuar suceder cerrar construir dormir elegir conducir divertirse ducharse despertarse acostarse vestirse sentarse irse reír freír"
).split(" ");
