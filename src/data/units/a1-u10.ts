import type { UnitContent } from "@/lib/types";

export const a1u10: UnitContent = {
  unitId: "a1-u10",
  intro: "Talk about health and the body, say how life used to be, and talk about your plans for the future.",
  grammar: [
    {
      id: "doler",
      title: "Doler and health advice",
      explanation:
        "Doler (o → ue) works like gustar: me duele la cabeza (one thing), me duelen los pies (several). With a part of the body use el / la, not mi: me duele la espalda.\n\nOther ways: tengo fiebre, tengo tos, estoy resfriado/a. Suggestions: ¿por qué no tomas un té? Tienes que descansar.",
      exercises: [
        { kind: "fill", id: "d1", prompt: "Me ___ la cabeza.", answers: ["duele"] },
        { kind: "fill", id: "d2", prompt: "A mi madre le ___ las piernas.", answers: ["duelen"] },
        { kind: "fill", id: "d3", prompt: "¿Te ___ algo? Tienes mala cara.", answers: ["duele"] },
        { kind: "choice", id: "d4", prompt: "\"My back hurts\":", options: ["Me duele mi espalda.", "Me duele la espalda.", "Yo duelo la espalda."], answer: 1 },
        { kind: "fill", id: "d5", prompt: "¿Por qué no ___ una aspirina? (tomar, tú)", answers: ["tomas"] },
      ],
    },
    {
      id: "imperfecto",
      title: "Pretérito imperfecto: how things used to be",
      explanation:
        "Use the imperfecto for past habits and descriptions: antes vivía en Lima; de pequeño jugaba al fútbol; la casa era grande.\n\nRegular: -ar → -aba, -abas, -aba, -ábamos, -abais, -aban. -er / -ir → -ía, -ías, -ía, -íamos, -íais, -ían. Only three irregulars: ser (era), ir (iba), ver (veía).",
      table: {
        head: ["", "jugar", "vivir", "ser", "ir"],
        rows: [
          ["yo", "jugaba", "vivía", "era", "iba"],
          ["tú", "jugabas", "vivías", "eras", "ibas"],
          ["él / ella / usted", "jugaba", "vivía", "era", "iba"],
          ["nosotros/as", "jugábamos", "vivíamos", "éramos", "íbamos"],
          ["vosotros/as", "jugabais", "vivíais", "erais", "ibais"],
          ["ellos / ellas / ustedes", "jugaban", "vivían", "eran", "iban"],
        ],
      },
      exercises: [
        { kind: "fill", id: "i1", prompt: "De pequeño, ___ en un pueblo. (vivir, yo)", answers: ["vivía"] },
        { kind: "fill", id: "i2", prompt: "Antes mi padre ___ mucho. (fumar)", answers: ["fumaba"] },
        { kind: "fill", id: "i3", prompt: "Mi abuela ___ muy alta. (ser)", answers: ["era"] },
        { kind: "fill", id: "i4", prompt: "Todos los veranos ___ a la playa. (ir, nosotros)", answers: ["íbamos"] },
        { kind: "fill", id: "i5", prompt: "Antes no ___ tanto la tele. (ver, yo)", answers: ["veía"] },
        { kind: "choice", id: "i6", prompt: "Best marker for the imperfecto:", options: ["ayer a las cinco", "antes / de niño", "el lunes pasado"], answer: 1 },
      ],
    },
    {
      id: "ir-a",
      title: "Ir a + infinitive: plans",
      explanation:
        "ir (present) + a + infinitive = going to: voy a estudiar medicina, vamos a viajar a Perú. Time markers: mañana, el próximo año, este verano, dentro de dos semanas.",
      exercises: [
        { kind: "fill", id: "f1", prompt: "Mañana ___ a visitar a mi abuela. (yo)", answers: ["voy"] },
        { kind: "fill", id: "f2", prompt: "¿Qué ___ a hacer este verano? (tú)", answers: ["vas"] },
        { kind: "fill", id: "f3", prompt: "Mis amigos van ___ trabajar en un hotel.", answers: ["a"] },
        { kind: "order", id: "f4", prompt: "Put the words in order.", words: ["El", "año", "que", "viene", "voy", "a", "aprender", "a", "nadar"], answer: "El año que viene voy a aprender a nadar" },
      ],
    },
  ],
  reading: [
    {
      id: "antes-ahora",
      title: "Mi abuelo y yo",
      text:
        "Mi abuelo Ernesto tiene ochenta años y vive en Cusco, en Perú. Cuando era joven, trabajaba en el campo con sus padres. Se levantaba a las cinco, no tenía coche e iba a pie al pueblo. No había hospital y, cuando le dolía algo, tomaba hierbas medicinales.\n\nAhora mi abuelo está bien, pero le duelen las rodillas y camina despacio. El médico dice que tiene que hacer un poco de ejercicio todos los días.\n\nYo vivo en Lima y trabajo en un hotel. El próximo mes voy a visitar a mi abuelo. Vamos a pasear juntos por el mercado y me va a contar historias de cuando era joven.",
      glossary: [
        { es: "el campo", en: "countryside, fields" },
        { es: "a pie", en: "on foot" },
        { es: "había", en: "there was / were (imperfecto of hay)" },
        { es: "las hierbas", en: "herbs" },
        { es: "las rodillas", en: "knees" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Dónde trabajaba el abuelo de joven?", options: ["En un hotel", "En el campo", "En un hospital"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Cómo iba al pueblo?", options: ["En coche", "En autobús", "A pie"], answer: 2 },
        { kind: "choice", id: "q3", prompt: "¿Qué le duele ahora?", options: ["La cabeza", "Las rodillas", "La espalda"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Qué va a hacer el nieto el próximo mes?", options: ["Visitar a su abuelo", "Trabajar en Cusco", "Ir al médico"], answer: 0 },
      ],
    },
  ],
  writing: [
    {
      id: "antes-ahora",
      title: "Then, now and next",
      instructions: "Write a short blog post about how your life has changed and what you plan to do.",
      points: ["How your life was when you were a child (where you lived, what you did)", "How it is now", "Two plans for next year"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "medico",
      title: "At the doctor's",
      goal: "You feel ill. Explain your symptoms to the doctor, answer questions and understand the advice.",
      tutorRole: "a calm family doctor in Spain who uses usted, asks about symptoms and gives simple advice (rest, drink water, take paracetamol)",
      opener: "Buenos días. Siéntese, por favor. ¿Qué le pasa?",
      targets: ["Doler", "Tener fiebre / tos", "Tener que + infinitivo"],
    },
    {
      id: "infancia",
      title: "When you were a child",
      goal: "Chat with Ernesto, an 80-year-old from Cusco, about your childhood and his, then tell him your plans.",
      tutorRole: "Ernesto, a warm 80-year-old Peruvian grandfather who loves comparing life then and now",
      opener: "¡Hola! Cuéntame, ¿dónde vivías cuando eras niño o niña?",
      targets: ["Pretérito imperfecto", "Ir a + infinitivo"],
    },
  ],
  vocab: [
    { es: "la cabeza", en: "head" },
    { es: "la espalda", en: "back" },
    { es: "el estómago", en: "stomach" },
    { es: "la garganta", en: "throat" },
    { es: "la pierna", en: "leg" },
    { es: "el brazo", en: "arm" },
    { es: "tener fiebre", en: "to have a temperature" },
    { es: "tener tos", en: "to have a cough" },
    { es: "estar resfriado/a", en: "to have a cold" },
    { es: "la receta", en: "prescription" },
    { es: "descansar", en: "to rest" },
    { es: "de pequeño/a", en: "as a child" },
    { es: "el año que viene", en: "next year" },
  ],
};
