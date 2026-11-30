import type { UnitContent } from "@/lib/types";

export const a1u3: UnitContent = {
  unitId: "a1-u3",
  intro: "Describe your daily routine and your job: what time you get up, start work and have breakfast.",
  grammar: [
    {
      id: "reflexivos",
      title: "Reflexive verbs",
      explanation:
        "Routine verbs like levantarse (to get up), ducharse (to shower) and acostarse (to go to bed) take a pronoun that matches the person: me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan.\n\nThe pronoun goes before the conjugated verb: me ducho a las ocho.",
      table: {
        head: ["", "levantarse"],
        rows: [["yo", "me levanto"], ["tú", "te levantas"], ["él / ella / usted", "se levanta"], ["nosotros/as", "nos levantamos"], ["vosotros/as", "os levantáis"], ["ellos / ellas / ustedes", "se levantan"]],
      },
      exercises: [
        { kind: "fill", id: "r1", prompt: "Yo ___ a las siete. (levantarse)", answers: ["me levanto"] },
        { kind: "fill", id: "r2", prompt: "¿Tú ___ por la mañana o por la noche? (ducharse)", answers: ["te duchas"] },
        { kind: "fill", id: "r3", prompt: "Mi padre ___ antes del desayuno. (afeitarse)", answers: ["se afeita"] },
        { kind: "fill", id: "r4", prompt: "Nosotros ___ a las ocho. (levantarse)", answers: ["nos levantamos"] },
        { kind: "choice", id: "r5", prompt: "Ellos ___ muy temprano.", options: ["se levantan", "nos levantan", "levantan se"], answer: 0 },
      ],
    },
    {
      id: "irregulares",
      title: "Irregular present: empezar, volver, ir, salir",
      explanation:
        "Some verbs change their stem in every form except nosotros and vosotros. Empezar (e → ie): empiezo, empiezas, empieza, empezamos, empezáis, empiezan. Volver (o → ue): vuelvo, vuelves, vuelve, volvemos, volvéis, vuelven. Acostarse (o → ue): me acuesto.\n\nOther irregulars: ir → voy, vas, va, vamos, vais, van. Salir → salgo (only yo is irregular), sales, sale...",
      exercises: [
        { kind: "fill", id: "i1", prompt: "La clase ___ a las nueve. (empezar)", answers: ["empieza"] },
        { kind: "fill", id: "i2", prompt: "Yo ___ a casa a las seis. (volver)", answers: ["vuelvo"] },
        { kind: "fill", id: "i3", prompt: "Nosotros ___ a trabajar a las ocho. (empezar)", answers: ["empezamos"] },
        { kind: "fill", id: "i4", prompt: "Yo ___ de casa a las ocho y media. (salir)", answers: ["salgo"] },
        { kind: "fill", id: "i5", prompt: "¿Cómo ___ (tú) al trabajo? ¿En metro? (ir)", answers: ["vas"] },
        { kind: "fill", id: "i6", prompt: "Mis hijos ___ a las diez. (acostarse)", answers: ["se acuestan"] },
      ],
    },
    {
      id: "preposiciones",
      title: "Time prepositions: a, de, por, desde, hasta",
      explanation:
        "a las + time: a las ocho (at eight). de... a...: trabajo de nueve a cinco (from nine to five). desde... hasta...: desde las nueve hasta las cinco (same meaning, a bit more emphatic).\n\nParts of the day: por la mañana, por la tarde, por la noche (in the morning...). With a clock time use de: a las diez de la noche.",
      exercises: [
        { kind: "fill", id: "t1", prompt: "Como ___ las dos.", answers: ["a"] },
        { kind: "fill", id: "t2", prompt: "Trabajo de lunes ___ viernes.", answers: ["a"] },
        { kind: "fill", id: "t3", prompt: "Estudio ___ la tarde.", answers: ["por"] },
        { kind: "fill", id: "t4", prompt: "La tienda está abierta desde las diez ___ las ocho.", answers: ["hasta"] },
        { kind: "choice", id: "t5", prompt: "At 11 pm:", options: ["a las once de la noche", "a las once por la noche", "en las once de noche"], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "rutina",
      title: "Un día en la vida de Marcos, panadero",
      text:
        "Marcos es panadero en un pueblo cerca de Toledo. Su día es muy diferente al de sus amigos.\n\nSe levanta a las tres de la mañana, se ducha y sale de casa a las tres y media. Empieza a trabajar a las cuatro. Hace pan, croissants y magdalenas. A las ocho desayuna un café con leche y una tostada con tomate.\n\nTermina de trabajar a las doce. Vuelve a casa, come con su mujer y después duerme la siesta. Por la tarde va al gimnasio o pasea con su perro. Se acuesta muy pronto, a las nueve de la noche. «Me gusta mi trabajo, pero nunca salgo con mis amigos por la noche», dice Marcos.",
      glossary: [
        { es: "el panadero", en: "baker" },
        { es: "el pueblo", en: "village, small town" },
        { es: "el pan", en: "bread" },
        { es: "la siesta", en: "afternoon nap" },
        { es: "nunca", en: "never" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿A qué hora se levanta Marcos?", options: ["A las tres", "A las cuatro", "A las ocho"], answer: 0 },
        { kind: "choice", id: "q2", prompt: "¿Qué desayuna?", options: ["Pan y magdalenas", "Café con leche y una tostada", "Un croissant"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Cuándo termina de trabajar?", options: ["A las ocho", "A las doce", "A las nueve"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Qué hace por la tarde?", options: ["Trabaja", "Sale con amigos", "Va al gimnasio o pasea"], answer: 2 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: Marcos se acuesta tarde.", options: ["Verdadero", "Falso"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "mi-dia",
      title: "My typical day",
      instructions: "Write a short text about a normal weekday in your life.",
      points: ["What time you get up and what you do", "Your job or studies and the hours", "What you have for breakfast", "What you do in the evening and when you go to bed"],
      minWords: 50,
      maxWords: 70,
    },
  ],
  speaking: [
    {
      id: "rutina",
      title: "Compare routines",
      goal: "Chat with Marcos the baker about your daily routine: when you get up, work, eat and go to bed.",
      tutorRole: "Marcos, a friendly baker from a village near Toledo who gets up at 3 am and is curious about other people's routines",
      opener: "¡Buenas! Yo me levanto a las tres de la mañana. ¿Y tú? ¿A qué hora te levantas?",
      targets: ["Verbos reflexivos", "Empezar, volver, salir", "La hora"],
    },
  ],
  vocab: [
    { es: "levantarse", en: "to get up" },
    { es: "ducharse", en: "to shower" },
    { es: "desayunar", en: "to have breakfast" },
    { es: "comer", en: "to eat / have lunch" },
    { es: "cenar", en: "to have dinner" },
    { es: "empezar", en: "to start" },
    { es: "terminar", en: "to finish" },
    { es: "volver", en: "to return" },
    { es: "salir", en: "to go out, leave" },
    { es: "acostarse", en: "to go to bed" },
    { es: "la oficina", en: "the office" },
    { es: "el horario", en: "schedule, hours" },
    { es: "la tostada", en: "toast" },
    { es: "los días de la semana", en: "days of the week", example: "lunes, martes, miércoles, jueves, viernes, sábado, domingo" },
  ],
};
