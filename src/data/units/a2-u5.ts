import type { UnitContent } from "@/lib/types";

export const a2u5: UnitContent = {
  unitId: "a2-u5",
  intro: "Compare then and now: describe past habits with the imperfecto, compare with comparatives and superlatives, and find your way around a city.",
  grammar: [
    {
      id: "imperfecto",
      title: "Pretérito imperfecto: habits and descriptions",
      explanation:
        "Use the imperfecto to describe how things used to be and repeated actions in the past: antes no había tantos coches; cuando era niña, iba al colegio andando.\n\nMarkers: antes, de pequeño/a, cuando era joven, siempre, todos los días, a menudo. Endings: -aba (-ar), -ía (-er / -ir). Irregular: ser (era), ir (iba), ver (veía). Hay → había.\n\nContrast: indefinido = a completed event (un día fui a Roma); imperfecto = background or habit (iba a Roma todos los veranos).",
      exercises: [
        { kind: "fill", id: "i1", prompt: "Antes no ___ tantos coches en mi ciudad. (haber)", answers: ["había"] },
        { kind: "fill", id: "i2", prompt: "Cuando ___ niña, vivía en el campo. (ser, yo)", answers: ["era"] },
        { kind: "fill", id: "i3", prompt: "Mis abuelos ___ cartas, no correos electrónicos. (escribir)", answers: ["escribían"] },
        { kind: "fill", id: "i4", prompt: "Todos los domingos ___ a casa de mi tía. (ir, nosotros)", answers: ["íbamos"] },
        { kind: "choice", id: "i5", prompt: "De pequeño, ___ al fútbol todos los días.", options: ["jugué", "jugaba", "he jugado"], answer: 1 },
        { kind: "choice", id: "i6", prompt: "Un día ___ a un famoso en la calle.", options: ["vi", "veía"], answer: 0, explain: "A single completed event: indefinido." },
      ],
    },
    {
      id: "comparativos",
      title: "Comparatives and superlatives",
      explanation:
        "Comparatives: más / menos + adjective + que; tan + adjective + como; tanto/a/os/as + noun + como: no gano tanto dinero como tú. Verb + tanto como: no trabajo tanto como antes.\n\nSuperlative: el / la / los / las + más + adjective + de: es la ciudad más bonita de España. Absolute superlative with -ísimo: carísimo, buenísima.\n\nIrregular: mejor, peor, mayor, menor; el mejor restaurante de la ciudad.",
      exercises: [
        { kind: "fill", id: "c1", prompt: "Ahora la gente viaja ___ que antes. (more)", answers: ["más"] },
        { kind: "fill", id: "c2", prompt: "Yo no gano ___ dinero como mi hermano.", answers: ["tanto"] },
        { kind: "fill", id: "c3", prompt: "Es el edificio más alto ___ la ciudad.", answers: ["de"] },
        { kind: "fill", id: "c4", prompt: "Este pastel está ___. (very, very good: bueno)", answers: ["buenísimo"] },
        { kind: "choice", id: "c5", prompt: "Mi barrio es ___ tranquilo ___ el tuyo.", options: ["tan / como", "tan / que", "más / como"], answer: 0 },
        { kind: "choice", id: "c6", prompt: "Es ___ restaurante del barrio.", options: ["el mejor", "el más bueno que", "mejor"], answer: 0 },
      ],
    },
    {
      id: "orientarse",
      title: "Getting around: directions",
      explanation:
        "Ask: perdone, ¿para ir a...? ¿Sabe dónde está...? ¿Está lejos? Answer with tú or usted commands: siga todo recto, gire / tuerza a la derecha, coja la segunda calle a la izquierda, cruce la plaza.\n\nUseful: al final de la calle, en la esquina, enfrente de, a unos cinco minutos andando.",
      exercises: [
        { kind: "fill", id: "o1", prompt: "Perdone, ¿para ___ a la estación? (ir)", answers: ["ir"] },
        { kind: "choice", id: "o2", prompt: "\"Go straight on\" (usted):", options: ["Siga todo recto.", "Sigue todo derecha.", "Va recto."], answer: 0 },
        { kind: "fill", id: "o3", prompt: "El museo está ___ del ayuntamiento. (opposite)", answers: ["enfrente", "en frente"] },
        { kind: "choice", id: "o4", prompt: "\"It's about ten minutes on foot\":", options: ["Está a unos diez minutos andando.", "Es diez minutos a pie.", "Hay diez minutos andando."], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "buenos-aires",
      title: "Buenos Aires, antes y ahora",
      text:
        "Mi abuela Teresa llegó a Buenos Aires desde Galicia en 1955. Me cuenta que entonces la ciudad era muy diferente. No había tantos edificios altos y los tranvías recorrían la avenida de Mayo. La gente iba al cine todos los fines de semana y los cafés estaban siempre llenos.\n\nAhora Buenos Aires es una de las ciudades más grandes de América del Sur. Hay más tráfico que antes, pero también más bicicletas: la ciudad tiene muchísimos kilómetros de carril bici. Los cafés históricos, como el Tortoni, todavía existen, aunque ahora están llenos de turistas.\n\n«Antes era más tranquila, pero no era tan divertida como ahora», dice mi abuela. «Lo único que no ha cambiado es el tango».",
      glossary: [
        { es: "entonces", en: "back then" },
        { es: "el tranvía", en: "tram" },
        { es: "recorrer", en: "to run along / travel through" },
        { es: "el carril bici", en: "bike lane" },
        { es: "aunque", en: "although" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿De dónde era la abuela?", options: ["De Buenos Aires", "De Galicia", "De Madrid"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué hacía la gente los fines de semana en 1955?", options: ["Iba al cine", "Montaba en bici", "Iba a la playa"], answer: 0 },
        { kind: "choice", id: "q3", prompt: "¿Qué hay ahora que antes no había tanto?", options: ["Tranvías", "Bicicletas", "Cafés"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "Según la abuela, la ciudad ahora es...", options: ["más tranquila", "más divertida", "igual que antes"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "¿Qué no ha cambiado?", options: ["El tráfico", "El tango", "Los turistas"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "antes-ahora",
      title: "My town then and now",
      instructions: "Write a text for a magazine about how your town or your life has changed in the last 10 years.",
      points: ["How it was before (imperfecto)", "How it is now", "Two comparisons", "What is better and what is worse"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "abuela",
      title: "Talk to a grandmother",
      goal: "Talk with Teresa, who moved from Galicia to Buenos Aires in 1955, about how life was then and compare it with your childhood.",
      tutorRole: "Teresa, an 88-year-old Galician woman living in Buenos Aires, nostalgic and funny, who loves comparing old times with now",
      opener: "¡Ay, cuando yo era joven todo era tan diferente! ¿Y tú? ¿Cómo era tu vida cuando eras pequeño o pequeña?",
      targets: ["Pretérito imperfecto", "Comparativos"],
    },
    {
      id: "ciudad",
      title: "Lost in the city",
      goal: "You are in Buenos Aires and need to get to Café Tortoni from Plaza de Mayo. Ask for directions, check the distance, and confirm.",
      tutorRole: "a friendly porteño passer-by who gives directions using usted commands and landmarks",
      opener: "Sí, dígame. ¿Le puedo ayudar en algo?",
      targets: ["Orientarse en la ciudad", "Imperativo usted"],
    },
  ],
  vocab: [
    { es: "antes / ahora", en: "before / now" },
    { es: "entonces", en: "back then" },
    { es: "a menudo", en: "often" },
    { es: "el tráfico", en: "traffic" },
    { es: "el ayuntamiento", en: "town hall" },
    { es: "la esquina", en: "corner" },
    { es: "enfrente de", en: "opposite" },
    { es: "cruzar", en: "to cross" },
    { es: "girar / torcer", en: "to turn" },
    { es: "seguir recto", en: "to go straight on" },
    { es: "carísimo/a", en: "really expensive" },
    { es: "el / la mejor", en: "the best" },
  ],
};
