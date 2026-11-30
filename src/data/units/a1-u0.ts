import type { UnitContent } from "@/lib/types";

export const a1u0: UnitContent = {
  unitId: "a1-u0",
  intro: "Your first steps: greet people, say your name and where you are from, and spell words with the Spanish alphabet.",
  grammar: [
    {
      id: "saludos",
      title: "Greetings and your name",
      explanation:
        "Say hola at any time. Buenos días is for the morning, buenas tardes from lunch (around 2 pm) until dark, buenas noches in the evening and to say good night.\n\nTo give your name: me llamo Ana or soy Ana. To ask: ¿cómo te llamas? (informal) or ¿cómo se llama usted? (formal).\n\nQuestions and exclamations in Spanish open with an upside-down mark: ¿...? and ¡...!",
      exercises: [
        { kind: "choice", id: "s1", prompt: "It is 9 am. You say:", options: ["Buenos días", "Buenas tardes", "Buenas noches"], answer: 0 },
        { kind: "choice", id: "s2", prompt: "It is 5 pm. You say:", options: ["Buenos días", "Buenas tardes", "Buenas noches"], answer: 1 },
        { kind: "fill", id: "s3", prompt: "— ¿Cómo te ___? — Me llamo Pablo.", answers: ["llamas"] },
        { kind: "fill", id: "s4", prompt: "— Hola, ___ Marta. — Hola, Marta. Yo soy Luis.", answers: ["soy", "me llamo"] },
        { kind: "choice", id: "s5", prompt: "A formal way to ask someone's name:", options: ["¿Cómo te llamas?", "¿Cómo se llama usted?", "¿Quién eres?"], answer: 1 },
        { kind: "order", id: "s6", prompt: "Put the words in order.", words: ["Hola", "me", "llamo", "Sofía"], answer: "Hola me llamo Sofía" },
      ],
    },
    {
      id: "nacionalidades",
      title: "Where are you from? Nationalities",
      explanation:
        "Ask ¿de dónde eres? and answer soy de + country: soy de Indonesia.\n\nNationalities change for gender. Ending in -o → -a: italiano / italiana. Ending in a consonant → add -a: español / española, inglés / inglesa (the accent disappears). Ending in -e or -í stay the same: estadounidense, marroquí.\n\nNationalities and languages take no capital letter in Spanish: soy francesa, hablo francés.",
      table: {
        head: ["Country", "Masculine", "Feminine"],
        rows: [
          ["España", "español", "española"],
          ["Italia", "italiano", "italiana"],
          ["Alemania", "alemán", "alemana"],
          ["Francia", "francés", "francesa"],
          ["Indonesia", "indonesio", "indonesia"],
          ["Canadá", "canadiense", "canadiense"],
        ],
      },
      exercises: [
        { kind: "fill", id: "n1", prompt: "Giulia es de Italia. Es ___.", answers: ["italiana"] },
        { kind: "fill", id: "n2", prompt: "Hans es de Alemania. Es ___.", answers: ["alemán"] },
        { kind: "fill", id: "n3", prompt: "Claire es de Francia. Es ___.", answers: ["francesa"] },
        { kind: "fill", id: "n4", prompt: "— ¿De ___ eres? — Soy de México.", answers: ["dónde"] },
        { kind: "choice", id: "n5", prompt: "Laura es de Madrid. Es...", options: ["español", "española", "Española"], answer: 1 },
        { kind: "choice", id: "n6", prompt: "Emily y Jack son de Canadá. Son...", options: ["canadienses", "canadiensas", "canadiense"], answer: 0 },
      ],
    },
    {
      id: "alfabeto",
      title: "The alphabet and spelling",
      explanation:
        "Spanish is spelled as it sounds. Letter names: a, be, ce, de, e, efe, ge, hache, i, jota, ka, ele, eme, ene, eñe, o, pe, cu, erre, ese, te, u, uve, uve doble, equis, i griega (ye), zeta.\n\nH is always silent: hola sounds like \"ola\". J sounds like a strong h: Juan. Ñ sounds like \"ny\": España. C before e/i and z sound like th in Spain: cero, zapato.\n\nTo ask for spelling: ¿cómo se escribe? To ask what something means: ¿qué significa...?",
      exercises: [
        { kind: "choice", id: "a1", prompt: "Which letter is silent?", options: ["j", "h", "ñ"], answer: 1 },
        { kind: "choice", id: "a2", prompt: "How do you ask how to spell a word?", options: ["¿Cómo se escribe?", "¿Cómo se llama?", "¿Qué tal?"], answer: 0 },
        { kind: "choice", id: "a3", prompt: "\"Jota\" is the name of the letter...", options: ["g", "j", "y"], answer: 1 },
        { kind: "fill", id: "a4", prompt: "E - ese - pe - a - eñe - a spells: ___", answers: ["España"] },
        { kind: "choice", id: "a5", prompt: "How do you ask what a word means?", options: ["¿Qué significa?", "¿Cómo estás?", "¿De dónde eres?"], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "clase",
      title: "El primer día de clase",
      text:
        "Hola, me llamo Nadia. Soy marroquí, de Rabat, pero ahora vivo en Sevilla. Hoy es mi primer día en la escuela de español.\n\nEn mi clase hay diez estudiantes. Kenji es japonés, de Osaka. Anna es alemana, de Berlín. Tom y Sarah son ingleses, de Londres. La profesora se llama Carmen y es española, de Granada.\n\nCarmen dice: «Buenos días a todos. ¿Cómo os llamáis?». Yo digo: «Me llamo Nadia y soy de Marruecos».",
      glossary: [
        { es: "ahora", en: "now" },
        { es: "vivo", en: "I live" },
        { es: "hoy", en: "today" },
        { es: "hay", en: "there is / there are" },
        { es: "dice / digo", en: "says / I say" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿De dónde es Nadia?", options: ["De Sevilla", "De Marruecos", "De Granada"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Cuántos estudiantes hay en la clase?", options: ["Seis", "Diez", "Doce"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "Anna es...", options: ["inglesa", "japonesa", "alemana"], answer: 2 },
        { kind: "choice", id: "q4", prompt: "¿Cómo se llama la profesora?", options: ["Carmen", "Sarah", "Nadia"], answer: 0 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: Nadia vive en Rabat.", options: ["Verdadero", "Falso"], answer: 1, explain: "Vive en Sevilla." },
      ],
    },
  ],
  writing: [
    {
      id: "presentate",
      title: "Introduce yourself",
      instructions: "Write a short message to your new Spanish class introducing yourself.",
      points: ["Greet the class", "Say your name", "Say where you are from and your nationality", "Say goodbye"],
      minWords: 20,
      maxWords: 40,
    },
  ],
  speaking: [
    {
      id: "conocer",
      title: "Meet a classmate",
      goal: "It's the first day of Spanish class. Greet a classmate, exchange names and say where you are from.",
      tutorRole: "Kenji, a friendly Japanese student on his first day at a Spanish school in Seville, who only knows very basic Spanish",
      opener: "¡Hola! Me llamo Kenji. ¿Cómo te llamas?",
      targets: ["Saludar", "Me llamo / soy", "¿De dónde eres?", "Nacionalidades"],
    },
  ],
  vocab: [
    { es: "hola", en: "hello" },
    { es: "adiós", en: "goodbye" },
    { es: "hasta luego", en: "see you later" },
    { es: "buenos días", en: "good morning" },
    { es: "buenas tardes", en: "good afternoon" },
    { es: "buenas noches", en: "good evening / good night" },
    { es: "por favor", en: "please" },
    { es: "gracias", en: "thank you" },
    { es: "de nada", en: "you're welcome" },
    { es: "perdón", en: "sorry / excuse me" },
    { es: "¿Cómo se dice...?", en: "How do you say...?" },
    { es: "No entiendo.", en: "I don't understand." },
    { es: "¿Puedes repetir?", en: "Can you repeat?" },
    { es: "el país", en: "the country" },
  ],
};
