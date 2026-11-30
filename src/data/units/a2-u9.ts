import type { UnitContent } from "@/lib/types";

export const a2u9: UnitContent = {
  unitId: "a2-u9",
  intro: "Say how long you have been doing something, make predictions with the future tense and conditionals, and give your opinion.",
  grammar: [
    {
      id: "llevar",
      title: "Llevar + gerund and time expressions",
      explanation:
        "Llevar (present) + time + gerund = have been doing something for: llevo dos años estudiando español. Question: ¿cuánto tiempo llevas viviendo aquí?\n\nAlternatives: hace + time + que + present: hace dos años que estudio español. Desde + date: estudio español desde 2023.",
      exercises: [
        { kind: "fill", id: "l1", prompt: "___ tres años viviendo en Madrid. (llevar, yo)", answers: ["llevo"] },
        { kind: "fill", id: "l2", prompt: "¿Cuánto tiempo llevas ___ al tenis? (jugar)", answers: ["jugando"] },
        { kind: "fill", id: "l3", prompt: "Hace seis meses ___ trabajo aquí.", answers: ["que"] },
        { kind: "fill", id: "l4", prompt: "Estudio piano ___ 2020.", answers: ["desde"] },
        { kind: "choice", id: "l5", prompt: "\"We've been waiting for an hour\":", options: ["Llevamos una hora esperando.", "Llevamos esperando desde una hora.", "Hace una hora esperamos."], answer: 0 },
      ],
    },
    {
      id: "futuro",
      title: "Future tense and conditionals",
      explanation:
        "Future: infinitive + -é, -ás, -á, -emos, -éis, -án (same for all verbs): viajaré, comerás, vivirá. Irregular stems: tener → tendré, salir → saldré, poner → pondré, venir → vendré, poder → podré, saber → sabré, hacer → haré, decir → diré, querer → querré.\n\nUse it for predictions: en 2050 habrá coches voladores. Ir a + infinitive is for plans you have already decided.\n\nReal conditionals: si + present, future (or present / command): si llueve, nos quedaremos en casa. Si tienes tiempo, llámame.",
      table: {
        head: ["", "viajar", "tener", "hacer"],
        rows: [
          ["yo", "viajaré", "tendré", "haré"],
          ["tú", "viajarás", "tendrás", "harás"],
          ["él / ella / usted", "viajará", "tendrá", "hará"],
          ["nosotros/as", "viajaremos", "tendremos", "haremos"],
          ["vosotros/as", "viajaréis", "tendréis", "haréis"],
          ["ellos / ellas / ustedes", "viajarán", "tendrán", "harán"],
        ],
      },
      exercises: [
        { kind: "fill", id: "f1", prompt: "Mañana ___ sol en todo el país. (hacer)", answers: ["hará"] },
        { kind: "fill", id: "f2", prompt: "En el futuro las personas ___ en Marte. (vivir)", answers: ["vivirán"] },
        { kind: "fill", id: "f3", prompt: "Creo que no ___ tiempo para ir al gimnasio. (tener, yo)", answers: ["tendré"] },
        { kind: "fill", id: "f4", prompt: "Si ___ dinero, compraré una moto. (ahorrar, yo)", answers: ["ahorro"] },
        { kind: "fill", id: "f5", prompt: "Si llegas tarde, ___ el tren. (perder, tú)", answers: ["perderás"] },
        { kind: "choice", id: "f6", prompt: "Correct:", options: ["Si lloverá, no saldremos.", "Si llueve, no saldremos.", "Si llueva, no saldremos."], answer: 1 },
      ],
    },
    {
      id: "opinar",
      title: "Giving opinions, agreeing and disagreeing",
      explanation:
        "Give an opinion: creo que / pienso que / me parece que + indicative: creo que es buena idea. Ask: ¿qué te parece...? ¿Tú qué opinas?\n\nAgree: estoy de acuerdo; a mí también (positive); a mí tampoco (negative). Disagree: no estoy de acuerdo; pues a mí no / a mí sí.\n\nMe interesa(n) works like gustar: me interesa la política, no me interesan los deportes.",
      exercises: [
        { kind: "fill", id: "o1", prompt: "¿Qué te ___ esta película? (parecer)", answers: ["parece"] },
        { kind: "fill", id: "o2", prompt: "Yo ___ que el teletrabajo es muy positivo. (creer)", answers: ["creo"] },
        { kind: "choice", id: "o3", prompt: "— No me interesa la política. — A mí ___. (I agree)", options: ["tampoco", "también", "sí"], answer: 0 },
        { kind: "choice", id: "o4", prompt: "— Me encanta vivir en una ciudad grande. — Pues a mí ___. (I disagree)", options: ["no", "tampoco", "también"], answer: 0 },
        { kind: "fill", id: "o5", prompt: "No estoy de ___ contigo.", answers: ["acuerdo"] },
      ],
    },
  ],
  reading: [
    {
      id: "emigrar",
      title: "Emigrar: tres historias",
      text:
        "Carla, 29 años, enfermera: «Llevo cuatro años viviendo en Berlín. Al principio fue difícil por el idioma, pero ahora estoy muy contenta. Creo que volveré a España algún día, pero todavía no».\n\nMiguel, 35 años, programador: «Me fui a Canadá hace dos años. Aquí gano más que en Colombia, pero echo de menos a mi familia y la comida. Si encuentro un buen trabajo en Bogotá, volveré el año que viene».\n\nSamira, 24 años, estudiante: «Vine a Granada desde Marruecos para estudiar Medicina. Llevo un año aquí y me encanta. Me parece que la gente es muy abierta. Cuando termine la carrera, me gustaría trabajar en un hospital de Andalucía».",
      glossary: [
        { es: "emigrar", en: "to emigrate" },
        { es: "al principio", en: "at first" },
        { es: "echar de menos", en: "to miss (someone / something)" },
        { es: "abierto/a", en: "open, outgoing" },
        { es: "la carrera", en: "university degree" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Cuánto tiempo lleva Carla en Berlín?", options: ["Dos años", "Cuatro años", "Un año"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué echa de menos Miguel?", options: ["El trabajo", "Su familia y la comida", "El idioma"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Cuándo volverá Miguel a Colombia?", options: ["Seguro el año que viene", "Si encuentra un buen trabajo", "Nunca"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Qué opina Samira de la gente de Granada?", options: ["Que es muy abierta", "Que es seria", "No dice nada"], answer: 0 },
      ],
    },
  ],
  writing: [
    {
      id: "futuro",
      title: "Life in 2050",
      instructions: "Write a forum post giving your opinion about how life will be in 2050.",
      points: ["Three predictions (future tense)", "One condition: si..., ...", "Your opinion: creo que / me parece que", "Whether you would like to live abroad and why"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "debate",
      title: "Friendly debate",
      goal: "Discuss with Carla whether it is a good idea to live abroad. Give your opinion, agree or disagree, and make predictions.",
      tutorRole: "Carla, a 29-year-old Spanish nurse living in Berlin who has opinions and sometimes disagrees, asking ¿qué te parece? and ¿tú qué opinas?",
      opener: "Mucha gente joven se va de su país para trabajar. ¿Qué te parece a ti? ¿Es buena idea?",
      targets: ["Opinar", "Estar de acuerdo / no estar de acuerdo", "Futuro"],
    },
    {
      id: "adivina",
      title: "Fortune teller",
      goal: "Visit a fortune teller who predicts your future. Ask questions about your work, love and travels, and react.",
      tutorRole: "a theatrical, humorous fortune teller at a fair who predicts the future using the future tense and si... conditionals",
      opener: "Bienvenido, bienvenida... Veo muchas cosas en tu futuro. ¿Qué quieres saber primero: el amor, el trabajo o los viajes?",
      targets: ["Futuro imperfecto", "Oraciones condicionales", "Llevar + gerundio"],
    },
  ],
  vocab: [
    { es: "emigrar", en: "to emigrate" },
    { es: "echar de menos", en: "to miss" },
    { es: "adaptarse", en: "to adapt" },
    { es: "el futuro", en: "future" },
    { es: "probablemente", en: "probably" },
    { es: "seguramente", en: "most likely" },
    { es: "creo que...", en: "I think that..." },
    { es: "me parece que...", en: "it seems to me that..." },
    { es: "estar de acuerdo", en: "to agree" },
    { es: "en mi opinión", en: "in my opinion" },
    { es: "llevar + tiempo + gerundio", en: "to have been doing for" },
    { es: "ahorrar", en: "to save (money)" },
  ],
};
