import type { UnitContent } from "@/lib/types";

export const a2u4: UnitContent = {
  unitId: "a2-u4",
  intro: "Talk about your dream home and wishes, what you did at the weekend, and gifts, choosing between indefinido and perfecto and using object pronouns.",
  grammar: [
    {
      id: "gustaria",
      title: "Me gustaría + infinitive: wishes",
      explanation:
        "Me gustaría (I would like) is the polite, wishful form of gustar: me gustaría vivir en una casa con jardín. It takes the same pronouns: te gustaría, le gustaría, nos gustaría...\n\nSimilar: quiero + infinitive (more direct), me encantaría (I'd love to).",
      exercises: [
        { kind: "fill", id: "g1", prompt: "Me ___ vivir cerca del mar.", answers: ["gustaría"] },
        { kind: "fill", id: "g2", prompt: "¿Qué te gustaría ___ en el futuro? (hacer)", answers: ["hacer"] },
        { kind: "fill", id: "g3", prompt: "A mis padres ___ gustaría tener un perro.", answers: ["les"] },
        { kind: "choice", id: "g4", prompt: "\"We'd love to travel to Chile\":", options: ["Nos encantaría viajar a Chile.", "Nos encanta viajamos a Chile.", "Encantaríamos viajar a Chile."], answer: 0 },
      ],
    },
    {
      id: "indefinido-perfecto",
      title: "Indefinido or perfecto?",
      explanation:
        "In Spain, choose by the time marker. Finished time: ayer, el sábado, la semana pasada, en 2020, hace dos días → indefinido: el sábado fui al cine.\n\nUnfinished time or no specific time: hoy, esta mañana, este mes, últimamente, alguna vez, nunca → perfecto: esta semana he ido al cine dos veces.\n\nIn most of Latin America the indefinido is used for almost everything: hoy fui al cine.",
      exercises: [
        { kind: "choice", id: "p1", prompt: "El sábado pasado ___ una película buenísima.", options: ["vi", "he visto"], answer: 0 },
        { kind: "choice", id: "p2", prompt: "Este fin de semana no ___ nada especial. (still Sunday)", options: ["hice", "he hecho"], answer: 1 },
        { kind: "choice", id: "p3", prompt: "Hace dos años ___ a Cuba.", options: ["fuimos", "hemos ido"], answer: 0 },
        { kind: "choice", id: "p4", prompt: "¿Alguna vez ___ teatro en español?", options: ["viste", "has visto"], answer: 1 },
        { kind: "fill", id: "p5", prompt: "Ayer ___ a cenar con mis amigos. (salir, yo)", answers: ["salí"] },
        { kind: "fill", id: "p6", prompt: "Hoy ___ ido al gimnasio. (yo)", answers: ["he"] },
      ],
    },
    {
      id: "pronombres",
      title: "Direct and indirect object pronouns",
      explanation:
        "Indirect object (to whom): me, te, le, nos, os, les: le compré un libro a mi madre. Direct object (what): lo, la, los, las: lo compré ayer.\n\nTogether, indirect goes first: me lo regaló. Le / les + lo / la become se: ¿El libro? Se lo regalé a mi madre (not le lo).\n\nPosition: before a conjugated verb, or attached to an infinitive or gerund: te lo voy a dar = voy a dártelo.",
      exercises: [
        { kind: "fill", id: "o1", prompt: "— ¿Quién te ha regalado ese reloj? — ___ lo ha regalado mi novia.", answers: ["me"] },
        { kind: "fill", id: "o2", prompt: "— ¿Le diste el regalo a Juan? — Sí, ___ lo di ayer.", answers: ["se"] },
        { kind: "fill", id: "o3", prompt: "— ¿Me prestas tus apuntes? — Sí, ___ los presto.", answers: ["te"] },
        { kind: "choice", id: "o4", prompt: "— ¿Las flores son para tu madre? — Sí, voy a ___ mañana.", options: ["dárselas", "darles las", "dársela"], answer: 0 },
        { kind: "choice", id: "o5", prompt: "— ¿Quién te ha regalado la bici? —", options: ["Me la ha regalado mi padre.", "La me ha regalado mi padre.", "Me lo ha regalado mi padre."], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "fiestas",
      title: "Fiestas: el Día de Reyes",
      text:
        "En España, los niños no reciben solo regalos en Navidad. La noche del 5 de enero llegan los Reyes Magos: Melchor, Gaspar y Baltasar. Esa tarde hay cabalgatas en muchas ciudades: los Reyes pasan por las calles en carrozas y tiran caramelos a la gente.\n\nAntes de dormir, los niños dejan sus zapatos en el salón y un poco de agua para los camellos. Por la mañana, ¡sorpresa! Encuentran sus regalos. A los niños que se han portado mal, los Reyes les dejan carbón, que en realidad es un dulce negro.\n\nEl 6 de enero, las familias comen el roscón de Reyes, un pastel redondo con una figurita escondida dentro. Este año mi primo la ha encontrado y ha sido el rey de la fiesta.",
      glossary: [
        { es: "la cabalgata", en: "parade" },
        { es: "la carroza", en: "float" },
        { es: "portarse mal", en: "to behave badly" },
        { es: "el carbón", en: "coal" },
        { es: "escondido/a", en: "hidden" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Cuándo llegan los Reyes Magos?", options: ["El 24 de diciembre", "La noche del 5 de enero", "El 31 de diciembre"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué hacen los Reyes en la cabalgata?", options: ["Tiran caramelos", "Dan regalos", "Comen roscón"], answer: 0 },
        { kind: "choice", id: "q3", prompt: "¿Dónde dejan los niños sus zapatos?", options: ["En la cocina", "En el salón", "En la calle"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Qué reciben los niños que se han portado mal?", options: ["Nada", "Carbón dulce", "Un roscón"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "¿Qué hay dentro del roscón?", options: ["Una figurita", "Chocolate", "Un regalo"], answer: 0 },
      ],
    },
  ],
  writing: [
    {
      id: "fin-de-semana",
      title: "Your weekend and your dream",
      instructions: "Write a message to a friend about your weekend and a wish you have.",
      points: ["What you did last weekend (indefinido)", "What you have done this week (perfecto)", "A present you gave or received and who to", "Where you would like to live one day and why"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "casa-ideal",
      title: "Your dream home",
      goal: "Chat with an estate agent about your ideal home: where it would be, how big, what rooms and what it would have.",
      tutorRole: "an enthusiastic estate agent in Valencia asking about the learner's dream home with ¿te gustaría...? questions",
      opener: "¡Hola! Cuénteme, ¿cómo es la casa de sus sueños? ¿Dónde le gustaría vivir?",
      targets: ["Me gustaría + infinitivo", "Vivienda"],
    },
    {
      id: "regalos",
      title: "Gifts and weekends",
      goal: "Tell a friend what you did last weekend and this week, and talk about the best present you have received.",
      tutorRole: "a friend catching up over coffee who asks about the weekend and about presents, using object pronouns naturally",
      opener: "¡Por fin! ¿Qué tal? ¿Qué hiciste el fin de semana pasado?",
      targets: ["Indefinido / perfecto", "Pronombres de objeto directo e indirecto"],
    },
  ],
  vocab: [
    { es: "la casa de mis sueños", en: "my dream home" },
    { es: "el jardín", en: "garden" },
    { es: "la piscina", en: "swimming pool" },
    { es: "luminoso/a", en: "bright" },
    { es: "amplio/a", en: "spacious" },
    { es: "regalar", en: "to give (as a present)" },
    { es: "prestar", en: "to lend" },
    { es: "el regalo", en: "present" },
    { es: "la fiesta", en: "party, festival" },
    { es: "últimamente", en: "lately" },
    { es: "hace dos días", en: "two days ago" },
    { es: "ir de exposiciones", en: "to go to exhibitions" },
  ],
};
