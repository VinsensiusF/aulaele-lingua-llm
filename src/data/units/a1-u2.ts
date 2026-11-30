import type { UnitContent } from "@/lib/types";

export const a1u2: UnitContent = {
  unitId: "a1-u2",
  intro: "Talk about your family, say where things are, and tell the time.",
  grammar: [
    {
      id: "posesivos",
      title: "Possessives and plurals",
      explanation:
        "Possessive adjectives go before the noun and agree with the thing owned, not the owner: mi hermano, mis hermanos. Nuestro and vuestro also change for gender: nuestra madre.\n\nPlurals: add -s after a vowel (hermano → hermanos), -es after a consonant (ciudad → ciudades). A mixed group uses the masculine plural: mis padres = my mother and father; mis hermanos can mean brothers and sisters.",
      table: {
        head: ["Owner", "One thing", "Several things"],
        rows: [
          ["yo", "mi", "mis"],
          ["tú", "tu", "tus"],
          ["él / ella / usted", "su", "sus"],
          ["nosotros/as", "nuestro / nuestra", "nuestros / nuestras"],
          ["vosotros/as", "vuestro / vuestra", "vuestros / vuestras"],
          ["ellos / ellas / ustedes", "su", "sus"],
        ],
      },
      exercises: [
        { kind: "fill", id: "p1", prompt: "___ hermanas viven en Quito. (yo)", answers: ["mis"] },
        { kind: "fill", id: "p2", prompt: "¿Cómo se llama ___ padre? (tú)", answers: ["tu"] },
        { kind: "fill", id: "p3", prompt: "Esta es ___ casa. (nosotros)", answers: ["nuestra"] },
        { kind: "fill", id: "p4", prompt: "Ana y ___ hijos están en el parque. (ella)", answers: ["sus"] },
        { kind: "fill", id: "p5", prompt: "Plural of \"la ciudad\": las ___", answers: ["ciudades"] },
        { kind: "choice", id: "p6", prompt: "\"Mis padres\" means...", options: ["my fathers only", "my mother and father", "my relatives"], answer: 1 },
      ],
    },
    {
      id: "lugar",
      title: "Where is it? Place markers and demonstratives",
      explanation:
        "Use estar for location: las llaves están encima de la mesa. Place markers: encima de (on), debajo de (under), al lado de (next to), delante de (in front of), detrás de (behind), entre (between), a la derecha / izquierda de (to the right / left of), en (in, on).\n\nde + el becomes del: al lado del sofá.\n\nDemonstratives point at things: este / esta / estos / estas (this, these: near me).",
      exercises: [
        { kind: "fill", id: "l1", prompt: "Mis gafas ___ encima de la mesa. (estar)", answers: ["están"] },
        { kind: "fill", id: "l2", prompt: "El gato está debajo ___ sofá.", answers: ["del"] },
        { kind: "choice", id: "l3", prompt: "The lamp is between the bed and the window:", options: ["La lámpara está entre la cama y la ventana.", "La lámpara está detrás la cama.", "La lámpara es entre la cama y la ventana."], answer: 0 },
        { kind: "fill", id: "l4", prompt: "___ es mi hermano Luis. (this, masculine)", answers: ["este"] },
        { kind: "fill", id: "l5", prompt: "___ son mis primas. (these, feminine)", answers: ["estas"] },
        { kind: "choice", id: "l6", prompt: "\"A la izquierda de\" means...", options: ["to the right of", "to the left of", "behind"], answer: 1 },
      ],
    },
    {
      id: "hora",
      title: "Telling the time",
      explanation:
        "¿Qué hora es? → Es la una (1:00), son las dos (2:00), son las tres y cuarto (3:15), son las cuatro y media (4:30), son las seis menos cuarto (5:45), son las siete y diez (7:10), son las ocho menos veinte (7:40).\n\nAt what time? → ¿A qué hora...? A las nueve. Add de la mañana, de la tarde, de la noche to be clear.",
      exercises: [
        { kind: "choice", id: "h1", prompt: "1:00", options: ["Son la una.", "Es la una.", "Es las una."], answer: 1 },
        { kind: "fill", id: "h2", prompt: "4:30 → Son las cuatro y ___.", answers: ["media"] },
        { kind: "fill", id: "h3", prompt: "8:45 → Son las nueve ___ cuarto.", answers: ["menos"] },
        { kind: "choice", id: "h4", prompt: "10:15", options: ["Son las diez y cuarto.", "Son las diez menos cuarto.", "Es la diez y quince."], answer: 0 },
        { kind: "fill", id: "h5", prompt: "— ¿___ qué hora es la clase? — A las seis.", answers: ["a"] },
      ],
    },
  ],
  reading: [
    {
      id: "familia",
      title: "La familia de Valeria",
      text:
        "Me llamo Valeria y soy de Guadalajara, en México. Esta es una foto de mi familia en el cumpleaños de mi abuela.\n\nEn el centro está mi abuela Rosa. Tiene ochenta y dos años. A su derecha están mis padres, Jorge y Elena. Mi padre es arquitecto y mi madre es médica. Delante de mis padres están mis dos hermanos pequeños, Tomás y Andrés. Son gemelos y tienen diez años.\n\nA la izquierda de mi abuela está mi tía Lucía con su marido, Raúl, y su hija Sofía. Sofía es mi prima favorita. ¿Y yo? Yo no estoy en la foto: ¡soy la fotógrafa!",
      glossary: [
        { es: "el cumpleaños", en: "birthday" },
        { es: "los gemelos", en: "twins" },
        { es: "el marido", en: "husband" },
        { es: "la prima", en: "cousin (female)" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Por qué está la familia junta?", options: ["Es Navidad", "Es el cumpleaños de la abuela", "Es una boda"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué hace la madre de Valeria?", options: ["Es arquitecta", "Es médica", "Es fotógrafa"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Dónde están Tomás y Andrés?", options: ["Delante de sus padres", "Detrás de la abuela", "A la izquierda de Lucía"], answer: 0 },
        { kind: "choice", id: "q4", prompt: "¿Quién es Sofía?", options: ["La hermana de Valeria", "La prima de Valeria", "La tía de Valeria"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: Valeria está en el centro de la foto.", options: ["Verdadero", "Falso"], answer: 1, explain: "Ella hace la foto." },
      ],
    },
  ],
  writing: [
    {
      id: "mi-familia",
      title: "Describe a family photo",
      instructions: "Describe a photo of your family (real or imagined) for a friend.",
      points: ["Who is in the photo", "Where each person is", "Their age and job", "One detail about each"],
      minWords: 40,
      maxWords: 60,
    },
  ],
  speaking: [
    {
      id: "familia",
      title: "Talk about your family",
      goal: "Your new flatmate asks about your family. Say who is in your family, their names, ages and jobs.",
      tutorRole: "Valeria, a friendly Mexican flatmate who is curious about the learner's family and shares details about her own",
      opener: "¡Qué foto tan bonita! ¿Es tu familia? ¿Quiénes son?",
      targets: ["Posesivos", "Familia", "Tener + años"],
    },
    {
      id: "hora",
      title: "What time is it?",
      goal: "You are at a train station. Ask a stranger the time and when the next train to Toledo leaves.",
      tutorRole: "a helpful passenger at Madrid Atocha station who tells the time and train times",
      opener: "Hola, ¿necesitas ayuda?",
      targets: ["¿Qué hora es?", "¿A qué hora...?", "Números"],
    },
  ],
  vocab: [
    { es: "el padre / la madre", en: "father / mother" },
    { es: "los padres", en: "parents" },
    { es: "el hermano / la hermana", en: "brother / sister" },
    { es: "el hijo / la hija", en: "son / daughter" },
    { es: "el abuelo / la abuela", en: "grandfather / grandmother" },
    { es: "el tío / la tía", en: "uncle / aunt" },
    { es: "el primo / la prima", en: "cousin" },
    { es: "el marido / la mujer", en: "husband / wife" },
    { es: "soltero / casado", en: "single / married" },
    { es: "las llaves", en: "the keys" },
    { es: "las gafas", en: "glasses" },
    { es: "encima de", en: "on top of" },
    { es: "debajo de", en: "under" },
    { es: "al lado de", en: "next to" },
    { es: "¿Qué hora es?", en: "What time is it?" },
  ],
};
