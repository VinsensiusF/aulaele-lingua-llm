// Original graded stories. Glossary keys are word forms exactly as they appear in the text
// (lower-case); those words are underlined and tappable for a translation.

export type Story = {
  id: string;
  level: "A1" | "A2";
  title: string;
  emoji: string;
  minutes: number;
  paragraphs: string[];
  glossary: Record<string, string>;
  questions: { prompt: string; options: string[]; answer: number }[];
};

export const STORIES: Story[] = [
  {
    id: "gato-de-ana",
    level: "A1",
    title: "El gato de Ana",
    emoji: "🐈",
    minutes: 3,
    paragraphs: [
      "Ana vive en un piso pequeño en Sevilla. Vive sola, pero tiene un gato. El gato se llama Bigotes. Es gris y blanco, y es muy perezoso.",
      "Todas las mañanas, Ana se levanta a las siete. Bigotes no. Bigotes duerme en el sofá hasta las diez. Después, come, bebe agua y vuelve a dormir.",
      "Un lunes, Ana vuelve del trabajo y Bigotes no está en el sofá. Tampoco está en la cocina ni en el dormitorio. Ana está nerviosa. Busca debajo de la cama, detrás de las cortinas y dentro del armario.",
      "Por fin, oye un ruido en el baño. ¡Bigotes está dentro de la lavadora! Está tranquilo, sobre la ropa limpia, y la mira con ojos de sueño. Ana se ríe. «Bigotes, ¡la lavadora no es una cama!»",
    ],
    glossary: { piso: "flat, apartment", sola: "alone", gato: "cat", bigotes: "whiskers (the cat's name)", perezoso: "lazy", "se levanta": "gets up", duerme: "sleeps", "vuelve a dormir": "goes back to sleep", vuelve: "comes back", tampoco: "not … either", nerviosa: "nervous, worried", busca: "looks for", debajo: "under", detrás: "behind", cortinas: "curtains", dentro: "inside", armario: "wardrobe", "por fin": "at last", oye: "hears", ruido: "noise", lavadora: "washing machine", ropa: "clothes", limpia: "clean", sueño: "sleepiness", "se ríe": "laughs" },
    questions: [
      { prompt: "¿Cómo es Bigotes?", options: ["Negro y activo", "Gris, blanco y perezoso", "Pequeño y nervioso"], answer: 1 },
      { prompt: "¿Hasta qué hora duerme Bigotes?", options: ["Hasta las siete", "Hasta las diez", "Hasta la tarde"], answer: 1 },
      { prompt: "¿Dónde está Bigotes el lunes?", options: ["En el armario", "Debajo de la cama", "En la lavadora"], answer: 2 },
    ],
  },
  {
    id: "mercado",
    level: "A1",
    title: "Sábado en el mercado",
    emoji: "🍅",
    minutes: 3,
    paragraphs: [
      "Los sábados, Javier y su hija Lucía van al mercado del barrio. Lucía tiene ocho años y lleva la lista de la compra.",
      "Primero van a la frutería. Compran un kilo de naranjas, medio kilo de fresas y unos plátanos. La frutera, Carmen, siempre le da una mandarina a Lucía.",
      "Después van a la pescadería. Javier quiere pescado para la comida del domingo, pero hoy es muy caro. «¿Y si comemos tortilla?», pregunta Lucía. Javier piensa un momento y dice que sí.",
      "Al final compran huevos, patatas y una cebolla. En casa, Lucía lee la lista otra vez y se ríe: «Papá, ¡no hemos comprado nada de la lista!»",
    ],
    glossary: { mercado: "market", barrio: "neighbourhood", hija: "daughter", lleva: "carries", lista: "list", compra: "shopping", primero: "first", frutería: "fruit shop", medio: "half", fresas: "strawberries", plátanos: "bananas", frutera: "fruit seller", siempre: "always", da: "gives", después: "then, afterwards", pescadería: "fish shop", pescado: "fish (food)", caro: "expensive", tortilla: "Spanish omelette", piensa: "thinks", "al final": "in the end", huevos: "eggs", patatas: "potatoes", cebolla: "onion", "otra vez": "again", nada: "nothing" },
    questions: [
      { prompt: "¿Quién lleva la lista?", options: ["Javier", "Lucía", "Carmen"], answer: 1 },
      { prompt: "¿Por qué no compran pescado?", options: ["Porque es caro", "Porque no hay", "Porque a Lucía no le gusta"], answer: 0 },
      { prompt: "¿Qué van a comer el domingo?", options: ["Pescado", "Fruta", "Tortilla"], answer: 2 },
    ],
  },
  {
    id: "primer-dia",
    level: "A1",
    title: "Mi primer día en Madrid",
    emoji: "🚇",
    minutes: 4,
    paragraphs: [
      "Me llamo Kenji y soy de Osaka. Hoy es mi primer día en Madrid. Estudio español en una academia en el centro.",
      "Por la mañana tomo el metro. Hay mucha gente y no entiendo los anuncios. Me bajo en Sol, pero mi academia está en Callao. Pregunto a una señora: «Perdone, ¿dónde está la calle Preciados?». Ella sonríe y me explica el camino. Está muy cerca.",
      "En la academia hay estudiantes de muchos países: Brasil, Alemania, Marruecos y Corea. La profesora se llama Elena. Es simpática y habla despacio.",
      "A las dos comemos juntos en un bar. Pido el menú del día: sopa, pollo con patatas y flan. Es barato y está muy rico. Por la noche estoy cansado, pero contento. Mañana es otro día.",
    ],
    glossary: { primer: "first", estudio: "I study", academia: "language school", centro: "centre", tomo: "I take", gente: "people", entiendo: "I understand", anuncios: "announcements", "me bajo": "I get off", pregunto: "I ask", señora: "woman, lady", sonríe: "smiles", explica: "explains", camino: "way", cerca: "near", países: "countries", simpática: "nice, friendly", despacio: "slowly", juntos: "together", pido: "I order", "menú del día": "set lunch menu", sopa: "soup", pollo: "chicken", barato: "cheap", rico: "tasty", cansado: "tired", contento: "happy" },
    questions: [
      { prompt: "¿Dónde se baja Kenji?", options: ["En Callao", "En Sol", "En Preciados"], answer: 1 },
      { prompt: "¿Cómo habla la profesora?", options: ["Rápido", "Despacio", "En inglés"], answer: 1 },
      { prompt: "¿Qué come Kenji de postre?", options: ["Flan", "Fruta", "Helado"], answer: 0 },
    ],
  },
  {
    id: "llaves",
    level: "A2",
    title: "Las llaves",
    emoji: "🔑",
    minutes: 4,
    paragraphs: [
      "El viernes pasado fue un día horrible para Marta. Salió de casa tarde, corrió hasta la parada y perdió el autobús. Llegó a la oficina media hora tarde y su jefe estaba de mal humor.",
      "Por la tarde estaba muy cansada. Cuando volvía a casa, empezó a llover. No tenía paraguas, así que llegó a su portal completamente mojada. Entonces metió la mano en el bolso y... no estaban las llaves.",
      "Llamó a su compañera de piso, pero no contestó. Estaba en el cine. Marta se sentó en la escalera y esperó. Mientras esperaba, bajó el vecino del tercero, un señor mayor que se llama Tomás. «¿Qué te ha pasado?», le preguntó. Marta se lo contó todo.",
      "Tomás la invitó a un café en su casa. Hablaron durante dos horas: de su trabajo, de los viajes que Tomás hizo de joven, de libros. Cuando por fin llegó su compañera, Marta casi no quería irse. Ahora, cada viernes, toma café con Tomás. Y siempre lleva las llaves.",
    ],
    glossary: { pasado: "last", salió: "she left", corrió: "she ran", parada: "bus stop", perdió: "she missed", jefe: "boss", "de mal humor": "in a bad mood", volvía: "was coming back", "empezó a llover": "it started to rain", paraguas: "umbrella", "así que": "so", portal: "building entrance", mojada: "soaked", metió: "she put", bolso: "handbag", llaves: "keys", "compañera de piso": "flatmate", contestó: "answered", "se sentó": "sat down", escalera: "stairs", esperó: "waited", mientras: "while", vecino: "neighbour", tercero: "third floor", mayor: "elderly", "se lo contó": "told him about it", invitó: "invited", durante: "for (time)", "de joven": "as a young man", casi: "almost", irse: "to leave" },
    questions: [
      { prompt: "¿Por qué llegó tarde a la oficina?", options: ["Porque perdió el autobús", "Porque llovía", "Porque estaba enferma"], answer: 0 },
      { prompt: "¿Dónde estaba su compañera de piso?", options: ["En el trabajo", "En el cine", "En casa de Tomás"], answer: 1 },
      { prompt: "¿Qué hace Marta ahora los viernes?", options: ["Va al cine", "Toma café con Tomás", "Trabaja hasta tarde"], answer: 1 },
    ],
  },
  {
    id: "abuelo-camino",
    level: "A2",
    title: "El Camino de mi abuelo",
    emoji: "🥾",
    minutes: 5,
    paragraphs: [
      "Cuando mi abuelo cumplió setenta años, nos sorprendió a todos: «Este verano voy a hacer el Camino de Santiago», dijo. Mi madre pensó que era una broma. No lo era.",
      "Yo tenía veinte años y estaba de vacaciones, así que decidí ir con él. Empezamos en Sarria, a unos cien kilómetros de Santiago. Cada día caminábamos entre quince y veinte kilómetros. Mi abuelo se levantaba antes que yo y siempre estaba de buen humor.",
      "Por el camino conocimos a gente de todo el mundo: una pareja de Italia, un profesor de Canadá, dos hermanas de México. Por las noches cenábamos juntos en los albergues y cada uno contaba por qué estaba allí.",
      "El cuarto día me dolían mucho los pies y quería parar. Mi abuelo me dio sus calcetines de lana y me dijo: «Despacio, pero sin parar». El sexto día llegamos a la catedral de Santiago. Mi abuelo lloró un poco. Yo también. Desde entonces, cuando algo es difícil, pienso en sus palabras.",
    ],
    glossary: { cumplió: "turned (an age)", sorprendió: "surprised", "camino de santiago": "the Way of St James", broma: "joke", decidí: "I decided", empezamos: "we started", caminábamos: "we used to walk", "se levantaba": "used to get up", "de buen humor": "in a good mood", conocimos: "we met", pareja: "couple", hermanas: "sisters", albergues: "pilgrim hostels", contaba: "told", "me dolían": "were hurting me", pies: "feet", parar: "to stop", calcetines: "socks", lana: "wool", "sin parar": "without stopping", catedral: "cathedral", lloró: "cried", "desde entonces": "since then", difícil: "difficult", palabras: "words" },
    questions: [
      { prompt: "¿Qué pensó la madre al principio?", options: ["Que era una buena idea", "Que era una broma", "Que el abuelo estaba enfermo"], answer: 1 },
      { prompt: "¿Dónde empezaron a caminar?", options: ["En Santiago", "En Sarria", "En Italia"], answer: 1 },
      { prompt: "¿Qué le dio el abuelo al narrador?", options: ["Unas botas", "Agua", "Sus calcetines de lana"], answer: 2 },
    ],
  },
  {
    id: "concierto",
    level: "A2",
    title: "El concierto que nunca vimos",
    emoji: "🎸",
    minutes: 4,
    paragraphs: [
      "Hace dos años, mi amiga Sara y yo compramos entradas para ver a nuestro grupo favorito en Barcelona. Las compramos seis meses antes y estábamos muy emocionadas.",
      "El día del concierto tomamos el tren desde Zaragoza. Todo iba bien hasta que, cerca de Lleida, el tren se paró. Un problema técnico, dijeron. Esperamos una hora, luego dos. Sara miraba el reloj cada cinco minutos.",
      "Cuando por fin llegamos a Barcelona, eran las once y media. Corrimos al estadio, pero el concierto ya había terminado. Solo pudimos oír a la gente que salía cantando nuestra canción favorita.",
      "Nos sentamos en un banco, muy tristes. Entonces un chico con una guitarra se sentó cerca y empezó a tocar esa misma canción. Cantamos con él, y otras personas se unieron. Al final había casi treinta personas cantando en la calle. No vimos el concierto, pero fue una de las mejores noches de mi vida.",
    ],
    glossary: { "hace dos años": "two years ago", entradas: "tickets", grupo: "band", emocionadas: "excited", "iba bien": "was going well", "hasta que": "until", "se paró": "stopped", "problema técnico": "technical problem", luego: "then", reloj: "watch", corrimos: "we ran", estadio: "stadium", "había terminado": "had finished", pudimos: "we could", oír: "hear", cantando: "singing", banco: "bench", tristes: "sad", guitarra: "guitar", tocar: "to play (music)", misma: "same", "se unieron": "joined in", mejores: "best" },
    questions: [
      { prompt: "¿Cuándo compraron las entradas?", options: ["El mismo día", "Seis meses antes", "Hace seis años"], answer: 1 },
      { prompt: "¿Por qué no vieron el concierto?", options: ["Perdieron las entradas", "El tren se paró", "Sara estaba enferma"], answer: 1 },
      { prompt: "¿Cómo terminó la noche?", options: ["Cantando en la calle", "En un hotel", "En el tren de vuelta"], answer: 0 },
    ],
  },
];

export const getStory = (id: string) => STORIES.find((s) => s.id === id);
