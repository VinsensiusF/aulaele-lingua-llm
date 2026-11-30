// One question per unit, in course order. Original items written for this app.
export type PlacementItem = { unitId: string; prompt: string; options: string[]; answer: number };

export const PLACEMENT: PlacementItem[] = [
  { unitId: "a1-u0", prompt: "— ¿De dónde eres? — ___ de Italia.", options: ["Soy", "Estoy", "Tengo"], answer: 0 },
  { unitId: "a1-u1", prompt: "Mi hermana ___ veinticinco años.", options: ["es", "tiene", "está"], answer: 1 },
  { unitId: "a1-u2", prompt: "Las llaves ___ encima de la mesa.", options: ["son", "hay", "están"], answer: 2 },
  { unitId: "a1-u3", prompt: "Yo ___ a trabajar a las nueve.", options: ["empiezo", "empezo", "empiezas"], answer: 0 },
  { unitId: "a1-u4", prompt: "En mi calle ___ un supermercado.", options: ["está", "hay", "es"], answer: 1 },
  { unitId: "a1-u5", prompt: "A mis padres les ___ los gatos.", options: ["gusta", "gustan", "gustamos"], answer: 1 },
  { unitId: "a1-u6", prompt: "___ la ventana, por favor. Hace frío. (tú)", options: ["Cierras", "Cierra", "Cerra"], answer: 1 },
  { unitId: "a1-u7", prompt: "No puedo hablar ahora, estoy ___.", options: ["cocinando", "cocinar", "cocinado"], answer: 0 },
  { unitId: "a1-u8", prompt: "El verano pasado ___ a Grecia con mi familia.", options: ["voy", "fui", "iba a"], answer: 1 },
  { unitId: "a1-u9", prompt: "— ¿Te gusta esta camisa? — Sí, ___ compro.", options: ["la", "lo", "le"], answer: 0 },
  { unitId: "a1-u10", prompt: "De pequeño, ___ al fútbol todos los días.", options: ["jugué", "jugaba", "juego"], answer: 1 },
  { unitId: "a2-u1", prompt: "Ayer mi hermano ___ la cena para todos.", options: ["hizo", "hació", "hice"], answer: 0 },
  { unitId: "a2-u2", prompt: "¿___ es tu número de teléfono?", options: ["Qué", "Cuál", "Cómo"], answer: 1 },
  { unitId: "a2-u3", prompt: "Esta mañana ___ al médico.", options: ["he ido", "iba", "voy a ir ayer"], answer: 0 },
  { unitId: "a2-u4", prompt: "— ¿Le diste el libro a Ana? — Sí, ___ di ayer.", options: ["le lo", "se lo", "lo le"], answer: 1 },
  { unitId: "a2-u5", prompt: "Mi barrio no es ___ ruidoso como el tuyo.", options: ["tan", "tanto", "más"], answer: 0 },
  { unitId: "a2-u6", prompt: "— ¿Ha venido alguien? — No, no ha venido ___.", options: ["alguien", "nadie", "nada"], answer: 1 },
  { unitId: "a2-u7", prompt: "No ___ café antes de dormir. (tú)", options: ["bebes", "bebe", "bebas"], answer: 2 },
  { unitId: "a2-u8", prompt: "___ duchándome cuando sonó el teléfono.", options: ["Estuve", "Estaba", "Estoy"], answer: 1 },
  { unitId: "a2-u9", prompt: "Si mañana llueve, no ___ a la playa.", options: ["iremos", "iríamos", "vayamos"], answer: 0 },
  { unitId: "a2-u10", prompt: "Cuando ___ la carrera, voy a viajar por Asia.", options: ["termino", "terminaré", "termine"], answer: 2 },
];

/**
 * Start at the first unit where the learner misses twice within three questions.
 * A single isolated miss is treated as a slip. "I don't know" counts as a miss.
 */
export function recommendStart(correct: boolean[]): string | null {
  for (let i = 0; i < correct.length; i++) {
    if (correct[i]) continue;
    const window = correct.slice(i + 1, i + 4);
    if (window.some((c) => !c) || i + 1 >= correct.length) return PLACEMENT[i].unitId;
  }
  return null; // everything right: ready for DELE A2 practice
}
