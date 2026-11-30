import type { UnitContent } from "@/lib/types";

export const a2u10: UnitContent = {
  unitId: "a2-u10",
  intro: "Talk about holiday plans and intentions, situate actions in the future with cuando + subjunctive, and define objects and places with relative clauses. This completes the DELE A2 grammar scope.",
  grammar: [
    {
      id: "planes",
      title: "Plans and intentions: voy a, pienso, quiero",
      explanation:
        "Voy a + infinitive: a decided plan (voy a viajar a México en julio). Pienso + infinitive: an intention you are thinking about (pienso quedarme dos semanas). Quiero / me gustaría + infinitive: a wish.\n\nOther useful forms: tengo pensado + infinitive (I've planned to), estoy pensando en + infinitive (I'm thinking about).",
      exercises: [
        { kind: "fill", id: "p1", prompt: "Este verano ___ a hacer el Camino de Santiago. (yo)", answers: ["voy"] },
        { kind: "fill", id: "p2", prompt: "¿Qué ___ hacer en Semana Santa? (pensar, tú)", answers: ["piensas"] },
        { kind: "fill", id: "p3", prompt: "Estoy pensando ___ cambiar de trabajo.", answers: ["en"] },
        { kind: "choice", id: "p4", prompt: "Which expresses a firm plan?", options: ["Me gustaría ir a Cuba.", "Voy a ir a Cuba en agosto.", "Quizás voy a Cuba."], answer: 1 },
      ],
    },
    {
      id: "cuando",
      title: "Cuando + indicative or subjunctive",
      explanation:
        "Cuando + indicative for habits and the past: cuando tengo tiempo, leo. Cuando era niño, vivía en Quito.\n\nCuando + subjunctive for the future: cuando tenga tiempo, leeré ese libro. Cuando termine la carrera, voy a viajar. The main clause is future, ir a + infinitive, or a command.\n\nRemember the subjunctive: tener → tenga, terminar → termine, ser → sea, ir → vaya, poder → pueda, saber → sepa.",
      exercises: [
        { kind: "fill", id: "c1", prompt: "Cuando ___ vacaciones, iré a la playa. (tener, yo)", answers: ["tenga"] },
        { kind: "fill", id: "c2", prompt: "Cuando ___ mayor, quiero ser piloto. (ser, yo)", answers: ["sea"] },
        { kind: "fill", id: "c3", prompt: "Llámame cuando ___ a casa. (llegar, tú)", answers: ["llegues"] },
        { kind: "choice", id: "c4", prompt: "Cuando ___ tiempo, normalmente leo. (habit)", options: ["tengo", "tenga", "tendré"], answer: 0 },
        { kind: "choice", id: "c5", prompt: "Cuando ___ la carrera, voy a viajar por Asia.", options: ["termino", "termine", "terminaré"], answer: 1 },
        { kind: "choice", id: "c6", prompt: "Cuando ___ en Lima, comía ceviche todos los días.", options: ["vivía", "viva", "viviré"], answer: 0 },
      ],
    },
    {
      id: "relativos",
      title: "Relative clauses: que, donde",
      explanation:
        "Que (that, which, who) links a description to a noun: es una cosa que sirve para abrir latas; es la chica que trabaja conmigo.\n\nDonde (where) for places: es el pueblo donde nací. En el que / en la que also works: la casa en la que vivo.\n\nDefining objects: ¿para qué sirve esto? → sirve para + infinitive. Es un objeto que se usa para...",
      exercises: [
        { kind: "fill", id: "r1", prompt: "Es una máquina ___ sirve para lavar los platos.", answers: ["que"] },
        { kind: "fill", id: "r2", prompt: "Este es el restaurante ___ cenamos el sábado.", answers: ["donde", "en el que"] },
        { kind: "fill", id: "r3", prompt: "¿Conoces al chico ___ vive en el tercero?", answers: ["que"] },
        { kind: "fill", id: "r4", prompt: "Un abrelatas sirve ___ abrir latas.", answers: ["para"] },
        { kind: "choice", id: "r5", prompt: "Definition of \"biblioteca\":", options: ["Es un lugar donde se leen y se prestan libros.", "Es un lugar que se leen libros.", "Es una persona que lee."], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "transicion",
      title: "La Transición española en pocas palabras",
      text:
        "La Transición es el periodo en el que España pasó de una dictadura a una democracia. Empezó en 1975, cuando murió el dictador Francisco Franco, que gobernó el país durante casi cuarenta años.\n\nEl rey Juan Carlos I y el presidente Adolfo Suárez fueron dos figuras importantes de esa época. En 1977 se celebraron las primeras elecciones libres desde 1936, y en 1978 los españoles votaron la Constitución, que todavía hoy es la ley más importante del país.\n\nFue una época de muchos cambios: se legalizaron los partidos políticos, nació una cultura joven muy creativa, la «Movida», y las regiones consiguieron más autonomía. Muchos historiadores piensan que la Transición fue un ejemplo para otros países, aunque otros creen que dejó problemas sin resolver.",
      glossary: [
        { es: "la dictadura", en: "dictatorship" },
        { es: "gobernar", en: "to govern" },
        { es: "las elecciones", en: "elections" },
        { es: "votar", en: "to vote" },
        { es: "la ley", en: "law" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Cuándo empezó la Transición?", options: ["En 1936", "En 1975", "En 1978"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué pasó en 1977?", options: ["Murió Franco", "Las primeras elecciones libres desde 1936", "Se votó la Constitución"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué fue la «Movida»?", options: ["Un partido político", "Una cultura joven y creativa", "Una ley"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "Según el texto, los historiadores...", options: ["están todos de acuerdo", "tienen opiniones diferentes", "no hablan de la Transición"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "planes",
      title: "Your plans after the course",
      instructions: "Write an email to your Spanish teacher about your plans after finishing A2.",
      points: ["Your plans for the next holidays (voy a / pienso)", "What you will do when you finish your studies or this course (cuando + subjunctive)", "Describe a place you want to visit using donde / que", "Thank your teacher"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "vacaciones",
      title: "Holiday plans",
      goal: "Talk with a friend about your plans for next summer: where you're going, what you plan to do, and what you'll do when you get there.",
      tutorRole: "a friend planning their own summer trip who asks detailed questions about the learner's plans",
      opener: "¡Ya queda poco para el verano! ¿Qué piensas hacer en vacaciones?",
      targets: ["Voy a / pienso + infinitivo", "Cuando + subjuntivo"],
    },
    {
      id: "adivinanza",
      title: "Guess the word",
      goal: "Play a guessing game: describe objects and places without saying their name, using que, donde and sirve para, and guess the tutor's words.",
      tutorRole: "a playful game host who alternates: first guesses the learner's descriptions, then describes a word for the learner to guess",
      opener: "¡Vamos a jugar! Tú describes una cosa o un lugar y yo adivino. Usa «es una cosa que...» o «es un lugar donde...». ¡Empieza!",
      targets: ["Oraciones de relativo", "Sirve para + infinitivo"],
    },
  ],
  vocab: [
    { es: "tener pensado + inf.", en: "to have planned to" },
    { es: "pensar + inf.", en: "to intend to" },
    { es: "cuando termine...", en: "when I finish..." },
    { es: "sirve para...", en: "it's used for..." },
    { es: "el lugar donde...", en: "the place where..." },
    { es: "la persona que...", en: "the person who..." },
    { es: "la democracia", en: "democracy" },
    { es: "las elecciones", en: "elections" },
    { es: "la mochila", en: "backpack" },
    { es: "el alojamiento", en: "accommodation" },
    { es: "hacer el Camino", en: "to walk the Camino de Santiago" },
    { es: "algún día", en: "some day" },
  ],
};
