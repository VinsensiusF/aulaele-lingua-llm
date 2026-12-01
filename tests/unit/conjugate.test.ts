import { describe, expect, it } from "vitest";
import { conjugate, isVerb } from "@/lib/conjugate";

const forms = (verb: string, tense: string) => conjugate(verb)!.tenses.find((t) => t.id === tense)!.forms.map((f) => f.form);
const kinds = (verb: string, tense: string) => conjugate(verb)!.tenses.find((t) => t.id === tense)!.forms.map((f) => f.kind);

describe("conjugate", () => {
  it("conjugates a regular -ar verb in every tense", () => {
    expect(forms("hablar", "presente")).toEqual(["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"]);
    expect(forms("hablar", "indefinido")).toEqual(["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"]);
    expect(forms("hablar", "subj-imperfecto")[3]).toBe("habláramos");
    expect(kinds("hablar", "presente").every((k) => k === "regular")).toBe(true);
  });

  it.each([
    ["tener", "indefinido", ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"]],
    ["hacer", "indefinido", ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"]],
    ["decir", "futuro", ["diré", "dirás", "dirá", "diremos", "diréis", "dirán"]],
    ["ir", "presente", ["voy", "vas", "va", "vamos", "vais", "van"]],
    ["dormir", "indefinido", ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"]],
    ["pedir", "subj-presente", ["pida", "pidas", "pida", "pidamos", "pidáis", "pidan"]],
    ["conocer", "presente", ["conozco", "conoces", "conoce", "conocemos", "conocéis", "conocen"]],
    ["construir", "presente", ["construyo", "construyes", "construye", "construimos", "construís", "construyen"]],
    ["leer", "indefinido", ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"]],
    ["conducir", "indefinido", ["conduje", "condujiste", "condujo", "condujimos", "condujisteis", "condujeron"]],
    ["enviar", "presente", ["envío", "envías", "envía", "enviamos", "enviáis", "envían"]],
    ["mantener", "imperativo", ["mantén", "mantenga", "mantengamos", "mantened", "mantengan"]],
  ])("%s · %s", (verb, tense, expected) => {
    expect(forms(verb, tense)).toEqual(expected);
  });

  it("marks spelling changes separately from irregular forms", () => {
    expect(kinds("buscar", "indefinido")[0]).toBe("spelling");
    expect(kinds("tener", "indefinido")[0]).toBe("irregular");
  });

  it("handles irregular participles and gerunds", () => {
    expect(conjugate("escribir")!.participle.form).toBe("escrito");
    expect(conjugate("volver")!.participle.form).toBe("vuelto");
    expect(conjugate("ir")!.gerund.form).toBe("yendo");
    expect(conjugate("leer")!.gerund.form).toBe("leyendo");
  });

  it("places pronouns and written accents on reflexive verbs", () => {
    expect(forms("levantarse", "presente")[0]).toBe("me levanto");
    expect(forms("levantarse", "imperativo")).toEqual(["levántate", "levántese", "levantémonos", "levantaos", "levántense"]);
    expect(forms("vestirse", "imperativo")[3]).toBe("vestíos");
    expect(forms("irse", "imperativo")).toEqual(["vete", "váyase", "vámonos", "idos", "váyanse"]);
    expect(conjugate("sentarse")!.gerund.form).toBe("sentándose");
  });

  it("rejects input that is not an infinitive", () => {
    expect(isVerb("casa")).toBe(false);
    expect(conjugate("xyz")).toBeNull();
    for (const v of ["ar", "arse", "ír", "se", "", "  "]) expect(conjugate(v)).toBeNull();
    expect(conjugate("ir")?.infinitive).toBe("ir");
    expect(conjugate("irse")?.infinitive).toBe("irse");
  });

  it("accents the stressed vowel in reunir, prohibir and similar verbs", () => {
    const pres = (v: string) => conjugate(v)!.tenses.find((t) => t.id === "presente")!.forms.map((f) => f.form);
    expect(pres("reunir")).toEqual(["reúno", "reúnes", "reúne", "reunimos", "reunís", "reúnen"]);
    expect(pres("prohibir")[0]).toBe("prohíbo");
    expect(pres("aislar")[2]).toBe("aísla");
  });

  it("changes qu to c before o and a (delinquir)", () => {
    const c = conjugate("delinquir")!;
    expect(c.tenses.find((t) => t.id === "presente")!.forms[0]).toMatchObject({ form: "delinco", kind: "spelling" });
    expect(c.tenses.find((t) => t.id === "subj-presente")!.forms[0].form).toBe("delinca");
  });
});
