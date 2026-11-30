import type { UnitContent } from "@/lib/types";

export const a2u2: UnitContent = {
  unitId: "a2-u2",
  intro: "Ask good questions and tell life stories: biographies of famous people, key dates, and the pretérito indefinido with irregular verbs.",
  grammar: [
    {
      id: "interrogativos",
      title: "Question words",
      explanation:
        "Question words always carry an accent: qué, quién(es), cuál(es), dónde, adónde, cuándo, cómo, cuánto/a/os/as, por qué.\n\nQué + noun or to ask for a definition: ¿qué libro lees? ¿qué es esto? Cuál to choose among options or with ser: ¿cuál es tu número? Prepositions go first: ¿de dónde eres? ¿con quién vives? ¿a qué hora sales?\n\nPor qué (why, two words) vs. porque (because, one word).",
      exercises: [
        { kind: "fill", id: "q1", prompt: "¿___ años tiene tu abuela?", answers: ["cuántos"] },
        { kind: "fill", id: "q2", prompt: "¿___ es tu dirección de correo?", answers: ["cuál"] },
        { kind: "fill", id: "q3", prompt: "¿Con ___ fuiste al concierto?", answers: ["quién"] },
        { kind: "fill", id: "q4", prompt: "¿___ naciste? — En 1998.", answers: ["cuándo"] },
        { kind: "choice", id: "q5", prompt: "— ¿___ estudias español? — ___ quiero vivir en Madrid.", options: ["Por qué / Porque", "Porque / Por qué", "Qué / Por"], answer: 0 },
        { kind: "choice", id: "q6", prompt: "¿___ es la capital de Colombia?", options: ["Qué", "Cuál", "Dónde"], answer: 1 },
      ],
    },
    {
      id: "indefinido-irregular",
      title: "Indefinido: irregular stems",
      explanation:
        "Many common verbs have an irregular stem plus special endings -e, -iste, -o, -imos, -isteis, -ieron (no accents): tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe, hacer → hice (hizo), querer → quise, venir → vine.\n\nJ-stems drop the i in ellos: decir → dije... dijeron; traer → traje... trajeron. Stem-changing -ir verbs change only in él and ellos: dormir → durmió, durmieron; pedir → pidió; morir → murió.",
      table: {
        head: ["Infinitive", "yo", "él / ella", "ellos"],
        rows: [
          ["tener", "tuve", "tuvo", "tuvieron"],
          ["hacer", "hice", "hizo", "hicieron"],
          ["venir", "vine", "vino", "vinieron"],
          ["decir", "dije", "dijo", "dijeron"],
          ["nacer", "nací", "nació", "nacieron"],
          ["morir", "morí", "murió", "murieron"],
        ],
      },
      exercises: [
        { kind: "fill", id: "i1", prompt: "Frida Kahlo ___ en 1907. (nacer)", answers: ["nació"] },
        { kind: "fill", id: "i2", prompt: "Cervantes ___ en Madrid en 1616. (morir)", answers: ["murió"] },
        { kind: "fill", id: "i3", prompt: "Ayer ___ que trabajar hasta las diez. (tener, yo)", answers: ["tuve"] },
        { kind: "fill", id: "i4", prompt: "¿Qué te ___ tu jefe? (decir)", answers: ["dijo"] },
        { kind: "fill", id: "i5", prompt: "Mis amigos ___ a mi fiesta. (venir)", answers: ["vinieron"] },
        { kind: "fill", id: "i6", prompt: "No ___ dormir nada anoche. (poder, yo)", answers: ["pude"] },
        { kind: "choice", id: "i7", prompt: "Gabriel García Márquez ___ el Premio Nobel en 1982.", options: ["ganó", "ganaba", "gana"], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "biografia",
      title: "Biografía: Rosalía de Castro",
      text:
        "Rosalía de Castro nació en Santiago de Compostela, en Galicia, en 1837. Pasó su infancia en un pueblo con su tía, porque su madre no pudo cuidarla.\n\nEn 1856 se fue a vivir a Madrid. Allí conoció al escritor Manuel Murguía y se casaron dos años después. Tuvieron siete hijos.\n\nEn 1863 publicó «Cantares gallegos», su libro más famoso, escrito en gallego. Fue un libro muy importante, porque en esa época casi nadie escribía literatura en esa lengua. Hoy, el 17 de mayo, el día de la publicación, se celebra el Día de las Letras Gallegas.\n\nRosalía murió en 1885 en Padrón, cerca del mar que tanto amaba.",
      glossary: [
        { es: "la infancia", en: "childhood" },
        { es: "cuidar", en: "to look after" },
        { es: "casarse", en: "to get married" },
        { es: "publicar", en: "to publish" },
        { es: "la lengua", en: "language" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Con quién pasó su infancia?", options: ["Con su madre", "Con su tía", "Con su marido"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Dónde conoció a Manuel Murguía?", options: ["En Santiago", "En Madrid", "En Padrón"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Cuándo se casaron?", options: ["En 1856", "En 1858", "En 1863"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Por qué fue importante «Cantares gallegos»?", options: ["Porque fue su primer libro", "Porque estaba escrito en gallego", "Porque ganó un premio"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "¿Qué se celebra el 17 de mayo?", options: ["Su cumpleaños", "El Día de las Letras Gallegas", "Su boda"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "biografia",
      title: "A short biography",
      instructions: "Write a short biography of a person you admire (famous or from your family). DELE A2 often asks you to tell a past story.",
      points: ["Where and when they were born", "Two or three key events with dates", "Why they are important to you"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "entrevista",
      title: "Interview a famous person",
      goal: "You are a journalist interviewing a retired Spanish footballer about his life. Ask good questions and react to his answers.",
      tutorRole: "a retired Spanish footballer born in 1975 in Cádiz who played in Madrid and Mexico, answering interview questions about his life in the past tense",
      opener: "Buenas tardes. Estoy listo para la entrevista. ¿Qué quiere saber?",
      targets: ["Pronombres interrogativos", "Indefinido irregular"],
    },
    {
      id: "mi-vida",
      title: "Your life story",
      goal: "Tell a new friend about key moments of your life: where you were born, where you studied, when you moved, important trips.",
      tutorRole: "a curious new friend at a dinner party asking about the learner's life story",
      opener: "Oye, ¿y tú dónde naciste? ¿Siempre viviste allí?",
      targets: ["Indefinido", "Fechas", "Números"],
    },
  ],
  vocab: [
    { es: "nacer", en: "to be born" },
    { es: "morir", en: "to die" },
    { es: "casarse con", en: "to marry" },
    { es: "mudarse", en: "to move house" },
    { es: "terminar la carrera", en: "to finish your degree" },
    { es: "conseguir un trabajo", en: "to get a job" },
    { es: "ganar un premio", en: "to win a prize" },
    { es: "la infancia", en: "childhood" },
    { es: "el siglo", en: "century" },
    { es: "en 1990 (mil novecientos noventa)", en: "in 1990" },
    { es: "dos años después", en: "two years later" },
    { es: "al año siguiente", en: "the following year" },
  ],
};
