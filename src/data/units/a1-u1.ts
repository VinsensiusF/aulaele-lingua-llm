import type { UnitContent } from "@/lib/types";

export const a1u1: UnitContent = {
  unitId: "a1-u1",
  intro: "Introduce other people, talk about jobs, and exchange phone numbers and addresses. You'll meet ser, tener and your first regular verbs.",
  grammar: [
    {
      id: "presente-regular",
      title: "Present tense of regular verbs",
      explanation:
        "Spanish verbs end in -ar, -er or -ir. Remove the ending and add the person ending.\n\nThe ending already shows who does the action, so the pronoun (yo, tú...) is usually dropped: trabajo en un banco = I work in a bank.",
      table: {
        head: ["", "trabajar", "comer", "vivir"],
        rows: [
          ["yo", "trabajo", "como", "vivo"],
          ["tú", "trabajas", "comes", "vives"],
          ["él / ella / usted", "trabaja", "come", "vive"],
          ["nosotros/as", "trabajamos", "comemos", "vivimos"],
          ["vosotros/as", "trabajáis", "coméis", "vivís"],
          ["ellos / ellas / ustedes", "trabajan", "comen", "viven"],
        ],
      },
      exercises: [
        { kind: "fill", id: "p1", prompt: "Yo ___ en un hospital. (trabajar)", answers: ["trabajo"] },
        { kind: "fill", id: "p2", prompt: "¿Dónde ___ tú? (vivir)", answers: ["vives"] },
        { kind: "fill", id: "p3", prompt: "Mi hermana ___ Medicina. (estudiar)", answers: ["estudia"] },
        { kind: "fill", id: "p4", prompt: "Nosotros ___ en un restaurante. (comer)", answers: ["comemos"] },
        { kind: "fill", id: "p5", prompt: "Mis padres ___ en Bogotá. (vivir)", answers: ["viven"] },
        { kind: "choice", id: "p6", prompt: "Vosotros ___ inglés muy bien.", options: ["habláis", "hablan", "hablamos"], answer: 0 },
      ],
    },
    {
      id: "ser-tener",
      title: "Ser and tener",
      explanation:
        "Ser (to be) gives identity: name, nationality, job. Soy estudiante, es médica. Note: no article before a job: soy profesor, not soy un profesor.\n\nTener (to have) is also used for age: tengo veinte años (literally I have twenty years).",
      table: {
        head: ["", "ser", "tener"],
        rows: [
          ["yo", "soy", "tengo"],
          ["tú", "eres", "tienes"],
          ["él / ella / usted", "es", "tiene"],
          ["nosotros/as", "somos", "tenemos"],
          ["vosotros/as", "sois", "tenéis"],
          ["ellos / ellas / ustedes", "son", "tienen"],
        ],
      },
      exercises: [
        { kind: "fill", id: "t1", prompt: "Yo ___ estudiante de Informática. (ser)", answers: ["soy"] },
        { kind: "fill", id: "t2", prompt: "¿Cuántos años ___ tú? (tener)", answers: ["tienes"] },
        { kind: "fill", id: "t3", prompt: "Ellos ___ colombianos. (ser)", answers: ["son"] },
        { kind: "fill", id: "t4", prompt: "Mi abuela ___ ochenta años. (tener)", answers: ["tiene"] },
        { kind: "choice", id: "t5", prompt: "Correct sentence:", options: ["Soy un profesor.", "Soy profesor.", "Tengo profesor."], answer: 1 },
        { kind: "choice", id: "t6", prompt: "Nosotros ___ de Lima.", options: ["somos", "sois", "son"], answer: 0 },
      ],
    },
    {
      id: "tu-usted",
      title: "Tú or usted? Jobs and gender",
      explanation:
        "Use tú with friends, family, classmates and young people. Use usted with older people, strangers in formal settings, and customers. Usted takes the él/ella verb form: ¿Cómo se llama usted? ¿De dónde es usted?\n\nMost jobs change for gender: camarero / camarera, profesor / profesora. Jobs ending in -ista or -e usually don't: el / la periodista, el / la estudiante.",
      exercises: [
        { kind: "choice", id: "u1", prompt: "You speak to your new boss (60 years old):", options: ["¿Cómo estás?", "¿Cómo está usted?"], answer: 1 },
        { kind: "choice", id: "u2", prompt: "You speak to a classmate:", options: ["¿A qué te dedicas?", "¿A qué se dedica usted?"], answer: 0 },
        { kind: "fill", id: "u3", prompt: "Señora, ¿dónde ___ usted? (vivir)", answers: ["vive"] },
        { kind: "fill", id: "u4", prompt: "Pedro es enfermero y Lucía es ___.", answers: ["enfermera"] },
        { kind: "fill", id: "u5", prompt: "Juan es periodista y Elena es ___.", answers: ["periodista"] },
      ],
    },
  ],
  reading: [
    {
      id: "perfiles",
      title: "Perfiles en una app de intercambio",
      text:
        "Me llamo Diego, tengo treinta y dos años y soy de Buenos Aires. Soy cocinero y trabajo en un restaurante italiano. Hablo español, inglés y un poco de italiano. Mi número de teléfono es el 6-12-45-78-90.\n\nHola, soy Mei. Soy china, de Shanghái, pero vivo en Valencia. Tengo veinticuatro años. Soy estudiante de Arquitectura y también trabajo en una tienda los fines de semana. Quiero practicar español con gente simpática.\n\nBuenas tardes. Me llamo Antonio Ruiz, tengo sesenta años y soy profesor jubilado. Vivo en la calle Mayor, número 15, en Salamanca. Hablo francés y alemán.",
      glossary: [
        { es: "cocinero", en: "cook, chef" },
        { es: "un poco de", en: "a little" },
        { es: "la tienda", en: "the shop" },
        { es: "quiero", en: "I want" },
        { es: "jubilado", en: "retired" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿A qué se dedica Diego?", options: ["Es profesor", "Es cocinero", "Es estudiante"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Dónde vive Mei?", options: ["En Shanghái", "En Valencia", "En Salamanca"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Cuántos años tiene Mei?", options: ["24", "32", "60"], answer: 0 },
        { kind: "choice", id: "q4", prompt: "¿Qué idiomas habla Antonio?", options: ["Inglés e italiano", "Francés y alemán", "Chino y español"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: Antonio trabaja en un colegio.", options: ["Verdadero", "Falso"], answer: 1, explain: "Está jubilado." },
      ],
    },
  ],
  writing: [
    {
      id: "perfil",
      title: "Your profile",
      instructions: "Write your profile for a language-exchange app.",
      points: ["Your name, age and nationality", "Where you live", "Your job or studies", "Languages you speak"],
      minWords: 30,
      maxWords: 50,
    },
  ],
  speaking: [
    {
      id: "formulario",
      title: "Signing up at the gym",
      goal: "You are joining a gym. Answer the receptionist's questions: name, age, job, phone number and address.",
      tutorRole: "a polite gym receptionist in Madrid who uses usted and fills in a membership form, asking one detail at a time",
      opener: "Buenas tardes. Para la inscripción necesito unos datos. ¿Cómo se llama usted?",
      targets: ["Ser y tener", "Números 0-20", "Usted", "Profesiones"],
    },
    {
      id: "presentar",
      title: "Introduce a friend",
      goal: "At a party, chat with Diego and tell him about a friend of yours: name, nationality, job and age.",
      tutorRole: "Diego, a chatty Argentine cook at a party who asks about the learner's friend",
      opener: "¡Hola! Soy Diego. Oye, ¿quién es tu amigo, el chico de la camiseta azul?",
      targets: ["Presentar a otra persona", "Es / tiene", "Profesiones"],
    },
  ],
  vocab: [
    { es: "el / la estudiante", en: "student" },
    { es: "el profesor / la profesora", en: "teacher" },
    { es: "el médico / la médica", en: "doctor" },
    { es: "el camarero / la camarera", en: "waiter / waitress" },
    { es: "el ingeniero / la ingeniera", en: "engineer" },
    { es: "el / la periodista", en: "journalist" },
    { es: "trabajar", en: "to work" },
    { es: "estudiar", en: "to study" },
    { es: "vivir", en: "to live" },
    { es: "hablar", en: "to speak" },
    { es: "la dirección", en: "the address" },
    { es: "el número de teléfono", en: "phone number" },
    { es: "¿A qué te dedicas?", en: "What do you do?" },
    { es: "Te presento a...", en: "Let me introduce you to..." },
    { es: "Encantado / encantada", en: "Pleased to meet you" },
  ],
};
