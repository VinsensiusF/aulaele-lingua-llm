import type { UnitContent } from "@/lib/types";

export const a1u8: UnitContent = {
  unitId: "a1-u8",
  intro: "Travel in Spanish: ask the way, talk about what you did yesterday or on holiday, and talk about the weather and seasons.",
  grammar: [
    {
      id: "indefinido-regular",
      title: "Pretérito indefinido: regular verbs",
      explanation:
        "Use the indefinido for finished actions at a specific past time: ayer, anoche, el lunes pasado, en 2019.\n\n-ar: -é, -aste, -ó, -amos, -asteis, -aron. -er / -ir: -í, -iste, -ió, -imos, -isteis, -ieron.\n\nNote the accents on yo and él forms: hablé, habló. Nosotros forms of -ar and -ir look like the present: ayer hablamos = yesterday we spoke.",
      table: {
        head: ["", "visitar", "comer", "salir"],
        rows: [
          ["yo", "visité", "comí", "salí"],
          ["tú", "visitaste", "comiste", "saliste"],
          ["él / ella / usted", "visitó", "comió", "salió"],
          ["nosotros/as", "visitamos", "comimos", "salimos"],
          ["vosotros/as", "visitasteis", "comisteis", "salisteis"],
          ["ellos / ellas / ustedes", "visitaron", "comieron", "salieron"],
        ],
      },
      exercises: [
        { kind: "fill", id: "r1", prompt: "Ayer ___ a mi abuela. (visitar, yo)", answers: ["visité"] },
        { kind: "fill", id: "r2", prompt: "¿Qué ___ anoche? (cenar, tú)", answers: ["cenaste"] },
        { kind: "fill", id: "r3", prompt: "El domingo mi madre ___ paella para todos. (cocinar)", answers: ["cocinó"] },
        { kind: "fill", id: "r4", prompt: "Nosotros ___ de casa a las seis. (salir)", answers: ["salimos"] },
        { kind: "fill", id: "r5", prompt: "Ellos ___ el museo el lunes pasado. (visitar)", answers: ["visitaron"] },
        { kind: "choice", id: "r6", prompt: "Which time marker goes with the indefinido?", options: ["ayer", "siempre", "ahora"], answer: 0 },
      ],
    },
    {
      id: "indefinido-irregular",
      title: "Indefinido: ir, ser, estar",
      explanation:
        "Ir and ser share the same forms: fui, fuiste, fue, fuimos, fuisteis, fueron. Context tells you which: fui a Sevilla (I went), fue un viaje increíble (it was).\n\nEstar: estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron. Irregular forms have no accent.",
      exercises: [
        { kind: "fill", id: "i1", prompt: "El verano pasado ___ a Málaga. (ir, yo)", answers: ["fui"] },
        { kind: "fill", id: "i2", prompt: "El concierto ___ fantástico. (ser)", answers: ["fue"] },
        { kind: "fill", id: "i3", prompt: "Nosotros ___ tres días en Granada. (estar)", answers: ["estuvimos"] },
        { kind: "fill", id: "i4", prompt: "¿Adónde ___ tus padres de vacaciones? (ir)", answers: ["fueron"] },
        { kind: "choice", id: "i5", prompt: "\"Fue\" in \"Ana fue al cine\" means...", options: ["was", "went"], answer: 1 },
      ],
    },
    {
      id: "tiempo",
      title: "The weather, months and seasons",
      explanation:
        "Hace + noun: hace calor, hace frío, hace sol, hace viento, hace buen / mal tiempo. Verbs: llueve (it rains), nieva (it snows). Está nublado (it's cloudy).\n\nSeasons: la primavera, el verano, el otoño, el invierno. Months take no capital: enero, febrero... en agosto.",
      exercises: [
        { kind: "fill", id: "t1", prompt: "En agosto ___ mucho calor en Sevilla.", answers: ["hace"] },
        { kind: "choice", id: "t2", prompt: "It's raining:", options: ["Hace lluvia.", "Llueve.", "Está lluvia."], answer: 1 },
        { kind: "choice", id: "t3", prompt: "It's cloudy:", options: ["Hace nublado.", "Está nublado.", "Es nublado."], answer: 1 },
        { kind: "fill", id: "t4", prompt: "Diciembre, enero y febrero son los meses del ___ en España.", answers: ["invierno"] },
      ],
    },
  ],
  reading: [
    {
      id: "postal",
      title: "Una postal desde Asturias",
      text:
        "¡Hola, Marta!\n\nTe escribo desde Asturias. Llegamos el sábado en tren y ¡qué sorpresa! En agosto aquí no hace mucho calor: el domingo llovió todo el día y hizo un poco de frío.\n\nEl lunes visitamos Oviedo. Paseamos por el casco antiguo y comimos fabada, un plato típico con judías. Por la tarde fuimos a una sidrería: probamos la sidra y bailamos con la gente del pueblo.\n\nAyer fue el mejor día: estuvimos en los Picos de Europa. Caminamos cinco horas por la montaña. Los paisajes son increíbles, muy verdes.\n\nVolvemos a Madrid el viernes. ¡Un beso!\nJulia",
      glossary: [
        { es: "el casco antiguo", en: "old town" },
        { es: "las judías", en: "beans" },
        { es: "la sidrería", en: "cider house" },
        { es: "probar", en: "to try (taste)" },
        { es: "el paisaje", en: "landscape" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Cómo llegaron a Asturias?", options: ["En avión", "En tren", "En coche"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué tiempo hizo el domingo?", options: ["Hizo mucho calor", "Llovió", "Nevó"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué comieron en Oviedo?", options: ["Paella", "Fabada", "Tortilla"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Qué hicieron en los Picos de Europa?", options: ["Bailaron", "Caminaron por la montaña", "Bebieron sidra"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: Julia ya está en Madrid.", options: ["Verdadero", "Falso"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "postal",
      title: "Write a postcard",
      instructions: "Write a postcard to a friend from a place you visited.",
      points: ["Where you are and how you arrived", "What the weather is like", "Two things you did", "When you go back"],
      minWords: 50,
      maxWords: 70,
    },
  ],
  speaking: [
    {
      id: "direcciones",
      title: "Ask the way",
      goal: "You are a tourist in Oviedo. Ask a local how to get to the cathedral, the post office and a pharmacy.",
      tutorRole: "a friendly local in Oviedo who gives street directions with sigue todo recto, gira a la derecha, la primera calle a la izquierda",
      opener: "Hola, ¿te puedo ayudar? ¿Buscas algo?",
      targets: ["¿Dónde está...?", "¿Cómo se va a...?", "Imperativo"],
    },
    {
      id: "fin-de-semana",
      title: "Your last weekend",
      goal: "A colleague asks about your weekend on Monday morning. Tell them where you went, what you did and what the weather was like.",
      tutorRole: "a friendly colleague on Monday morning asking follow-up questions about the learner's weekend",
      opener: "¡Buenos días! ¿Qué tal el fin de semana? ¿Qué hiciste?",
      targets: ["Pretérito indefinido", "Ir / ser / estar", "El tiempo"],
    },
  ],
  vocab: [
    { es: "ayer", en: "yesterday" },
    { es: "anoche", en: "last night" },
    { es: "la semana pasada", en: "last week" },
    { es: "seguir todo recto", en: "to go straight on" },
    { es: "girar a la derecha", en: "to turn right" },
    { es: "la farmacia", en: "pharmacy" },
    { es: "correos", en: "post office" },
    { es: "hace calor / frío", en: "it's hot / cold" },
    { es: "llueve", en: "it rains" },
    { es: "nieva", en: "it snows" },
    { es: "el verano / el invierno", en: "summer / winter" },
    { es: "la primavera / el otoño", en: "spring / autumn" },
    { es: "el viaje", en: "trip" },
  ],
};
