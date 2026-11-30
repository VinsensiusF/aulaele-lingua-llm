import type { UnitContent } from "@/lib/types";

// Original content written for this app. Theme and grammar scope follow A2 unit 1 of the syllabus.
export const a2u1: UnitContent = {
  unitId: "a2-u1",
  intro:
    "Review the A1 basics you need every day: saying what you like with gustar, describing your routine with reflexive verbs, and telling what you did on holiday with the pretérito indefinido.",
  grammar: [
    {
      id: "gustar",
      title: "Gustar: saying what you like",
      explanation:
        "Gustar works backwards compared with English. The thing you like is the subject, so the verb agrees with it: me gusta el café (one thing), me gustan los perros (several things), me gusta bailar (an activity, always singular).\n\nThe pronoun says who likes it: me, te, le, nos, os, les. Add a mí, a ti, a él... for emphasis or contrast.\n\nTo agree with someone: a mí también (after a positive) or a mí tampoco (after a negative). To disagree: a mí no (after a positive) or a mí sí (after a negative).",
      table: {
        head: ["Who", "Pronoun", "One thing / activity", "Several things"],
        rows: [
          ["(a mí)", "me", "me gusta", "me gustan"],
          ["(a ti)", "te", "te gusta", "te gustan"],
          ["(a él / ella / usted)", "le", "le gusta", "le gustan"],
          ["(a nosotros/as)", "nos", "nos gusta", "nos gustan"],
          ["(a vosotros/as)", "os", "os gusta", "os gustan"],
          ["(a ellos / ellas / ustedes)", "les", "les gusta", "les gustan"],
        ],
      },
      exercises: [
        { kind: "fill", id: "g1", prompt: "Me ___ mucho las películas de terror.", answers: ["gustan"], explain: "Películas is plural, so gustan." },
        { kind: "fill", id: "g2", prompt: "¿Te ___ cocinar los fines de semana?", answers: ["gusta"], explain: "An infinitive (cocinar) always takes gusta." },
        { kind: "fill", id: "g3", prompt: "A mis padres ___ gusta viajar en tren.", answers: ["les"], explain: "A mis padres = a ellos, so les." },
        { kind: "fill", id: "g4", prompt: "A nosotros no ___ gusta madrugar.", answers: ["nos"] },
        { kind: "choice", id: "g5", prompt: "— Me encanta el chocolate. — ¡A mí ___!", options: ["también", "tampoco", "sí"], answer: 0, explain: "Agreeing with a positive sentence: también." },
        { kind: "choice", id: "g6", prompt: "— No me gusta el fútbol. — A mí ___. Lo veo todos los domingos.", options: ["tampoco", "sí", "también"], answer: 1, explain: "Disagreeing with a negative sentence: a mí sí." },
        { kind: "choice", id: "g7", prompt: "A Laura le ___ los gatos.", options: ["gusta", "gustan", "gusto"], answer: 1 },
        { kind: "order", id: "g8", prompt: "Put the words in order.", words: ["A", "mi", "hermana", "le", "gusta", "leer"], answer: "A mi hermana le gusta leer" },
      ],
    },
    {
      id: "reflexivos",
      title: "Reflexive verbs: your daily routine",
      explanation:
        "Many routine verbs are reflexive: you do the action to yourself. The infinitive ends in -se (levantarse, ducharse, acostarse) and each form takes a pronoun before the verb: me levanto, te duchas, se acuesta.\n\nSome are also stem-changing: acostarse (o → ue: me acuesto), despertarse (e → ie: me despierto), vestirse (e → i: me visto). Nosotros and vosotros keep the original stem: nos acostamos.\n\nWith an infinitive, the pronoun can go at the end: voy a ducharme = me voy a duchar.",
      table: {
        head: ["", "levantarse", "acostarse (o→ue)", "vestirse (e→i)"],
        rows: [
          ["yo", "me levanto", "me acuesto", "me visto"],
          ["tú", "te levantas", "te acuestas", "te vistes"],
          ["él / ella / usted", "se levanta", "se acuesta", "se viste"],
          ["nosotros/as", "nos levantamos", "nos acostamos", "nos vestimos"],
          ["vosotros/as", "os levantáis", "os acostáis", "os vestís"],
          ["ellos / ellas / ustedes", "se levantan", "se acuestan", "se visten"],
        ],
      },
      exercises: [
        { kind: "fill", id: "r1", prompt: "Yo ___ a las siete. (levantarse)", answers: ["me levanto"] },
        { kind: "fill", id: "r2", prompt: "Mi compañera de piso ___ muy tarde. (acostarse)", answers: ["se acuesta"] },
        { kind: "fill", id: "r3", prompt: "¿A qué hora ___ tú? (despertarse)", answers: ["te despiertas"] },
        { kind: "fill", id: "r4", prompt: "Nosotros ___ después de desayunar. (ducharse)", answers: ["nos duchamos"] },
        { kind: "fill", id: "r5", prompt: "Los niños ___ solos. (vestirse)", answers: ["se visten"] },
        { kind: "choice", id: "r6", prompt: "Vosotros ___ a las once, ¿no?", options: ["os acostáis", "os acuestáis", "se acuestan"], answer: 0, explain: "Vosotros keeps the original stem: acostáis." },
        { kind: "choice", id: "r7", prompt: "Mañana voy a ___ temprano.", options: ["levantarme", "levantarse", "me levanto"], answer: 0 },
        { kind: "order", id: "r8", prompt: "Put the words in order.", words: ["Me", "ducho", "y", "después", "desayuno"], answer: "Me ducho y después desayuno" },
      ],
    },
    {
      id: "indefinido",
      title: "Pretérito indefinido: what you did",
      explanation:
        "Use the pretérito indefinido for finished actions at a specific past time: ayer, el verano pasado, en 2023, la semana pasada.\n\nRegular endings: -ar verbs → -é, -aste, -ó, -amos, -asteis, -aron (viajé, viajó). -er and -ir verbs share one set → -í, -iste, -ió, -imos, -isteis, -ieron (comí, viví, salió).\n\nKey irregulars: ir and ser are identical (fui, fuiste, fue, fuimos, fuisteis, fueron), estar → estuve, hacer → hice (hizo), tener → tuve. Irregular forms have no written accent.",
      table: {
        head: ["", "viajar", "comer / salir", "ir / ser", "hacer", "estar"],
        rows: [
          ["yo", "viajé", "comí / salí", "fui", "hice", "estuve"],
          ["tú", "viajaste", "comiste / saliste", "fuiste", "hiciste", "estuviste"],
          ["él / ella / usted", "viajó", "comió / salió", "fue", "hizo", "estuvo"],
          ["nosotros/as", "viajamos", "comimos / salimos", "fuimos", "hicimos", "estuvimos"],
          ["vosotros/as", "viajasteis", "comisteis / salisteis", "fuisteis", "hicisteis", "estuvisteis"],
          ["ellos / ellas / ustedes", "viajaron", "comieron / salieron", "fueron", "hicieron", "estuvieron"],
        ],
      },
      exercises: [
        { kind: "fill", id: "i1", prompt: "El verano pasado ___ a Portugal con mis amigos. (ir, yo)", answers: ["fui"] },
        { kind: "fill", id: "i2", prompt: "Ayer mi hermano ___ paella para toda la familia. (hacer)", answers: ["hizo"] },
        { kind: "fill", id: "i3", prompt: "¿Dónde ___ tus últimas vacaciones? (pasar, tú)", answers: ["pasaste"] },
        { kind: "fill", id: "i4", prompt: "Nosotros ___ en un hotel cerca de la playa. (estar)", answers: ["estuvimos"] },
        { kind: "fill", id: "i5", prompt: "Mis primos ___ de casa muy temprano. (salir)", answers: ["salieron"] },
        { kind: "fill", id: "i6", prompt: "La semana pasada ___ un libro muy interesante. (leer, yo)", answers: ["leí"], hint: "Watch the accent." },
        { kind: "choice", id: "i7", prompt: "El viaje ___ fantástico.", options: ["fue", "fui", "fueron"], answer: 0, explain: "Ser, third person singular: fue." },
        { kind: "choice", id: "i8", prompt: "Which time marker goes with the indefinido?", options: ["normalmente", "el año pasado", "todos los días"], answer: 1 },
        { kind: "choice", id: "i9", prompt: "¿Qué ___ (vosotros) el sábado?", options: ["hicisteis", "hacisteis", "hicieron"], answer: 0 },
        { kind: "order", id: "i10", prompt: "Put the words in order.", words: ["En", "agosto", "visitamos", "a", "mis", "abuelos"], answer: "En agosto visitamos a mis abuelos" },
      ],
    },
  ],
  reading: [
    {
      id: "email-lucia",
      title: "Un correo de Lucía",
      text:
        "¡Hola, Marco!\n\nMe llamo Lucía y soy tu nueva compañera del intercambio de idiomas. Tengo veintiséis años, soy de Valencia y trabajo como enfermera en un hospital del centro.\n\nMi rutina es un poco rara porque tengo turnos de noche dos veces por semana. Esos días me acuesto a las nueve de la mañana y me levanto a las cuatro de la tarde. Los otros días me despierto pronto, voy al gimnasio y por la tarde estudio italiano.\n\nMe gusta mucho cocinar, sobre todo platos de otros países, y me encantan los gatos: tengo dos, Pimienta y Canela. No me gusta nada el ruido, por eso no salgo mucho por la noche.\n\nEl verano pasado fui a Sicilia con mi hermana. Estuvimos diez días allí, comimos muchísimo y practiqué mi italiano con todo el mundo. ¡Fue un viaje increíble!\n\n¿Y tú? ¿Qué te gusta hacer? ¿Dónde pasaste las últimas vacaciones?\n\nUn abrazo,\nLucía",
      glossary: [
        { es: "intercambio de idiomas", en: "language exchange" },
        { es: "enfermera", en: "nurse" },
        { es: "turnos de noche", en: "night shifts" },
        { es: "pronto", en: "early" },
        { es: "el ruido", en: "noise" },
        { es: "muchísimo", en: "a huge amount" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Por qué escribe Lucía a Marco?", options: ["Porque es su nueva compañera de intercambio", "Porque trabajan en el mismo hospital", "Porque es su hermana"], answer: 0 },
        { kind: "choice", id: "q2", prompt: "Los días que trabaja de noche, Lucía...", options: ["se levanta a las nueve de la mañana", "se acuesta por la mañana", "va al gimnasio por la tarde"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué hace Lucía los otros días por la tarde?", options: ["Trabaja en el hospital", "Cocina para su hermana", "Estudia italiano"], answer: 2 },
        { kind: "choice", id: "q4", prompt: "¿Por qué no sale mucho por la noche?", options: ["Porque tiene dos gatos", "Porque no le gusta el ruido", "Porque estudia italiano"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "¿Con quién fue a Sicilia?", options: ["Con Marco", "Sola", "Con su hermana"], answer: 2 },
        { kind: "choice", id: "q6", prompt: "Verdadero o falso: Lucía estuvo dos semanas en Sicilia.", options: ["Verdadero", "Falso"], answer: 1, explain: "Estuvieron diez días." },
      ],
    },
  ],
  writing: [
    {
      id: "reply-lucia",
      title: "Reply to Lucía",
      instructions:
        "Write an email to Lucía, your new language-exchange partner. This matches DELE A2 writing task 1 (an informal email).",
      points: [
        "Introduce yourself (name, age, where you are from, what you do)",
        "Describe your daily routine",
        "Say what you like and don't like doing",
        "Tell her where you went on your last holiday and what you did",
      ],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "intercambio",
      title: "First language exchange",
      goal: "Meet Lucía at a language-exchange café. Introduce yourself, talk about your routine and what you like.",
      tutorRole:
        "Lucía, a friendly 26-year-old nurse from Valencia meeting the learner for the first time at a language-exchange café",
      opener: "¡Hola! Soy Lucía, encantada. ¿Y tú? ¿Cómo te llamas?",
      targets: ["Presentarse", "Gustar", "Verbos reflexivos (rutina)"],
    },
    {
      id: "vacaciones",
      title: "Your last holiday",
      goal: "Tell Lucía about your last holiday: where you went, who with, what you did and how it was.",
      tutorRole: "Lucía, a curious friend who loves travelling and asks follow-up questions about the learner's last holiday",
      opener: "¡Hola! ¡Cuánto tiempo! ¿Dónde pasaste las vacaciones?",
      targets: ["Pretérito indefinido", "Ir / ser / estar / hacer en indefinido"],
    },
  ],
  vocab: [
    { es: "levantarse", en: "to get up", example: "Me levanto a las siete." },
    { es: "despertarse", en: "to wake up", example: "Me despierto sin despertador." },
    { es: "ducharse", en: "to shower", example: "Se ducha por la noche." },
    { es: "vestirse", en: "to get dressed", example: "Me visto rápido." },
    { es: "acostarse", en: "to go to bed", example: "Nos acostamos tarde." },
    { es: "madrugar", en: "to get up early", example: "No me gusta madrugar." },
    { es: "encantar", en: "to love (something)", example: "Me encanta el mar." },
    { es: "odiar", en: "to hate", example: "Odio el ruido." },
    { es: "el fin de semana", en: "the weekend" },
    { es: "pronto / temprano", en: "early" },
    { es: "tarde", en: "late" },
    { es: "las vacaciones", en: "holidays" },
    { es: "el verano pasado", en: "last summer" },
    { es: "pasarlo bien", en: "to have a good time", example: "Lo pasamos muy bien." },
    { es: "el viaje", en: "the trip" },
    { es: "alojarse", en: "to stay (at a hotel)", example: "Nos alojamos en un hostal." },
    { es: "el compañero / la compañera", en: "colleague, classmate, flatmate" },
    { es: "encantado / encantada", en: "pleased to meet you" },
    { es: "¿A qué te dedicas?", en: "What do you do (for work)?" },
    { es: "¡Qué bien!", en: "How nice!" },
  ],
};
