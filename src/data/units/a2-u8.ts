import type { UnitContent } from "@/lib/types";

export const a2u8: UnitContent = {
  unitId: "a2-u8",
  intro: "Read job ads and talk about working conditions, tell news stories with estaba + gerund, and report what other people said.",
  grammar: [
    {
      id: "estaba-gerundio",
      title: "Estaba + gerund: what was happening",
      explanation:
        "Estaba + gerund describes an action in progress in the past, often interrupted by another action in the indefinido: estaba duchándome cuando sonó el teléfono.\n\nCompare: estaba cocinando (background, in progress) vs. cociné (completed event).",
      exercises: [
        { kind: "fill", id: "e1", prompt: "___ durmiendo cuando oí el ruido. (estar, yo)", answers: ["estaba"] },
        { kind: "fill", id: "e2", prompt: "Los ladrones estaban ___ la puerta cuando llegó la policía. (abrir)", answers: ["abriendo"] },
        { kind: "fill", id: "e3", prompt: "¿Qué ___ haciendo tú a las diez? (estar)", answers: ["estabas"] },
        { kind: "choice", id: "e4", prompt: "Estaba cruzando la calle cuando ___ el accidente.", options: ["vi", "veía", "estaba viendo"], answer: 0 },
        { kind: "order", id: "e5", prompt: "Put the words in order.", words: ["Estábamos", "cenando", "cuando", "se", "fue", "la", "luz"], answer: "Estábamos cenando cuando se fue la luz" },
      ],
    },
    {
      id: "estilo-indirecto",
      title: "Reported speech",
      explanation:
        "To report what someone says now: dice que + same tense: «Estoy enfermo» → dice que está enfermo. Change pronouns and possessives: «mi coche» → su coche.\n\nTo report a question: pregunta si... (yes/no question) or pregunta + question word: «¿Vienes?» → pregunta si vas. «¿Dónde vives?» → pregunta dónde vives.\n\nTo report an order or request: dice que + subjunctive: «Llámame» → dice que lo / la llames.",
      exercises: [
        { kind: "fill", id: "r1", prompt: "«Tengo fiebre». → Dice que ___ fiebre.", answers: ["tiene"] },
        { kind: "fill", id: "r2", prompt: "«¿Vienes a la fiesta?» → Pregunta ___ vas a la fiesta.", answers: ["si"] },
        { kind: "fill", id: "r3", prompt: "«¿A qué hora empieza?» → Pregunta a qué hora ___.", answers: ["empieza"] },
        { kind: "fill", id: "r4", prompt: "«He perdido mi tren». → Dice que ha perdido ___ tren.", answers: ["su"] },
        { kind: "choice", id: "r5", prompt: "«Llámame mañana». → Dice que...", options: ["la llamas mañana", "la llames mañana", "llámala mañana"], answer: 1 },
      ],
    },
    {
      id: "trabajo",
      title: "Job ads and working conditions",
      explanation:
        "Job ads use se busca / se necesita + profile and se ofrece + conditions: se busca camarero con experiencia; se ofrece contrato indefinido, jornada completa, sueldo de 1.500 euros.\n\nKey words: el contrato temporal / indefinido, la jornada completa / media jornada, el sueldo, las vacaciones pagadas, enviar el currículum.",
      exercises: [
        { kind: "choice", id: "t1", prompt: "Part-time:", options: ["media jornada", "jornada completa", "jornada media"], answer: 0 },
        { kind: "choice", id: "t2", prompt: "A permanent contract:", options: ["contrato temporal", "contrato indefinido", "contrato fijo-temporal"], answer: 1 },
        { kind: "fill", id: "t3", prompt: "Se ___ profesora de inglés. (we're looking for)", answers: ["busca", "necesita"] },
        { kind: "fill", id: "t4", prompt: "Interesados, enviar el ___ a empleo@ejemplo.es.", answers: ["currículum", "cv"] },
      ],
    },
  ],
  reading: [
    {
      id: "noticia",
      title: "Noticia: un perro salva a su familia",
      text:
        "VALENCIA. Un perro salvó anoche a una familia de un incendio en su casa de Burjassot. Según la policía, la familia estaba durmiendo cuando empezó el fuego en la cocina, sobre las tres de la madrugada.\n\nEl perro, un labrador de siete años llamado Tobi, empezó a ladrar y despertó a todos. «Estábamos dormidos y no olimos nada. Tobi no paraba de ladrar», dijo el padre, Andrés Ferrer. Los cuatro miembros de la familia salieron a la calle sin problemas.\n\nLos bomberos explicaron que el fuego empezó por un problema eléctrico. La vecina de enfrente contó que vio humo cuando estaba paseando a su gato. Hoy, todos en el barrio dicen que Tobi es un héroe.",
      glossary: [
        { es: "el incendio", en: "fire (blaze)" },
        { es: "la madrugada", en: "early hours of the morning" },
        { es: "ladrar", en: "to bark" },
        { es: "los bomberos", en: "firefighters" },
        { es: "el humo", en: "smoke" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Qué estaba haciendo la familia cuando empezó el fuego?", options: ["Cenando", "Durmiendo", "Viendo la tele"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Dónde empezó el fuego?", options: ["En el salón", "En la cocina", "En el jardín"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué dijo el padre?", options: ["Que olieron el humo", "Que Tobi no paraba de ladrar", "Que llamó a los bomberos"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Por qué empezó el fuego?", options: ["Por un cigarrillo", "Por un problema eléctrico", "No se sabe"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "¿Qué estaba haciendo la vecina?", options: ["Paseando a su gato", "Durmiendo", "Trabajando"], answer: 0 },
      ],
    },
  ],
  writing: [
    {
      id: "excusa",
      title: "An excuse and a story",
      instructions: "You missed a friend's party. Write a message explaining what happened. DELE A2 often asks you to tell an incident.",
      points: ["Apologise", "Explain what you were doing when something happened (estaba + gerundio)", "Report what someone told you (dijo que...)", "Suggest meeting another day"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "entrevista-trabajo",
      title: "Job interview",
      goal: "You are applying for a summer job as a hotel receptionist in Mallorca. Answer the interviewer's questions about your experience and ask about conditions.",
      tutorRole: "a hotel HR manager in Mallorca interviewing for a summer receptionist job (temporary contract June to September, full time, 1,400 euros a month, accommodation included), using usted",
      opener: "Buenos días, siéntese, por favor. Hemos leído su currículum. ¿Por qué quiere trabajar con nosotros?",
      targets: ["Condiciones de trabajo", "Pretérito perfecto e indefinido"],
    },
    {
      id: "que-paso",
      title: "What happened?",
      goal: "Tell a friend about something strange you saw on the way home and report what people said.",
      tutorRole: "a curious friend who keeps asking what the learner was doing at each moment and what people said",
      opener: "¡Qué cara traes! ¿Qué ha pasado? Cuéntamelo todo.",
      targets: ["Estaba + gerundio", "Estilo indirecto"],
    },
  ],
  vocab: [
    { es: "la noticia", en: "news item" },
    { es: "el periódico", en: "newspaper" },
    { es: "el titular", en: "headline" },
    { es: "ocurrir / pasar", en: "to happen" },
    { es: "según", en: "according to" },
    { es: "el sueldo", en: "salary" },
    { es: "el contrato", en: "contract" },
    { es: "la jornada completa", en: "full time" },
    { es: "la entrevista de trabajo", en: "job interview" },
    { es: "el currículum", en: "CV" },
    { es: "la experiencia", en: "experience" },
    { es: "pedir perdón", en: "to apologise" },
    { es: "la excusa", en: "excuse" },
  ],
};
